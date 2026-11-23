import { catalog, currencies, conditions, getPieces, readListings, whatsapp } from './store.mjs'

export const esc = (value='') => String(value ?? '').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))
const cap = value => value[0].toUpperCase()+value.slice(1)
const link=(href,label,classes='')=>`<a class="${classes}" href="${esc(href)}">${esc(label)}</a>`
const img=(src,alt,early=false)=>`<img src="${esc(src)}" alt="${esc(alt)}" width="512" height="768" ${early?'fetchpriority="high"':'loading="lazy"'}>`
const select=(name,options,selected='',first='Any')=>`<select name="${name}"><option value="">${esc(first)}</option>${options.map(([value,label])=>`<option value="${esc(value)}" ${selected===value?'selected':''}>${esc(label)}</option>`).join('')}</select>`
const choices=items=>items.map(x=>[x,x])
const field=(label,name,value='',attrs='')=>`<label>${esc(label)}<input name="${name}" value="${esc(value)}" ${attrs}></label>`

export function layout(title,content) {
  const full=title==='Home'?'GAvENa FIts — Artistic Design':title+' — GAvENa FIts'
  return `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc(full)}</title>
  <meta name="description" content="Discover carefully composed fits and find matching pieces through selected sellers."><meta property="og:title" content="${esc(full)}"><meta property="og:type" content="website"><meta property="og:image" content="/generated/ivory/model.jpg">
  <link rel="stylesheet" href="/style.css"><script defer src="/site.js"></script></head><body>
  <a class="skip" href="#main">Skip to content</a>
  <header><a class="brand" href="/">GAvENa FIts <small>Artistic Design</small></a><nav aria-label="Main navigation">${link('/fits','Explore Fits')}${link('/pieces','Find Pieces')}${link('/sell','List an Item','nav-cta')}</nav></header>
  <main id="main">${content}</main><footer><div><a class="brand" href="/">GAvENa FIts <small>Artistic Design</small></a><p>Dress with intention.</p></div><nav aria-label="Footer navigation">${link('/about','About & safety')}${link('/privacy','Privacy')}${link('/terms','Terms')}</nav></footer></body></html>`
}
const intro=(kicker,title,description='')=>`<div class="intro"><p class="eyebrow">${esc(kicker)}</p><h1>${esc(title)}</h1>${description?`<p class="lede">${esc(description)}</p>`:''}</div>`
const pieceCard=p=>`<a class="piece" href="/pieces/${p.slug}">${img(p.imagePath,p.displayName)}<span>${esc(cap(p.displayName))}<b aria-hidden="true">↗</b></span></a>`
const chapter=(fit,pieces,index)=>`<section class="chapter chapter-${fit.fitSlug}" id="${fit.fitSlug}" data-chapter><div class="chapter-copy">
  <p class="eyebrow">${String(index+1).padStart(2,'0')} / ${esc(fit.category)}</p><h2>${esc(fit.title)}</h2><p>${esc(fit.description)}</p>${link('/fits/'+fit.fitSlug,'Explore this fit','underlined')}</div>
  <a class="model" href="/fits/${fit.fitSlug}" aria-label="Explore ${esc(fit.title)}">${img(fit.modelImagePath,fit.pieces.map(p=>p.displayName).join(', '))}</a>
  <div class="chapter-pieces">${pieces.map(pieceCard).join('')}</div></section>`

