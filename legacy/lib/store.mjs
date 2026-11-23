import sharp from 'sharp'
import { parsePhoneNumberFromString } from 'libphonenumber-js/max'
import { DatabaseSync } from 'node:sqlite'
import { mkdirSync, readFileSync } from 'node:fs'
import { dirname } from 'node:path'
import { createHash, randomBytes, timingSafeEqual } from 'node:crypto'

export const catalog = JSON.parse(readFileSync(new URL('../../data/fit-manifest.json', import.meta.url)))
export const currencies = ['USD', 'ZAR', 'BWP', 'ZMW']
export const conditions = ['New', 'Like new', 'Good', 'Fair']
export const labels = ['displayName','size','color','condition','location','description','availability']

export function openStore(path) {
  if (path !== ':memory:') mkdirSync(dirname(path), { recursive: true })
  const db = new DatabaseSync(path)
  db.exec(readFileSync(new URL('../migrations/001-initial.sql', import.meta.url), 'utf8'))
  const seed = db.prepare('INSERT OR IGNORE INTO piece VALUES (?,1,1)')
  for (const fit of catalog.fits) for (const piece of fit.pieces) seed.run(piece.slug)
  return db
}

export function getPieces(db) {
  const settings = new Map(db.prepare('SELECT * FROM piece').all().map(row => [row.slug,row]))
  return catalog.fits.flatMap(fit => fit.pieces.map(piece => ({...piece,fit, ...settings.get(piece.slug)})))
}

const visible = "l.status='approved' AND p.published=1 AND p.eligible=1 AND (l.expires IS NULL OR l.expires > datetime('now'))"
export function readListings(db, query = new URLSearchParams()) {
  const fields = ['piece','size','color','condition','location','currency','availability']
  const filters = fields.filter(field => query.get(field))
  const sort = query.get('sort')==='low' ? 'currency ASC, price ASC' : query.get('sort')==='high' ? 'currency ASC, price DESC' : 'created DESC'
  const number = Math.min(1000,Math.max(1,Number.parseInt(query.get('page'),10)||1))
  return db.prepare(`SELECT l.ref,l.piece,l.price,l.currency,l.phone,l.displayName,l.description,l.size,l.color,l.condition,l.location,l.availability,l.created
    FROM listing l JOIN piece p ON l.piece=p.slug WHERE ${visible}
    ${filters.map(field => ' AND lower(l.'+field+')=lower(?)').join('')}
    ${query.get('min') && /^\d+$/.test(query.get('min')) ? ' AND l.price>=?' : ''}
    ${query.get('max') && /^\d+$/.test(query.get('max')) ? ' AND l.price<=?' : ''}
    ORDER BY ${sort},ref LIMIT 24 OFFSET ?`).all(
      ...filters.map(field=>query.get(field)),
      ...['min','max'].filter(k=>/^\d+$/.test(query.get(k)||'')).map(k=>Number(query.get(k))*100),
      (number-1)*24)
}

export function publicListing(db, ref) {
  return db.prepare(`SELECT l.* FROM listing l JOIN piece p ON l.piece=p.slug WHERE l.ref=? AND ${visible}`).get(ref)
}

export function whatsapp(number, name, ref) {
  if (!/^\+[1-9]\d{7,14}$/.test(number)) return null
  const query = new URLSearchParams({text:`Hi, I found your listing on GAvENa FIts.\nI'm interested in: ${name}\nListing reference: ${ref}\nIs it still available?`})
  return 'https://wa.me/'+number.slice(1)+'?'+query
}

