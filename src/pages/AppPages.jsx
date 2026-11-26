import { LoadingImage } from '../loading.jsx'
import React, { useEffect, useMemo, useRef, useState } from 'react'
import { Icon, Logo, Cutout, LookCard, PieceCard, PieceSheet, SaveButton, Empty, swatch } from '../ui.jsx'
import { asset, collections, looks, pieces, pieceTypes, pieceColors, lookById, collectionById, pieceById, pieceAsset, cleanDescription, lookOfTheDay } from '../data.js'
import { useStore, currentUser, logout, updateUser, savedOf, submitListing, submissionsOf, withdrawListing, toggleSaved } from '../store.js'
import { go } from '../router.js'

/* ===================== Shell ===================== */
export function AppShell({ path, params }) {
  const user = useStore(currentUser)
  const [piece, setPiece] = useState(null)
  useEffect(() => { if (!user) go('/login') }, [user])
  useEffect(() => { window.scrollTo(0, 0); document.getElementById('app-main')?.focus({ preventScroll: true }) }, [path])
  if (!user) return null
  const sub = path.replace(/^\/app\/?/, '')
  const [section, id] = sub.split('/')
  const dealer = user.role === 'dealer'
  const nav = [
    ['', 'home', 'Home'], ['explore', 'compass', 'Explore'], ['pieces', 'search', 'Pieces'], ['saved', 'heart', 'Saved'],
    ...(dealer ? [['studio', 'store', 'Studio']] : []), ['profile', 'user', 'Profile']
  ]
  const active = section === 'look' ? 'explore' : section || ''
  let page
  switch (section) {
    case 'explore': page = <Explore params={params} />; break
    case 'look': page = <LookPage id={id} onOpen={setPiece} />; break
    case 'pieces': page = <Pieces params={params} onOpen={setPiece} />; break
    case 'saved': page = <Saved onOpen={setPiece} />; break
    case 'studio': page = dealer ? <Studio user={user} /> : <Home user={user} onOpen={setPiece} />; break
    case 'profile': page = <Profile user={user} />; break
    default: page = <Home user={user} onOpen={setPiece} />
  }
  return <div className="app">
    <aside className="sidebar">
      <Logo href="#/app" />
      <nav aria-label="App">{nav.map(([to, icon, label]) =>
        <a key={label} href={'#/app' + (to ? '/' + to : '')} className={active === to ? 'on' : ''} aria-current={active === to ? 'page' : undefined}><Icon name={icon} /> {label}</a>)}</nav>
      <div className="sidebar-foot">
        <a className="sidebar-user" href="#/app/profile"><span className="avatar">{user.name[0]}</span><span><strong>{user.name.split(' ')[0]}</strong><small>{dealer ? 'Dealer' : 'Shopper'}</small></span></a>
        <a className="link-quiet" href="#/"><Icon name="back" size={16} /> Website</a>
      </div>
    </aside>
    <header className="app-top">
      <Logo href="#/app" compact />
      <form className="top-search" role="search" onSubmit={e => { e.preventDefault(); go('/app/pieces?q=' + encodeURIComponent(new FormData(e.target).get('q'))) }}>
        <Icon name="search" size={18} /><input name="q" placeholder="Search shirts, loafers, watches…" aria-label="Search pieces" defaultValue={params.get('q') || ''} key={path + params.get('q')} />
      </form>
      <a className="avatar top-avatar" href="#/app/profile" aria-label="Profile">{user.name[0]}</a>
    </header>
    <main id="app-main" className="app-main" tabIndex={-1}>{page}</main>
    <nav className="tabbar" aria-label="App">{nav.filter(n => n[0] !== 'profile' || !dealer).slice(0, 5).map(([to, icon, label]) =>
      <a key={label} href={'#/app' + (to ? '/' + to : '')} className={active === to ? 'on' : ''} aria-current={active === to ? 'page' : undefined}><Icon name={icon} size={22} /><span>{label}</span></a>)}</nav>
    <PieceSheet piece={piece} onClose={() => setPiece(null)} />
  </div>
}

function PageHead({ kicker, title, children, actions }) {
  return <div className="page-head"><div>{kicker && <p className="eyebrow">{kicker}</p>}<h1>{title}</h1>{children && <p className="muted">{children}</p>}</div>{actions}</div>
}

