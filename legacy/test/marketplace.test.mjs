import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { once } from 'node:events'
import { createApp } from '../server.mjs'
import { openStore, checkPhoto, whatsapp } from '../lib/store.mjs'

test('public discovery, submitted image privacy, review, contact, report and catalog controls', async t=>{
  const db=openStore(':memory:')
  const password='a-test-only-admin-password'
  const app=createApp({db,secret:password,rateSecret:'test'})
  app.listen(0,'127.0.0.1')
  await once(app,'listening')
  const base='http://127.0.0.1:'+app.address().port
  t.after(async()=>{await new Promise(resolve=>app.close(resolve));db.close()})
  const request=(path,options)=>fetch(base+path,{redirect:'manual',...options})
  const auth={Authorization:'Basic '+Buffer.from('curator:'+password).toString('base64'),Origin:base}
  const admin=(path,fields)=>request('/api/admin/'+path,{method:'POST',headers:auth,body:new URLSearchParams(fields)})
  function application(piece='ivory-top',photo=readFileSync('../public/generated/ivory/top.jpg'),phone='+263 77 123 4567') {
    const form=new FormData()
    for(const [key,value] of Object.entries({piece,price:'25.50',currency:'USD',phone,consent:'yes',description:'Test listing'})) form.set(key,value)
    form.set('photo',new Blob([photo],{type:'image/jpeg'}),'photo.jpg')
    return request('/api/listings',{method:'POST',body:form})
  }

  const landing=await (await request('/')).text()
  assert.match(landing,/Style is an/)
  assert.match(landing,/Olive &amp; Chalk/)
  assert.equal((await request('/fits/ivory')).status,200)
  assert.equal((await request('/generated/ivory/model.jpg')).headers.get('content-type'),'image/jpeg')
  assert.equal((await (await request('/api/pieces?q=loafers')).json()).length,1)
  assert.equal((await request('/reference-fits/'+encodeURIComponent('WhatsApp Image 2026-11-19 at 22.22.19 (1).jpeg'))).status,404)
  assert.equal((await request('/admin')).status,401)
  assert.equal((await request('/api/admin/listings',{method:'POST'})).status,401)
  assert.equal((await application('unreviewed-garment')).status,400)
  assert.equal((await application('ivory-top',Buffer.from('<svg onload="alert(1)"/>'))).status,400)
  assert.equal((await application('ivory-top',undefined,'javascript:test')).status,400)

  const submitted=await application()
  assert.equal(submitted.status,201)
  const {reference:ref,status}=await submitted.json()
  assert.equal(status,'pending')
  assert.deepEqual(await (await request('/api/listings')).json(),[])
  assert.equal((await request('/media/'+ref)).status,404)
  assert.equal((await request('/admin/media/'+ref,{headers:auth})).status,200)
  assert.equal((await request('/api/admin/listings',{method:'POST',headers:{...auth,Origin:'https://example.org'}})).status,403)
  assert.equal((await admin('listings',{ref,status:'approved',note:'private curator note'})).status,303)
  const [offer]=await (await request('/api/listings?piece=ivory-top&currency=USD')).json()
  assert.equal(offer.ref,ref)
  assert.equal(offer.price,2550)
  assert.match(offer.contact,/^https:\/\/wa.me\/263771234567\?/)
  assert.match(new URL(offer.contact).searchParams.get('text'),new RegExp(ref))
  assert.equal(offer.note,undefined)
  assert.equal((await request(offer.photo)).status,200)
  assert.match(await (await request('/pieces/ivory-top')).text(),/Message seller on WhatsApp/)
  const report=await request('/api/report',{method:'POST',body:new URLSearchParams({ref,reason:'Misleading item'})})
  assert.equal(report.status,201)
  assert.equal((await admin('reports',{id:'1',action:'hide'})).status,303)
  assert.deepEqual(await (await request('/api/listings')).json(),[])
  assert.equal((await request('/media/'+ref)).status,404)
  assert.equal(db.prepare('SELECT count(*) AS count FROM event').get().count,2)
  assert.equal((await admin('catalog',{piece:'ivory-top',published:'1'})).status,303)
  assert.equal((await application()).status,400)
  assert.equal((await application()).status,429)
})
test('media validation and contact safety',async()=>{
  await assert.rejects(()=>checkPhoto(Buffer.from('not a photo')))
  assert.equal((await checkPhoto(readFileSync('../public/generated/olive/shoes.jpg')))[0],'image/jpeg')
  assert.equal(whatsapp('javascript:unsafe','test','test'),null)
})