export function authenticated(header, secret) {
  if (!secret || secret.length<16 || !header?.startsWith('Basic ')) return false
  const provided=Buffer.from(header.slice(6),'base64').toString()
  const digest=value=>createHash('sha256').update(value).digest()
  return timingSafeEqual(digest(provided),digest('curator:'+secret))
}
export function fail(message,status=400) {
  throw Object.assign(new Error(message),{status})
}
export async function checkPhoto(bytes) {
  if (!bytes.length || bytes.length > 4_000_000) fail('Choose a JPEG or PNG under 4 MB.')
  try {
    const input=sharp(bytes,{limitInputPixels:16_000_000,failOn:'warning'})
    const {format}=await input.metadata()
    if(!['jpeg','png'].includes(format)) fail('Choose a JPEG or PNG image.')
    const photo=await input.rotate().resize({width:1400,height:1400,fit:'inside',withoutEnlargement:true})
      .flatten({background:'#f4f1eb'}).jpeg({quality:85}).toBuffer()
    return ['image/jpeg',photo]
  } catch(error) {
    if(error.status) throw error
    fail('Choose a readable JPEG or PNG under 16 megapixels.')
  }
}

export async function submit(db, form) {
  const get = key => typeof form.get(key)==='string' ? form.get(key).trim() : ''
  const piece = get('piece')
  if (!db.prepare('SELECT 1 FROM piece WHERE slug=? AND published=1 AND eligible=1').get(piece)) fail('Choose a currently eligible catalog piece.')
  const amount=get('price')
  if (!/^\d{1,7}(\.\d{1,2})?$/.test(amount) || Number(amount)<=0) fail('Enter a positive price with up to two decimal places.')
  const [whole,fraction='']=amount.split('.')
  const price=Number(whole)*100+Number(fraction.padEnd(2,'0'))
  const currency=get('currency')
  if(!currencies.includes(currency)) fail('Choose a supported currency.')
  const rawPhone=get('phone')
  const parsed=rawPhone.startsWith('+') && parsePhoneNumberFromString(rawPhone,{extract:false})
  if(!parsed || !parsed.isValid() || parsed.ext) fail('Enter a valid international WhatsApp number, including the + and country code.')
  const phone=parsed.number
  if(get('consent')!=='yes') fail('Consent is required to publish your listing and WhatsApp number.')
  const values=labels.map(key=>get(key))
  if(values.some((value,i)=>value.length>(labels[i]==='description'?600:80))) fail('Shorten the listing details.')
  if(get('condition') && !conditions.includes(get('condition'))) fail('Choose a supported condition.')
  const file=form.get('photo')
  if (!(file instanceof File)) fail('Upload a photo of the actual item.')
  const [mime,photo]=await checkPhoto(Buffer.from(await file.arrayBuffer()))
  const ref=randomBytes(9).toString('hex')
  const result=db.prepare(`INSERT INTO listing (ref,piece,price,currency,phone,${labels.join(',')},mime,photo,consent)
    SELECT ?,?,?,?,?,?,?,?,?,?,?,?,?,?,datetime('now') FROM piece WHERE slug=? AND published=1 AND eligible=1`)
    .run(ref,piece,price,currency,phone,...values,mime,photo,piece)
  if(!result.changes) fail('This piece is no longer eligible.')
  return ref
}

export function moderate(db, ref, status, note, reportId=null) {
  if(!['approved','rejected','hidden','sold','expired'].includes(status) || note.length>600) fail('Invalid moderation decision.')
  db.exec('BEGIN IMMEDIATE')
  try {
    const listing=db.prepare('SELECT l.status,p.published,p.eligible FROM listing l JOIN piece p ON l.piece=p.slug WHERE l.ref=?').get(ref)
    if(!listing) fail('Listing not found.',404)
    if(status==='approved' && (!listing.published || !listing.eligible)) fail('Enable the catalog piece before approval.')
    db.prepare("UPDATE listing SET status=?,approved=CASE WHEN ?='approved' THEN datetime('now') ELSE approved END, updated=datetime('now') WHERE ref=?").run(status,status,ref)
    db.prepare('INSERT INTO event(ref,action,note) VALUES (?,?,?)').run(ref,status,note)
    if(reportId!==null) db.prepare('UPDATE report SET resolved=1 WHERE id=?').run(reportId)
    db.exec('COMMIT')
  } catch(error) {
    db.exec('ROLLBACK')
    throw error
  }
}