/* ===================== Home ===================== */
function greeting() { const h = new Date().getHours(); return h < 12 ? 'Good morning' : h < 17 ? 'Good afternoon' : 'Good evening' }

function Home({ user, onOpen }) {
  const today = lookOfTheDay()
  const liked = (user.styles?.length ? user.styles : ['clean', 'casual', 'minimal']).map(collectionById).filter(Boolean)
  const picks = liked.flatMap(c => c.looks.map(l => lookById(l.id))).filter(l => l.id !== today.id).slice(0, 8)
  const fresh = useMemo(() => pieces.filter((p, i) => i % 7 === 0).slice(0, 8), [])
  const womenOnly = user.shopFor === 'women'
  return <div className="page">
    <section className="welcome">
      <div><p className="eyebrow">{greeting()}</p><h1>{user.name.split(' ')[0]}, here’s what looks good today.</h1></div>
      {user.role === 'dealer' && <a className="btn btn-soft" href="#/app/studio"><Icon name="store" size={18} /> Dealer Studio</a>}
    </section>
    {womenOnly && <div className="banner"><Icon name="spark" /><div><strong>The women’s edit is on its way.</strong><p>We’re approving the first women’s looks and dealers now. Meanwhile, explore how the app works with our menswear collection.</p></div></div>}

    <a className="today" href={'#/app/look/' + today.id} style={{ '--tone': today.collection.tone }}>
      <div className="today-copy">
        <span className="pill"><span className="dot" /> Look of the day</span>
        <h2>{today.name}</h2>
        <p>{cleanDescription(today)}</p>
        <div className="today-pieces">{today.pieces.slice(0, 4).map(p => <span key={p.id} className="mini-piece"><Cutout src={pieceAsset(pieceById(p.id))} /></span>)}{today.pieces.length > 4 && <span className="mini-more">+{today.pieces.length - 4}</span>}</div>
        <span className="btn">See the breakdown <Icon name="arrow" size={18} /></span>
      </div>
      <div className="today-art"><Cutout src={asset(today.id, 'model')} alt={today.name} eager /></div>
    </a>

    <section className="block">
      <div className="block-head"><h2>Picked for your style</h2><a className="link" href="#/app/explore">See all <Icon name="arrow" size={16} /></a></div>
      <div className="rail">{picks.map((l, i) => <LookCard key={l.id} look={l} eager={i < 3} />)}</div>
    </section>

    <section className="block">
      <div className="block-head"><h2>Shop by mood</h2></div>
      <div className="mood-grid">{collections.map(c => <a key={c.id} className="mood" href={'#/app/explore?c=' + c.id} style={{ '--tone': c.tone }}>
        <span className="mood-art"><Cutout src={asset(c.looks[0].id, 'model')} /></span><span><strong>{c.short}</strong><small>{c.looks.length} looks</small></span></a>)}</div>
    </section>

    <section className="block">
      <div className="block-head"><h2>Pieces worth knowing</h2><a className="link" href="#/app/pieces">Browse pieces <Icon name="arrow" size={16} /></a></div>
      <div className="piece-grid">{fresh.map(p => <PieceCard key={p.id} piece={p} onOpen={onOpen} />)}</div>
    </section>
  </div>
}

/* ===================== Explore ===================== */
function Explore({ params }) {
  const c = params.get('c') || ''
  const list = c ? looks.filter(l => l.collection.id === c) : looks
  const col = collectionById(c)
  return <div className="page">
    <PageHead kicker="Explore" title={col ? col.title : 'Every approved look'}>{col ? col.mood : `${looks.length} looks across ${collections.length} collections. All reviewed, all wearable.`}</PageHead>
    <div className="chips-scroll" role="tablist" aria-label="Collections">
      <a role="tab" aria-selected={!c} className={'chip' + (!c ? ' on' : '')} href="#/app/explore">All</a>
      {collections.map(x => <a role="tab" aria-selected={c === x.id} key={x.id} className={'chip' + (c === x.id ? ' on' : '')} href={'#/app/explore?c=' + x.id}>{x.short}</a>)}
    </div>
    <div className="look-grid">{list.map((l, i) => <LookCard key={l.id} look={l} eager={i < 4} showCollection={!c} />)}</div>
  </div>
}