export function home(db) {
  const fits=activeFits(db)
  return layout('Home',`<section class="hero"><div class="hero-copy"><p class="eyebrow">Artistic Design</p><h1>Style is an<br><em>art form.</em></h1>
  <p>Discover carefully composed fits. Explore every detail. Find the pieces through selected sellers.</p>
  ${link(fits.length?'#'+fits[0].fitSlug:'/fits','Explore the fits ↓','button')}</div>
  ${fits.length?`<figure>${img(fits[0].modelImagePath,'Full-body studio editorial featuring '+fits[0].title,true)}<figcaption>${esc(fits[0].title)} / Style reference</figcaption></figure>`:''}</section>
  <div class="exhibition" id="exhibition">${fits.length?`<nav class="index" aria-label="Outfit chapters">${fits.map((f,i)=>link('#'+f.fitSlug,String(i+1).padStart(2,'0')+' / '+f.category)).join('')}</nav>`:''}
  ${fits.map((f,i)=>chapter(f,f.items,i)).join('')}</div>
  <section class="closing"><h2>Find the pieces.</h2>${link('/pieces','Browse the catalog','button')}${link('/sell','List a matching piece','underlined')}</section>`)
}
export function activeFits(db) {
  const pieces=getPieces(db).filter(p=>p.published)
  return catalog.fits.map(f=>({...f,items:pieces.filter(p=>p.fit.fitSlug===f.fitSlug)})).filter(f=>f.items.length)
}
export function fitsPage(db,slug) {
  const fits=activeFits(db)
  if(!slug) return layout('Explore Fits',`<div class="wrap">${intro('The exhibition','Explore fits')}<div class="grid">${fits.map(f=>`<a class="piece" href="/fits/${f.fitSlug}">${img(f.modelImagePath,f.title)}<span>${esc(f.title)}<b aria-hidden="true">↗</b></span></a>`).join('')||'<p>No published looks yet.</p>'}</div></div>`)
  const fit=fits.find(f=>f.fitSlug===slug)
  if(!fit) return null
  return layout(fit.title,`<div class="wrap">${link('/fits','All fits','underlined')}${intro(fit.category,fit.title,fit.description)}<div class="fit-detail"><figure class="model">${img(fit.modelImagePath,fit.pieces.map(p=>p.displayName).join(', '),true)}<figcaption>Style reference</figcaption></figure><section><h2>Outfit breakdown</h2><div class="grid">${fit.items.map(pieceCard).join('')}</div></section></div></div>`)
}
function pageNav(path,query,count,limit=24) {
  const page=Math.min(1000,Math.max(1,parseInt(query.get('page'),10)||1))
  const destination=n=>{ const next=new URLSearchParams(query);next.set('page',n);return path+'?'+next }
  return `<nav class="pagination" aria-label="Results pages">${page>1?link(destination(page-1),'Previous','underlined'):''}${count===limit && page<1000?link(destination(page+1),'Next','underlined'):''}</nav>`
}
export function searchPieces(db,query) {
  const q=(query.get('q')||'').toLowerCase().trim()
  const category=query.get('category')
  const type=query.get('type')
  return getPieces(db).filter(p=>p.published && (!type||p.type===type) && (!category||p.fit.categorySlug===category) && (!q||[p.displayName,p.type,p.fit.title,p.fit.category,...p.visibleColors].join(' ').toLowerCase().includes(q)))
}
export function piecesPage(db,query,slug) {
  if(!slug) {
    const all=searchPieces(db,query)
    const page=Math.min(1000,Math.max(1,parseInt(query.get('page'),10)||1))
    const pieces=all.slice((page-1)*24,page*24)
    const types=[...new Set(getPieces(db).filter(p=>p.published).map(p=>p.type))]
    return layout('Find Pieces',`<div class="wrap">${intro('The catalog','Find pieces','Explore the styles featured in our fits and see available offers from approved sellers.')}
    <form class="filters">${field('Search','q',query.get('q'),'type="search" maxlength="100"')}<label>Collection${select('category',activeFits(db).map(f=>[f.categorySlug,f.category]),query.get('category'))}</label><label>Piece type${select('type',types.map(t=>[t,cap(t)]),query.get('type'))}</label><button>Search</button></form>
    <div class="grid">${pieces.map(pieceCard).join('')||'<p>No catalog pieces match your search.</p>'}</div>${pageNav('/pieces',query,pieces.length)}</div>`)
  }
  const piece=getPieces(db).find(p=>p.slug===slug && p.published)
  if(!piece) return null
  const filter=new URLSearchParams(query)
  filter.set('piece',slug)
  const results=readListings(db,filter)
  const cards=results.map(l=>`<article class="offer">${img('/media/'+l.ref,'Actual seller photo of '+piece.displayName)}<p class="eyebrow">Seller’s actual photo</p><h3>${esc(new Intl.NumberFormat('en',{style:'currency',currency:l.currency,currencyDisplay:'code'}).format(l.price/100))}</h3><p>${[l.displayName,l.size,l.color,l.condition,l.location,l.availability].filter(Boolean).map(esc).join(' · ')}</p><p>${esc(l.description)}</p>${link(whatsapp(l.phone,piece.displayName,l.ref),'Message seller on WhatsApp','button')}${link('/report/'+l.ref,'Report listing','underlined')}</article>`)
  return layout(cap(piece.displayName),`<div class="wrap">${link('/fits/'+piece.fit.fitSlug,piece.fit.title,'underlined')}${intro(cap(piece.type),cap(piece.displayName),piece.description)}
  <div class="piece-detail"><figure>${img(piece.imagePath,piece.displayName,true)}<figcaption>Style reference</figcaption></figure><section><h2>Approved seller offers</h2>
  <form class="filters">${['size','color','location','availability'].map(key=>field(cap(key),key,query.get(key),'maxlength="80"')).join('')}
  <label>Condition${select('condition',choices(conditions),query.get('condition'))}</label><label>Currency${select('currency',choices(currencies),query.get('currency'))}</label>
  ${field('Minimum price','min',query.get('min'),'type="number" min="0"')}${field('Maximum price','max',query.get('max'),'type="number" min="0"')}
  <label>Sort${select('sort',[['low','Price low to high'],['high','Price high to low']],query.get('sort'),'Newest')}</label><button>Apply filters</button></form>
  ${cards.length?`<div class="grid">${cards.join('')}</div>`:`<p>${[...query].some(([key,value])=>key!=='page' && value)?'No approved offers match these filters.':'No approved sellers for this piece yet.'}</p>${piece.eligible?link('/sell?piece='+slug,'List a matching item','underlined'):''}`}
  ${pageNav('/pieces/'+slug,query,results.length)}<p>Confirm availability and terms directly with the seller. ${link('/about','Buyer safety')}</p></section></div></div>`)
}
export function sellPage(db,query,error='') {
  const pieces=getPieces(db).filter(p=>p.published && p.eligible)
  const selected=query.get('piece')
  const active=pieces.find(p=>p.slug===selected)
  return layout('List an Item',`<div class="wrap form-wrap">${intro('Seller submissions','List a matching piece','Choose a catalog piece, upload a photo of the actual item, and send it for curator review.')}
  ${error?`<p class="error" role="alert">${esc(error)}</p>`:''}
  ${pieces.length?`<form action="/api/listings" method="post" enctype="multipart/form-data" class="stack">
  <label>Catalog piece <select name="piece" id="seller-piece" required><option value="">Choose a piece</option>${pieces.map(p=>`<option value="${p.slug}" data-image="${p.imagePath}" data-name="${esc(p.displayName)}" ${p.slug===selected?'selected':''}>${esc(p.fit.title+' / '+p.displayName)}</option>`).join('')}</select></label>
  <figure class="selected-piece" id="seller-preview" ${active?'':'hidden'}><img ${active?'src="'+esc(active.imagePath)+'"':''} alt="${esc(active?.displayName)}" width="512" height="768"><figcaption>${active?'Style reference · '+esc(active.displayName):''}</figcaption></figure>
  ${field('Actual item photo (JPEG or PNG, 4 MB maximum)','photo','','type="file" accept="image/jpeg,image/png" required')}
  <div class="filters">${field('Asking price','price',query.get('price'),'inputmode="decimal" required')}<label>Currency${select('currency',choices(currencies),query.get('currency')||'USD','Choose currency')}</label></div>
  ${field('WhatsApp number with country code','phone',query.get('phone'),'type="tel" placeholder="+263 …" required maxlength="30"')}
  <div class="filters">${[['Seller display name','displayName'],['Size','size'],['Color','color'],['City or region','location'],['Availability','availability']].map(([label,name])=>field(label,name,query.get(name),'maxlength="80"')).join('')}<label>Condition${select('condition',choices(conditions),query.get('condition'),'Choose condition')}</label></div>
  <label>Short description<textarea name="description" maxlength="600">${esc(query.get('description'))}</textarea></label>
  <div class="trap" aria-hidden="true"><label>Leave empty<input name="website" tabindex="-1" autocomplete="off"></label></div>
  <label class="check"><input type="checkbox" name="consent" value="yes" required><span>I agree that my item photo, listing details and WhatsApp number will be public after approval. I accept the <a href="/terms">marketplace terms</a>.</span></label><button>Submit for review</button></form>`:'<p>Seller submissions are closed until a catalog piece is eligible.</p>'}</div>`)
}
export function simple(title,kicker,content) {
  return layout(title,`<div class="wrap form-wrap">${intro(kicker,title)}${content}</div>`)
}
export const info = {
 about:['About & buyer safety','Artistic Design','<p>GAvENa FIts curates complete looks and helps you find offers for the pieces that make them work. The fashion imagery is a style reference. The seller photo shows the item the seller is offering.</p><p>Inspect the actual item, confirm its condition and agree terms directly. Meet in a safe public place and be cautious about advance payments. GAvENa FIts connects buyers and sellers. Transactions are arranged independently.</p><p>Use the report link on an offer to flag a concern or request a correction or removal.</p>'],
 privacy:['Privacy','Marketplace policy','<p>When you submit an item, we store your photo, listing details, WhatsApp number and consent. Approved offers make these details available to prospective buyers. Submissions and review notes stay in the operator queue.</p><p>We use limited, short-lived request fingerprints to reduce spam. When you follow a contact link, WhatsApp handles the conversation under its own privacy terms.</p><p>To request correction or removal, use the report link on your public offer and include your reference. The operator may verify ownership privately through your submitted number.</p>'],
 terms:['Terms','Marketplace policy','<p>Submit only items you are entitled to sell and photos you are entitled to share. Counterfeit, stolen, prohibited or misleading offers may be rejected or removed. A catalog match describes style and approval applies to publication.</p><p>Buyers and sellers agree prices, payment, delivery and returns independently. GAvENa FIts does not process payments. Use the report link for moderation concerns.</p>'],
}
export function reportPage(ref) {
  return simple('Report listing','Marketplace',`<form class="stack" method="post" action="/api/report">
  <input type="hidden" name="ref" value="${esc(ref)}"><label>Reason<select name="reason" required><option value="">Choose a reason</option><option>Misleading item</option><option>Unsafe offer</option><option>Correction or removal request</option><option>Other</option></select></label>
  <label>Details<textarea name="details" maxlength="600"></textarea></label><div class="trap" aria-hidden="true"><input name="website" tabindex="-1"></div><button>Send report</button></form>`)
}
export function adminPage(db,view) {
  const queue=db.prepare('SELECT ref,piece,status,price,currency,phone,displayName,description,size,color,condition,location,availability FROM listing ORDER BY status=\'pending\' DESC,created DESC LIMIT 200').all()
  const reports=db.prepare('SELECT * FROM report WHERE resolved=0 ORDER BY created DESC LIMIT 200').all()
  const events=db.prepare('SELECT * FROM event ORDER BY id DESC LIMIT 50').all()
  const links=`<nav class="pagination">${link('/admin','Overview','underlined')}${link('/admin/listings','Listings','underlined')}${link('/admin/catalog','Catalog','underlined')}</nav>`
  const rows=queue.map(l=>{
    const piece=getPieces(db).find(p=>p.slug===l.piece)
    return `<article class="admin-card"><div class="compare"><figure>${img('/admin/media/'+l.ref,'Seller item') }<figcaption>Actual seller photo</figcaption></figure><figure>${img(piece.imagePath,piece.displayName)}<figcaption>Style reference</figcaption></figure></div>
    <div><h3>${esc(cap(piece.displayName))}</h3><p>${esc(l.status)} · ${esc(l.ref)} · ${esc(l.currency)} ${(l.price/100).toFixed(2)}</p>
    <p>${[l.displayName,l.size,l.color,l.condition,l.location,l.availability].filter(Boolean).map(esc).join(' · ')}</p><p>${esc(l.description)}</p>${link(whatsapp(l.phone,piece.displayName,l.ref),'Contact seller about this submission','underlined')}
    <form class="stack" method="post" action="/api/admin/listings"><input type="hidden" name="ref" value="${l.ref}"><label>Decision<select name="status" required><option value="">Choose a decision</option>${['approved','rejected','hidden','sold','expired'].map(s=>`<option>${s}</option>`).join('')}</select></label>
    ${field('Private note','note','','maxlength="600"')}<button>Save decision</button></form></div></article>`
  }).join('')
  const inventory=getPieces(db).map(p=>`<form class="admin-settings" method="post" action="/api/admin/catalog"><input type="hidden" name="piece" value="${p.slug}"><strong>${esc(p.fit.title+' / '+p.displayName)}</strong>
  <label class="check"><input type="checkbox" name="published" value="1" ${p.published?'checked':''}>Published</label><label class="check"><input type="checkbox" name="eligible" value="1" ${p.eligible?'checked':''}>Eligible</label><button>Save</button></form>`).join('')
  const review=reports.map(r=>`<article class="admin-settings"><div><strong>${esc(r.reason)}</strong><p>${esc(r.ref)} · ${esc(r.details)}</p></div><form class="filters" method="post" action="/api/admin/reports"><input type="hidden" name="id" value="${r.id}"><button name="action" value="resolve">Resolve</button><button name="action" value="hide">Hide and resolve</button></form></article>`).join('')
  const logs=events.map(e=>`<li>${esc(e.created)} · ${esc(e.ref)} · ${esc(e.action)} · ${esc(e.actor)} ${esc(e.note)}</li>`).join('')
  const content=view==='catalog'?inventory:view==='listings'?rows||'<p>No submissions.</p>':`<p>${db.prepare("SELECT count(*) AS count FROM listing WHERE status='pending'").get().count} pending submissions.</p><h2>Open reports</h2>${review||'<p>No open reports.</p>'}<h2>Recent moderation activity</h2><ul>${logs||'<li>No recorded decisions.</li>'}</ul>`
  return layout('Curator workspace',`<div class="wrap">${intro('Restricted access','Curator workspace')}${links}${content}</div>`)
}
