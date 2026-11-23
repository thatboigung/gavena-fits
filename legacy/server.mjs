import { createServer } from 'node:http'
import { createHmac, randomBytes } from 'node:crypto'
import { createReadStream, existsSync, statSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { catalog, openStore, readListings, publicListing, whatsapp, authenticated, submit, moderate, fail } from './lib/store.mjs'
import { layout, home, fitsPage, piecesPage, sellPage, simple, esc, info, reportPage, adminPage, searchPieces } from './lib/views.mjs'

const assetPaths=new Set(catalog.fits.flatMap(f=>[f.modelImagePath,...f.pieces.map(p=>p.imagePath)]))
const types={'.css':'text/css; charset=utf-8','.js':'text/javascript; charset=utf-8','.jpg':'image/jpeg'}
const slug=/^[a-z0-9-]+$/
const reference=/^[a-f0-9]{18}$/
const maxBody=4_100_000
const reportReasons=['Misleading item','Unsafe offer','Correction or removal request','Other']

function reply(res,type,body,status=200) {
  res.writeHead(status,{'Content-Type':type})
  res.end(body)
}
const html=(res,body,status)=>reply(res,'text/html; charset=utf-8',body,status)
const json=(res,body,status)=>reply(res,'application/json; charset=utf-8',JSON.stringify(body),status)
function redirect(res,path) {
  res.writeHead(303,{Location:path})
  res.end()
}
async function formBody(req) {
  if(Number(req.headers['content-length'])>maxBody) fail('The uploaded file is too large.',413)
  const type=req.headers['content-type']||''
  if(!/^(multipart\/form-data;|application\/x-www-form-urlencoded\b)/i.test(type)) fail('Use a supported form encoding.',415)
  const chunks=[]
  let length=0
  for await (const chunk of req.iterator({destroyOnReturn:false})) {
    length+=chunk.length
    if(length>maxBody) {req.resume();fail('The uploaded file is too large.',413)}
    chunks.push(chunk)
  }
  try {return await new Response(Buffer.concat(chunks),{headers:{'content-type':type}}).formData()}
  catch {fail('The form could not be read. Check the fields and try again.')}
}

export function createApp({db=openStore(process.env.DB_PATH||'../.runtime/gavena.sqlite'),secret=process.env.ADMIN_PASSWORD,origin=process.env.SITE_URL,rateSecret=process.env.RATE_LIMIT_SECRET||randomBytes(32),ipHeader=process.env.TRUST_CLIENT_IP_HEADER}={}) {
  function throttle(req,action,max) {
    const candidate=ipHeader && req.headers[ipHeader.toLowerCase()]
    const ip=typeof candidate==='string' ? candidate.split(',').at(-1).trim() : req.socket.remoteAddress||'unknown'
    const window=Math.floor(Date.now()/900_000)
    const key=createHmac('sha256',rateSecret).update(action+':'+ip+':'+window).digest('hex')
    db.prepare('DELETE FROM throttle WHERE window<?').run(window-1)
    const row=db.prepare('INSERT INTO throttle VALUES (?,?,1) ON CONFLICT(key,window) DO UPDATE SET count=count+1 RETURNING count').get(key,window)
    if(row.count>max) fail('Too many attempts. Try again in 15 minutes.',429)
  }
  return createServer(async (req,res)=>{
    res.setHeader('X-Content-Type-Options','nosniff')
    res.setHeader('X-Frame-Options','DENY')
    res.setHeader('Referrer-Policy','no-referrer')
    res.setHeader('Content-Security-Policy',"default-src 'self'; object-src 'none'; base-uri 'none'; frame-ancestors 'none'; form-action 'self'")
    res.setHeader('Cache-Control','no-store')
    let pathname='/'
    let form
    try {
      const url=new URL(req.url,'http://localhost')
      pathname=url.pathname
      const api=pathname.startsWith('/api/')
      const admin=/^\/(api\/)?admin(?:\/|$)/.test(pathname)
      const browserForm=req.headers.accept?.includes('text/html')
      if(!['GET','HEAD','POST'].includes(req.method)) fail('Method not allowed.',405)
      if(admin && !authenticated(req.headers.authorization,secret)) {
        throttle(req,'admin',30)
        res.setHeader('WWW-Authenticate','Basic realm="GAvENa FIts curator", charset="UTF-8"')
        fail('Curator access required.',401)
      }
      const segments=pathname.split('/').slice(1)
      if(req.method==='POST') {
        const expectedOrigin=origin ? new URL(origin).origin : 'http://'+req.headers.host
        if(req.headers['sec-fetch-site']==='cross-site' || (req.headers.origin && req.headers.origin!==expectedOrigin) || (admin && req.headers.origin!==expectedOrigin)) fail('Open the form on this site and try again.',403)
        if(!['/api/listings','/api/report','/api/admin/listings','/api/admin/catalog','/api/admin/reports'].includes(pathname)) fail('Method not allowed.',405)
        if(!admin) throttle(req,pathname,pathname.endsWith('report')?8:5)
        form=await formBody(req)
        const get=key=>typeof form.get(key)==='string'?form.get(key).trim():''
        if(get('website')) fail('Unable to submit this form.')
        if(pathname==='/api/listings') {
          const ref=await submit(db,form)
          return browserForm?redirect(res,'/sell/success?ref='+ref):json(res,{reference:ref,status:'pending'},201)
        }
        if(pathname==='/api/report') {
          const ref=get('ref')
          const reason=get('reason')
          const details=get('details')
          if(!reference.test(ref) || !publicListing(db,ref)) fail('Listing is unavailable.',404)
          if(!reportReasons.includes(reason) || details.length>600) fail('Choose a valid reason and keep details below 600 characters.')
          db.prepare('INSERT INTO report(ref,reason,details) VALUES (?,?,?)').run(ref,reason,details)
          return browserForm?redirect(res,'/report/success'):json(res,{received:true},201)
        }
        if(pathname==='/api/admin/listings') {
          moderate(db,get('ref'),get('status'),get('note'))
          return redirect(res,'/admin/listings')
        }
        if(pathname==='/api/admin/catalog') {
          const result=db.prepare('UPDATE piece SET published=?,eligible=? WHERE slug=?').run(Number(get('published')==='1'),Number(get('eligible')==='1'),get('piece'))
          if(!result.changes) fail('Catalog piece not found.',404)
          return redirect(res,'/admin/catalog')
        }
        const report=db.prepare('SELECT * FROM report WHERE id=? AND resolved=0').get(get('id'))
        if(!report) fail('Report not found.',404)
        if(get('action')==='hide') moderate(db,report.ref,'hidden','Report '+report.id,report.id)
        else if(get('action')!=='resolve') fail('Choose a valid report action.')
        else db.prepare('UPDATE report SET resolved=1 WHERE id=?').run(report.id)
        return redirect(res,'/admin')
      }
      if(assetPaths.has(pathname) || ['/style.css','/site.js'].includes(pathname)) {
        const target=fileURLToPath(new URL('../public'+pathname,import.meta.url))
        if(!existsSync(target)) fail('Asset unavailable.',404)
        res.writeHead(200,{'Content-Type':types[pathname.slice(pathname.lastIndexOf('.'))],'Content-Length':statSync(target).size,'Cache-Control':'public, max-age=3600'})
        return req.method==='HEAD'?res.end():createReadStream(target).pipe(res)
      }
      if((segments[0]==='media' && segments.length===2) || (admin && segments[1]==='media' && segments.length===3)) {
        const ref=segments.at(-1)
        if(!reference.test(ref)) fail('Photo unavailable.',404)
        const listing=admin?db.prepare('SELECT mime,photo FROM listing WHERE ref=?').get(ref):publicListing(db,ref)
        if(!listing) fail('Photo unavailable.',404)
        return reply(res,listing.mime,listing.photo)
      }
      if(api) {
        if(pathname==='/api/pieces') {
          const offset=(Math.min(1000,Math.max(1,parseInt(url.searchParams.get('page'),10)||1))-1)*24
          return json(res,searchPieces(db,url.searchParams).slice(offset,offset+24).map(p=>({id:p.slug,type:p.type,name:p.displayName,fit:p.fit.fitSlug,category:p.fit.categorySlug,image:p.imagePath,eligible:!!p.eligible})))
        }
        if(pathname==='/api/listings') {
          const names=new Map(catalog.fits.flatMap(f=>f.pieces.map(p=>[p.slug,p.displayName])))
          return json(res,readListings(db,url.searchParams).map(({phone,...l})=>({...l,photo:'/media/'+l.ref,contact:whatsapp(phone,names.get(l.piece),l.ref)})))
        }
        fail('Route not found.',404)
      }
      let page
      if(pathname==='/') page=home(db)
      else if(pathname==='/fits'||pathname==='/pieces') page=pathname==='/fits'?fitsPage(db):piecesPage(db,url.searchParams)
      else if(segments.length===2 && slug.test(segments[1])) {
        if(segments[0]==='fits') page=fitsPage(db,segments[1])
        if(segments[0]==='pieces') page=piecesPage(db,url.searchParams,segments[1])
      }
      if(pathname==='/sell') page=sellPage(db,url.searchParams)
      if(pathname==='/sell/success' && reference.test(url.searchParams.get('ref')||'')) page=simple('Submission received','Seller submissions',`<p>Your item is awaiting curator review. Keep reference <strong>${esc(url.searchParams.get('ref'))}</strong> for correspondence.</p><p><a href="/pieces">Return to the catalog</a></p>`)
      if(pathname==='/report/success') page=simple('Report received','Marketplace','<p>The curator will review your report.</p>')
      if(segments.length===2 && segments[0]==='report' && reference.test(segments[1]) && publicListing(db,segments[1])) page=reportPage(segments[1])
      if(segments.length===1 && Object.hasOwn(info,segments[0])) page=simple(...info[segments[0]])
      if(['/admin','/admin/catalog','/admin/listings'].includes(pathname)) page=adminPage(db,segments[1])
      if(!page) fail('Page not found.',404)
      return html(res,page)
    } catch(error) {
      const status=error.status||500
      const message=status===500?'The request could not be completed. Try again.':error.message
      if(status===500) console.error(error)
      if(status===429) res.setHeader('Retry-After','900')
      if(pathname==='/api/listings' && req.headers.accept?.includes('text/html')) {
        const values=new URLSearchParams()
        for(const [key,value] of form||[]) if(typeof value==='string' && value.length<=600) values.set(key,value)
        return html(res,sellPage(db,values,message),status)
      }
      if(pathname.startsWith('/api/') && !req.headers.accept?.includes('text/html')) return json(res,{error:message},status)
      return html(res,layout('Request status',`<div class="wrap"><h1>${esc(message)}</h1><p><a href="/">Return to GAvENa FIts</a></p></div>`),status)
    }
  })
}
if (process.argv[1] && import.meta.url===new URL('file:'+process.argv[1].replaceAll('\\','/')).href) {
  const port=Number(process.env.PORT||3000)
  createApp().listen(port,process.env.HOST||'127.0.0.1',()=>console.log('GAvENa FIts listening on '+port))
}