/* ===================== Look detail ===================== */
function LookPage({ id, onOpen }) {
  const look = lookById(id)
  if (!look) return <div className="page"><Empty icon="compass" title="We couldn’t find that look." action={<a className="btn" href="#/app/explore">Back to Explore</a>}>It may have been retired from the collection.</Empty></div>
  const siblings = look.collection.looks.map(l => lookById(l.id)).filter(l => l.id !== look.id)
  return <div className="page">
    <a className="back" href={'#/app/explore?c=' + look.collection.id}><Icon name="back" size={18} /> {look.collection.title}</a>
    <section className="look-hero" style={{ '--tone': look.collection.tone }}>
      <div className="look-stage">
        <Cutout src={asset(look.id, 'model')} alt={'Full outfit: ' + look.name} eager />
        <span className="badge"><Icon name="shield" size={15} /> Approved look</span>
      </div>
      <div className="look-info">
        <p className="eyebrow">{look.collection.short}</p>
        <h1>{look.name}</h1>
        <p className="lead">{cleanDescription(look)}</p>
        <div className="look-facts">
          <div><strong>{look.pieces.length}</strong><span>pieces</span></div>
          <div><strong>{[...new Set(look.pieces.flatMap(p => p.colors))].length}</strong><span>colours</span></div>
          <div><span className="swatches big">{[...new Set(look.pieces.flatMap(p => p.colors))].slice(0, 5).map(c => <i key={c} className="swatch" style={{ '--c': swatch(c) }} title={c} />)}</span><span>palette</span></div>
        </div>
        <div className="look-actions"><LookSave look={look} /><a className="btn btn-ghost" href="#breakdown" onClick={e => { e.preventDefault(); document.getElementById('breakdown').scrollIntoView({ behavior: 'smooth' }) }}>Shop the pieces <Icon name="arrow" size={18} /></a></div>
      </div>
    </section>
    <section id="breakdown" className="block">
      <div className="block-head"><div><h2>The breakdown</h2><p className="muted">Tap a piece to see which approved dealers have it.</p></div></div>
      <div className="piece-grid">{look.pieces.map(p => <PieceCard key={p.id} piece={pieceById(p.id)} onOpen={onOpen} />)}</div>
    </section>
    {siblings.length > 0 && <section className="block">
      <div className="block-head"><h2>More from {look.collection.short}</h2></div>
      <div className="rail">{siblings.map(l => <LookCard key={l.id} look={l} showCollection={false} />)}</div>
    </section>}
  </div>
}

function LookSave({ look }) {
  const saved = useStore(s => savedOf(s, 'looks').includes(look.id))
  return <button className={'btn' + (saved ? ' btn-soft' : '')} onClick={() => toggleSaved('looks', look.id)}>
    <Icon name={saved ? 'check' : 'heart'} size={18} /> {saved ? 'Saved to your looks' : 'Save this look'}
  </button>
}

/* ===================== Pieces (catalogue) ===================== */
const PAGE = 24
function Pieces({ params, onOpen }) {
  const [q, setQ] = useState(params.get('q') || '')
  const [type, setType] = useState('')
  const [color, setColor] = useState('')
  const [page, setPage] = useState(1)
  const head = useRef(null)
  useEffect(() => { setQ(params.get('q') || ''); setPage(1) }, [params.get('q')])
  const list = pieces.filter(p => (!type || p.type === type) && (!color || p.colors.includes(color)) &&
    [p.name, p.type, p.look.name, p.look.collection.title, ...p.colors].join(' ').toLowerCase().includes(q.trim().toLowerCase()))
  const pages = Math.max(1, Math.ceil(list.length / PAGE))
  const move = n => { setPage(n); head.current?.scrollIntoView({ behavior: 'smooth' }) }
  const reset = () => { setQ(''); setType(''); setColor(''); setPage(1) }
  return <div className="page">
    <div ref={head}><PageHead kicker="Pieces" title="Find a piece.">Every item from every approved look — searchable.</PageHead></div>
    <div className="filters">
      <label className="search-field"><Icon name="search" size={18} /><input type="search" placeholder="Search by name, colour or look" value={q} onChange={e => { setQ(e.target.value); setPage(1) }} aria-label="Search pieces" /></label>
      <select value={type} onChange={e => { setType(e.target.value); setPage(1) }} aria-label="Piece type"><option value="">All types</option>{pieceTypes.map(t => <option key={t}>{t}</option>)}</select>
      <select value={color} onChange={e => { setColor(e.target.value); setPage(1) }} aria-label="Colour"><option value="">All colours</option>{pieceColors.map(t => <option key={t}>{t}</option>)}</select>
    </div>
    <p className="result-count">{list.length} {list.length === 1 ? 'piece' : 'pieces'}{(q || type || color) && <button className="link" onClick={reset}>Clear filters</button>}</p>
    {list.length ? <div className="piece-grid">{list.slice((page - 1) * PAGE, page * PAGE).map(p => <PieceCard key={p.id} piece={p} onOpen={onOpen} />)}</div>
      : <Empty icon="search" title="Nothing matches that yet." action={<button className="btn" onClick={reset}>Clear filters</button>}>Try a broader word like “shirt” or “black”.</Empty>}
    {pages > 1 && <nav className="pagination" aria-label="Pages">
      <button className="btn btn-ghost" disabled={page === 1} onClick={() => move(page - 1)}><Icon name="back" size={18} /> Previous</button>
      <span>Page {page} of {pages}</span>
      <button className="btn btn-ghost" disabled={page === pages} onClick={() => move(page + 1)}>Next <Icon name="arrow" size={18} /></button>
    </nav>}
  </div>
}

/* ===================== Saved ===================== */
function Saved({ onOpen }) {
  const [tab, setTab] = useState('looks')
  const savedLooks = useStore(s => savedOf(s, 'looks')).map(lookById).filter(Boolean)
  const savedPieces = useStore(s => savedOf(s, 'pieces')).map(pieceById).filter(Boolean)
  return <div className="page">
    <PageHead kicker="Saved" title="Your wardrobe wishlist." />
    <div className="segmented tabs" role="tablist">
      <button role="tab" aria-selected={tab === 'looks'} className={tab === 'looks' ? 'on' : ''} onClick={() => setTab('looks')}>Looks <small>{savedLooks.length}</small></button>
      <button role="tab" aria-selected={tab === 'pieces'} className={tab === 'pieces' ? 'on' : ''} onClick={() => setTab('pieces')}>Pieces <small>{savedPieces.length}</small></button>
    </div>
    {tab === 'looks' && (savedLooks.length ? <div className="look-grid">{savedLooks.map(l => <LookCard key={l.id} look={l} />)}</div>
      : <Empty icon="heart" title="No saved looks yet." action={<a className="btn" href="#/app/explore">Explore looks</a>}>Tap the heart on any look to keep it here.</Empty>)}
    {tab === 'pieces' && (savedPieces.length ? <div className="piece-grid">{savedPieces.map(p => <PieceCard key={p.id} piece={p} onOpen={onOpen} />)}</div>
      : <Empty icon="hanger" title="No saved pieces yet." action={<a className="btn" href="#/app/pieces">Browse pieces</a>}>Save pieces to track when approved dealers stock them.</Empty>)}
  </div>
}

/* ===================== Profile ===================== */
function Profile({ user }) {
  const [edit, setEdit] = useState(false)
  const [styles, setStyles] = useState(user.styles || [])
  const [shopFor, setShopFor] = useState(user.shopFor || 'men')
  const [saved, setSaved] = useState(false)
  const dealer = user.role === 'dealer'
  const save = () => { updateUser({ styles, shopFor }); setEdit(false); setSaved(true); setTimeout(() => setSaved(false), 2500) }
  return <div className="page narrow">
    <PageHead kicker="Profile" title="Your account" />
    <section className="panel profile-card">
      <span className="avatar xl">{user.name[0]}</span>
      <div><h2>{user.name}</h2><p className="muted">{user.email} · {user.phone}</p>
        <span className={'status ' + (dealer ? 'review' : 'ok')}>{dealer ? (user.dealerStatus === 'review' ? 'Dealer · application under review' : 'Approved dealer') : 'Shopper'}</span></div>
    </section>
    {!dealer && <section className="panel">
      <div className="panel-head"><h2>Style profile</h2>{!edit && <button className="btn btn-ghost btn-small" onClick={() => setEdit(true)}>Edit</button>}</div>
      {saved && <p className="toast-inline" role="status"><Icon name="check" size={16} /> Style profile updated</p>}
      {!edit ? <dl className="kv">
        <div><dt>Shopping for</dt><dd>{{ men: 'Men', women: 'Women', both: 'Men & women' }[user.shopFor || 'men']}</dd></div>
        <div><dt>Styles</dt><dd>{(user.styles || []).map(s => collectionById(s)?.short).filter(Boolean).join(', ') || '—'}</dd></div>
        <div><dt>Sizes</dt><dd>{[user.sizes?.top && 'Top ' + user.sizes.top, user.sizes?.bottom && 'Waist ' + user.sizes.bottom, user.sizes?.shoe && 'Shoe ' + user.sizes.shoe].filter(Boolean).join(' · ') || '—'}</dd></div>
        <div><dt>Budget</dt><dd>{user.budget || '—'}</dd></div>
      </dl> : <div className="form">
        <div className="segmented">{[['men', 'Men'], ['women', 'Women'], ['both', 'Both']].map(([v, l]) => <button key={v} type="button" className={shopFor === v ? 'on' : ''} onClick={() => setShopFor(v)}>{l}</button>)}</div>
        <div className="chip-select">{collections.map(c => <button key={c.id} type="button" className={'chip' + (styles.includes(c.id) ? ' on' : '')} onClick={() => setStyles(s => s.includes(c.id) ? s.filter(x => x !== c.id) : [...s, c.id])}>{c.short}</button>)}</div>
        <div className="form-nav"><button className="btn btn-ghost" onClick={() => setEdit(false)}>Cancel</button><button className="btn" onClick={save}>Save changes</button></div>
      </div>}
    </section>}
    {dealer && <section className="panel"><div className="panel-head"><h2>Business</h2></div>
      <dl className="kv"><div><dt>Shop</dt><dd>{user.business}</dd></div><div><dt>Area</dt><dd>{user.area}</dd></div><div><dt>Stocks</dt><dd>{user.categories?.join(', ')}</dd></div><div><dt>Catalogue</dt><dd>{user.catalogue || '—'}</dd></div></dl>
    </section>}
    <section className="panel">
      <div className="panel-head"><h2>Session</h2></div>
      <p className="muted">Your account lives on this device in demo mode.</p>
      <button className="btn btn-ghost" onClick={() => { logout(); go('/') }}><Icon name="logout" size={18} /> Log out</button>
    </section>
  </div>
}

/* ===================== Dealer Studio ===================== */
function Studio({ user }) {
  const subs = useStore(submissionsOf)
  const eligible = pieces.filter(p => !user.categories?.length || user.categories.includes(p.type))
  const [f, setF] = useState({ pieceId: '', price: '', currency: 'USD', size: '', condition: 'New', note: '', photo: '' })
  const [err, setErr] = useState({})
  const [ok, setOk] = useState(false)
  const chosen = pieceById(f.pieceId)
  function onPhoto(e) {
    const file = e.target.files?.[0]
    if (!file) return
    if (!file.type.startsWith('image/')) return setErr({ photo: 'Please choose an image file.' })
    if (file.size > 4e6) return setErr({ photo: 'Keep photos under 4 MB.' })
    const r = new FileReader(); r.onload = () => setF(p => ({ ...p, photo: r.result })); r.readAsDataURL(file)
  }
  function submit(e) {
    e.preventDefault()
    const x = {}
    if (!chosen) x.pieceId = 'Choose the approved piece this item matches.'
    if (!(Number(f.price) > 0)) x.price = 'Enter your asking price.'
    if (!f.photo) x.photo = 'Add a real photo of your item.'
    setErr(x)
    if (Object.keys(x).length) return
    submitListing({ pieceId: f.pieceId, price: Number(f.price).toFixed(2), currency: f.currency, size: f.size, condition: f.condition, note: f.note, photo: f.photo.length < 400000 ? f.photo : '' })
    setF({ pieceId: '', price: '', currency: 'USD', size: '', condition: 'New', note: '', photo: '' }); setOk(true); setTimeout(() => setOk(false), 3000)
  }
  return <div className="page">
    <PageHead kicker="Dealer Studio" title={user.business || 'Your shop'}>Match your stock to approved pieces. Every listing is reviewed before shoppers see it.</PageHead>
    <div className="status-card">
      <div className="status-steps">
        {[['Applied', true], ['Under review', user.dealerStatus === 'review'], ['Approved', user.dealerStatus === 'approved']].map(([l, on], i) =>
          <div key={l} className={'s-step' + (on || i === 0 ? ' on' : '')}><span>{i + 1}</span>{l}</div>)}
      </div>
      <p className="muted">We’re reviewing <strong>{user.business}</strong>. You can prepare listings now — they’ll go into review together with your application.</p>
    </div>
    <div className="studio-grid">
      <form className="panel form" onSubmit={submit} noValidate>
        <div className="panel-head"><h2>New listing</h2></div>
        {ok && <p className="toast-inline" role="status"><Icon name="check" size={16} /> Listing sent for review</p>}
        <label className={'field' + (err.pieceId ? ' has-error' : '')}><span className="field-label">Which approved piece does it match?</span>
          <select value={f.pieceId} onChange={e => setF({ ...f, pieceId: e.target.value })}><option value="">Choose a piece</option>
            {collections.map(c => <optgroup key={c.id} label={c.title}>{eligible.filter(p => p.look.collection.id === c.id).map(p => <option key={p.id} value={p.id}>{p.name} — {p.look.name}</option>)}</optgroup>)}
          </select>{err.pieceId && <span className="field-error">{err.pieceId}</span>}
          <span className="field-hint">Only pieces from approved looks can be listed.</span></label>
        {chosen && <div className="match-preview"><span><Cutout src={pieceAsset(chosen)} /></span><div><strong>{chosen.name}</strong><small>{chosen.type} · {chosen.colors.join(', ')}</small></div></div>}
        <div className="two">
          <label className={'field' + (err.price ? ' has-error' : '')}><span className="field-label">Asking price</span>
            <div className="input-group"><select value={f.currency} onChange={e => setF({ ...f, currency: e.target.value })} aria-label="Currency"><option>USD</option><option>ZiG</option></select>
              <input inputMode="decimal" placeholder="0.00" value={f.price} onChange={e => setF({ ...f, price: e.target.value.replace(/[^\d.]/g, '') })} /></div>
            {err.price && <span className="field-error">{err.price}</span>}</label>
          <label className="field"><span className="field-label">Sizes available</span><input placeholder="e.g. S, M, L" value={f.size} onChange={e => setF({ ...f, size: e.target.value })} /></label>
        </div>
        <label className="field"><span className="field-label">Condition</span><div className="segmented">{['New', 'Like new', 'Used'].map(c => <button key={c} type="button" className={f.condition === c ? 'on' : ''} onClick={() => setF({ ...f, condition: c })}>{c}</button>)}</div></label>
        <label className={'upload' + (err.photo ? ' has-error' : '')}>
          {f.photo ? <LoadingImage src={f.photo} alt="Your item" /> : <><Icon name="upload" size={24} /><span><strong>Upload a real photo</strong><small>JPG or PNG, under 4 MB</small></span></>}
          <input type="file" accept="image/*" onChange={onPhoto} />
        </label>{err.photo && <span className="field-error">{err.photo}</span>}
        <label className="field"><span className="field-label">Note for shoppers (optional)</span><textarea rows="2" maxLength="200" value={f.note} onChange={e => setF({ ...f, note: e.target.value })} /></label>
        <button className="btn btn-lg btn-block">Submit for review</button>
      </form>
      <section className="panel">
        <div className="panel-head"><h2>Your listings</h2><span className="count">{subs.length}</span></div>
        {subs.length ? <ul className="listing-list">{subs.map(s => { const p = pieceById(s.pieceId); return <li key={s.id}>
          <span className="listing-art">{s.photo ? <LoadingImage src={s.photo} alt="" /> : <Cutout src={p && pieceAsset(p)} />}</span>
          <div><strong>{p?.name || 'Piece'}</strong><small>{s.currency} {s.price}{s.size && ' · ' + s.size} · {s.condition}</small><span className="status review">Pending review</span></div>
          <button className="icon-btn" aria-label="Withdraw listing" onClick={() => withdrawListing(s.id)}><Icon name="close" size={18} /></button>
        </li> })}</ul> : <Empty icon="store" title="No listings yet.">Your submitted listings and their review status will show here.</Empty>}
      </section>
    </div>
  </div>
}
