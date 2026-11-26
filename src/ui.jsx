import React, { useEffect, useRef, useState } from 'react'
import { DEVELOPER } from './config.js'
import { LoadingImage } from './loading.jsx'
import { POLICY_LINKS } from './legal.js'
import { useRoute } from './router.js'
import { modelAsset, pieceAsset, pieceById, cleanDescription, outfitStudio } from './data.js'
import { ModelModeSwitch, useModelMode } from './model-mode.jsx'
import { useBag, useBagOpen, bagHasPiece, setBagOpen, addToBag, addLook, setQty, setSize, removeItem, clearBag, whatsappLink } from './cart.js'

export function OutfitImage({ look, eager = false, modelMode }) {
  const preference = useModelMode()
  const mode = look.femaleOnly ? 'female' : modelMode ?? preference
  const source = modelAsset(look.id, mode)
  return <Cutout src={source} alt={look.name + ' on a ' + mode + ' mannequin'} className="mannequin" eager={eager} />
}

/* ---------- Icons ---------- */
const paths = {
  bag: 'M5.5 8h13l-1 12.5h-11zM9 8V6.5a3 3 0 0 1 6 0V8',
  arrow: 'M5 12h14m-5-5 5 5-5 5',
  back: 'M19 12H5m5-5-5 5 5 5',
  close: 'M6 6l12 12M18 6 6 18',
  plus: 'M12 5v14M5 12h14',
  minus: 'M5 12h14',
  check: 'm5 12.5 4.5 4.5L19 7.5',
  search: 'M11 18a7 7 0 1 0 0-14 7 7 0 0 0 0 14Zm9 2-4-4',
  menu: 'M4 8h16M4 16h16',
  trash: 'M5 7h14M10 11v6m4-6v6M6.5 7l1 13h9l1-13M9.5 7V4.5h5V7',
  spark: 'M12 3c.6 4.6 2.4 6.4 7 7-4.6.6-6.4 2.4-7 7-.6-4.6-2.4-6.4-7-7 4.6-.6 6.4-2.4 7-7Z'
}
export function Icon({ name, size = 20 }) {
  return <svg className="icon" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor"
    strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={paths[name]} /></svg>
}
export function WhatsAppIcon({ size = 20 }) {
  return <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" fill="currentColor">
    <path d="M12 2.2a9.7 9.7 0 0 0-8.3 14.8L2.4 21.7l4.8-1.3A9.7 9.7 0 1 0 12 2.2Zm0 17.7a8 8 0 0 1-4.1-1.1l-.3-.2-2.9.8.8-2.8-.2-.3A8 8 0 1 1 12 19.9Zm4.4-6c-.2-.1-1.4-.7-1.7-.8-.2-.1-.4-.1-.5.1l-.8.9c-.1.2-.3.2-.5.1a6.5 6.5 0 0 1-3.3-2.9c-.2-.4.3-.4.8-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.5-.4h-.5a.9.9 0 0 0-.7.3 2.8 2.8 0 0 0-.9 2.1 4.9 4.9 0 0 0 1 2.6 11.2 11.2 0 0 0 4.3 3.8c1.6.7 2.2.7 3 .6a2.6 2.6 0 0 0 1.7-1.2 2.1 2.1 0 0 0 .1-1.2c0-.1-.2-.2-.4-.3Z" />
  </svg>
}

/* ---------- Brand: the smiling hanger ---------- */
export function Mark({ size = 40 }) {
  return <svg className="mark" width={size} height={size} viewBox="0 0 48 48" aria-hidden="true">
    <path className="mark-blob" d="M24 3c10 0 21 6 21 19 0 14-9 23-21 23S3 37 3 24 13 3 24 3Z" />
    <path d="M24 13.5a3 3 0 1 1 3-3c0 1.8-3 2.3-3 4.4L11.3 24a1.4 1.4 0 0 0 .8 2.6h23.8a1.4 1.4 0 0 0 .8-2.6L24 15" fill="none" stroke="var(--ink)" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
    <circle cx="20" cy="31.5" r="1.5" fill="var(--ink)" /><circle cx="28" cy="31.5" r="1.5" fill="var(--ink)" />
    <path d="M20.5 35.5q3.5 2.6 7 0" fill="none" stroke="var(--ink)" strokeWidth="1.8" strokeLinecap="round" />
  </svg>
}
export function Logo({ showMark = true, current = false }) {
  return <a className="logo" href="#/" aria-label="Gavena Fits home" aria-current={current ? 'page' : undefined}>{showMark && <Mark />}<span className="logo-word">Gavena <i>Fits</i></span></a>
}

/* ---------- Hand-drawn bits ---------- */
export const Squiggle = ({ className = '' }) => <svg className={'squiggle ' + className} viewBox="0 0 220 18" preserveAspectRatio="none" aria-hidden="true">
  <path d="M3 12C25 4 40 15 62 9s38-6 58 1 40 4 58-3 28-2 39 3" fill="none" stroke="currentColor" strokeWidth="3.2" strokeLinecap="round" /></svg>
export const Arrow = ({ className = '', flip }) => <svg className={'hand-arrow ' + className} viewBox="0 0 90 60" aria-hidden="true" style={flip ? { transform: 'scaleX(-1)' } : undefined}>
  <path d="M4 8c20 2 44 10 58 34M62 42l-12-4M62 42l2-12" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" /></svg>

/* ---------- Images ---------- */
export function Cutout({ src, alt = '', eager = false, className = '' }) {
  return src ? <LoadingImage className={'cutout ' + className} src={src} alt={alt} loading={eager ? 'eager' : 'lazy'} fetchPriority={eager ? 'high' : undefined} />
    : <span className="artwork-missing"><Mark size={34} /><small>Photo soon</small></span>
}

/* ---------- Header ---------- */
function headerSurface(header) {
  const y = Math.ceil(header.getBoundingClientRect().bottom)
  if (y < 0 || y >= window.innerHeight) return null
  const section = document.elementsFromPoint(window.innerWidth / 2, y)
    .map(element => element.closest('section, main, footer'))
    .find(Boolean)

  for (let surface = section; surface; surface = surface.parentElement) {
    const background = getComputedStyle(surface).backgroundColor
    const rgb = background.match(/^rgb\((\d+),\s*(\d+),\s*(\d+)\)$/)
    if (!rgb) continue
    const [red, green, blue] = rgb.slice(1).map(channel => {
      const level = Number(channel) / 255
      return level <= .04045 ? level / 12.92 : ((level + .055) / 1.055) ** 2.4
    })
    const luminance = .2126 * red + .7152 * green + .0722 * blue
    return { background, foreground: luminance > .179 ? '#000' : '#fff' }
  }
  return null
}

export function Header({ links = [] }) {
  const { path } = useRoute()
  const bag = useBag()
  const count = bag.reduce((a, i) => a + i.qty, 0)
  const [menu, setMenu] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const headerRef = useRef(null)
  useEffect(() => {
    const header = headerRef.current
    let frame
    const update = () => {
      frame = undefined
      setScrolled(window.scrollY > 10)
      const surface = headerSurface(header)
      header.style.setProperty('--header-surface', surface?.background ?? '')
      header.style.setProperty('--header-text', surface?.foreground ?? '')
    }
    const schedule = () => {
      if (frame === undefined) frame = requestAnimationFrame(update)
    }
    schedule()
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule)
    return () => {
      if (frame !== undefined) cancelAnimationFrame(frame)
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', schedule)
      header.style.removeProperty('--header-surface')
      header.style.removeProperty('--header-text')
    }
  }, [path])
  return <header ref={headerRef} className={'header' + (scrolled ? ' scrolled' : '')}>
    <div className="wrap header-inner">
      <Logo showMark={false} current={path === '/'} />
      <nav id="main-nav" className={'nav' + (menu ? ' open' : '')} aria-label="Main">
        {[...links, ['#/geraldin', 'Naia'], ['#/black', 'BlACK'], ['#/music', 'GMG'], ['#/investors', 'Investors'], ['#/journal', 'Journal'], ['#/legal/contact', 'Contact']].map(([href, label, onClick]) => {
          const target = href.slice(1)
          const active = href.startsWith('#/') && (path === target || (target !== '/' && path.startsWith(target + '/')))
          return <a key={label} href={href} aria-current={active ? 'page' : undefined} onClick={e => { onClick?.(e); setMenu(false) }}>{label}</a>
        })}
      </nav>
      <div className="header-actions">
        <button className="bag-btn" onClick={() => setBagOpen(true)} aria-label={`Open bag, ${count} items`}>
          <Icon name="bag" size={22} />{count > 0 && <span className="bag-count">{count}</span>}
        </button>
        <button className="icon-btn menu-btn" aria-expanded={menu} aria-controls="main-nav" aria-label="Menu" onClick={() => setMenu(!menu)}><Icon name={menu ? 'close' : 'menu'} /></button>
      </div>
    </div>
  </header>
}

export function Footer() {
  return <footer className="footer">
    <div className="wrap footer-top">
      <div className="footer-brand"><Logo /><p>Clothes with character, picked for people who want to look good every day. Style, confidence and culture.</p></div>
      <div><h4>Visit</h4><a href="#/">Home</a><a href="#/shop">The shop</a><a href="#/shop?view=looks">Full looks</a><a href="#/geraldin">Naia by Geraldin Knife</a><a href="#/black">BlACK</a><a href="#/music">Gavena Music Group</a><a href="#/investors">Investors & partners</a><a href="#/journal">Journal</a></div>
      <div><h4>Order</h4><span>Add pieces to your bag</span><span>Send your bag to Gavena Fits</span><span>Confirm your order on WhatsApp</span></div>
      <div><h4>Policies</h4>{POLICY_LINKS.map(([href, label]) => <a key={href} href={href}>{label}</a>)}</div>
      <div><h4>Developer</h4><DeveloperLinks /></div>
    </div>
    <div className="wrap footer-base"><span className="hand">made with love in Harare</span><span>© {new Date().getFullYear()} Gavena Fits</span></div>
  </footer>
}

export function DeveloperLinks() {
  return <>
    <a href={DEVELOPER.website} target="_blank" rel="noreferrer">Gavena · gavena.com</a>
    <a href={DEVELOPER.whatsapp} target="_blank" rel="noreferrer">WhatsApp {DEVELOPER.phone}</a>
    <a href={`mailto:${DEVELOPER.email}`}>{DEVELOPER.email}</a>
  </>
}

/* ---------- Cards ---------- */
export function PieceCard({ piece, onOpen, index = 0, href, configure = false, collection }) {
  const artwork = <span className="piece-art"><span className="piece-blob" /><Cutout src={pieceAsset(piece)} /></span>
  const label = 'View ' + (piece.colour ? piece.colour + ' ' : '') + piece.name
  return <article className="piece" style={{ '--tilt': ((index % 3) - 1) * 1.2 + 'deg' }}>
    {href ? <a className="piece-hit" href={href} aria-label={label}>{artwork}</a>
      : <button className="piece-hit" onClick={() => onOpen(piece)} aria-haspopup="dialog" aria-label={label}>{artwork}</button>}
    <div className="piece-foot">
      <div><h3>{piece.name}</h3>
        {collection && <small className="muted">{collection}{piece.colour && ' · ' + piece.colour}</small>}
        {piece.colors.length > 0 && <span className="swatches">{piece.colors.map(c => <i key={c} title={c} style={{ '--c': swatch(c) }} />)}</span>}
      </div>
      {configure ? <a className="btn btn-small btn-ghost" href={href} aria-label={'Configure ' + piece.name}>Configure</a> : <AddButton piece={piece} />}
    </div>
  </article>
}

export function BagItemStatus({ piece }) {
  const bag = useBag()
  return bagHasPiece(bag, piece) && <span className="item-in-bag"><Icon name="check" size={13} /> In bag</span>
}

export function AddButton({ piece, label, compact = false }) {
  const bag = useBag()
  const has = bagHasPiece(bag, piece)
  const itemLabel = piece.colour ? piece.colour + ' ' + piece.name : piece.name
  return <button className={'add' + (has ? ' in' : '') + (label ? ' wide' : '')} onClick={() => addToBag(piece, { open: compact || Boolean(label) })} aria-label={(has ? 'Add another ' : 'Add to bag: ') + itemLabel}>
    <Icon name={has && !compact ? 'check' : 'plus'} size={18} />{label && <span>{has ? 'In your bag — add another' : label}</span>}
  </button>
}

export function LookCard({ look, onOpen, index = 0 }) {
  return <button className="look" onClick={() => onOpen(look)} style={{ '--tone': look.collection.tone, '--shape': shapes[index % shapes.length] }}>
    <span className="look-art model-studio" data-studio={outfitStudio(look.id)}><span className="look-blob" /><OutfitImage look={look} eager={index < 4} /></span>
    <span className="look-body"><strong>{look.name}</strong><span className="muted">{look.pieces.length} pieces{look.unisex && ' · Unisex'}</span></span>
  </button>
}
export const shapes = ['62% 38% 46% 54% / 60% 44% 56% 40%', '44% 56% 60% 40% / 52% 62% 38% 48%', '56% 44% 38% 62% / 42% 52% 48% 58%', '40% 60% 54% 46% / 58% 40% 60% 42%']

const colorMap = {
  black: '#1d1b19', white: '#fbfaf6', ivory: '#efe6d3', cream: '#ecdfc4', grey: '#9a978f', gray: '#9a978f', charcoal: '#45423d',
  navy: '#27375a', blue: '#4b70ab', brown: '#6b4a32', tan: '#b88b5f', beige: '#d8c4a2', green: '#4d6a44', olive: '#6e6f43',
  forest: '#2e4934', red: '#a8372d', burgundy: '#6b2530', yellow: '#e2b13a', silver: '#c2c3c2', gold: '#c4a14a', stone: '#c8bfae',
  taupe: '#93887c', indigo: '#33416b', denim: '#5a7aa6', pink: '#d99aa4', orange: '#d9773f', purple: '#6c4d8a', khaki: '#a99b6a'
}
export const swatch = c => colorMap[c] || colorMap[c.split(/[-\s]/).pop()] || '#cfc4b2'

/* ---------- Modal shell ---------- */
export function Modal({ open, onClose, children, className = '', label }) {
  const ref = useRef(null)
  useEffect(() => {
    const d = ref.current
    if (!d) return
    if (open && !d.open) { d.showModal() }
    if (!open && d.open) d.close()
  }, [open])
  return <dialog ref={ref} className={'modal ' + className} aria-label={label}
    onCancel={e => { e.preventDefault(); onClose() }} onClose={() => open && onClose()} onClick={e => { if (e.target === e.currentTarget) onClose() }}>
    {open && <>{children}<button className="icon-btn modal-close" onClick={onClose} aria-label="Close"><Icon name="close" /></button></>}
  </dialog>
}

export function PieceModal({ piece, onClose, onOpenLook }) {
  return <Modal open={!!piece} onClose={onClose} className="piece-modal" label={piece?.name}>
    {piece && <div className="pm">
      <div className="pm-art" style={{ '--tone': piece.look.collection.tone }}>
        <span className="pm-blob" /><Cutout src={pieceAsset(piece)} alt={piece.name} eager />
        
      </div>
      <div className="pm-copy">
        <h2>{piece.name}</h2>
        
        <p className="muted">{piece.description.replace(' The image illustrates this style.', '')} Styled in the <b>{piece.look.name}</b> look.</p>
        <div className="chips">{piece.colors.map(c => <span key={c} className="chip"><i style={{ '--c': swatch(c) }} />{c}</span>)}</div>
        <AddButton piece={piece} label="Add to bag" />
        <button className="link" onClick={() => onOpenLook(piece.look)}>See the full look it belongs to <Icon name="arrow" size={16} /></button>
        <p className="fine">Gavena Fits confirms prices and sizes on WhatsApp.</p>
      </div>
    </div>}
  </Modal>
}

export function LookModal({ look, onClose, onOpenPiece }) {
  const pieces = look ? look.pieces.map(p => pieceById(p.id)) : []
  return <Modal open={!!look} onClose={onClose} className="look-modal" label={look?.name}>
    {look && <div className="lm">
      <div className="lm-stage model-studio" data-studio={outfitStudio(look.id)} style={{ '--tone': look.collection.tone }}>
        <span className="lm-blob" /><OutfitImage look={look} eager />
        <span className="lm-tag hand">{look.collection.short.toLowerCase()} mood</span>
      </div>
      <div className="lm-copy">
        <h2>{look.name}</h2>
        {!look.femaleOnly && <ModelModeSwitch />}
        <p className="muted">{cleanDescription(look)}</p>
        <h3 className="lm-sub">Outfit breakdown</h3>
        <ul className="cast">{pieces.map(p => <li key={p.id}>
          <button className="cast-hit" onClick={() => onOpenPiece(p)}><span className="cast-art"><Cutout src={pieceAsset(p)} /></span>
            <span><strong>{p.name}</strong><small className="kicker">{p.type}</small></span></button>
          <AddButton piece={p} />
        </li>)}</ul>
        <button className="btn btn-block" onClick={() => addLook(look, pieces)}><Icon name="bag" size={18} /> Add the whole look</button>
      </div>
    </div>}
  </Modal>
}

/* ---------- Bag drawer ---------- */
export function BagDrawer() {
  const open = useBagOpen()
  const bag = useBag()
  const [info, setInfo] = useState({ name: '', area: '', note: '' })
  const count = bag.reduce((a, i) => a + i.qty, 0)
  useEffect(() => {
    const on = e => { if (e.key === 'Escape') setBagOpen(false) }
    if (open) { document.addEventListener('keydown', on); document.body.style.overflow = 'hidden' }
    return () => { document.removeEventListener('keydown', on); document.body.style.overflow = '' }
  }, [open])
  return <div className={'drawer-wrap' + (open ? ' open' : '')} aria-hidden={!open}>
    <div className="drawer-scrim" onClick={() => setBagOpen(false)} />
    <aside className="drawer" role="dialog" aria-modal="true" aria-label="Your bag">
      <div className="drawer-head"><h2>Your bag <span className="hand">{count ? `${count} piece${count > 1 ? 's' : ''}` : 'is feeling empty'}</span></h2>
        <button className="icon-btn" onClick={() => setBagOpen(false)} aria-label="Close bag"><Icon name="close" /></button></div>
      {bag.length === 0 ? <div className="drawer-empty">
        <Mark size={84} />
        <p className="hand big">nothing in here yet…</p>
        <p className="muted">Add pieces or a whole look, then send your bag to Gavena Fits on WhatsApp. No buyer account needed.</p>
        <a className="btn" href="#/shop" onClick={() => setBagOpen(false)}>Browse the shop</a>
      </div> : <>
        <ul className="bag-list">{bag.map(i => { const p = pieceById(i.id); return <li key={i.id}>
          <span className="bag-art">{p ? <Cutout src={pieceAsset(p)} /> : null}</span>
          <div className="bag-info">
            <strong>{i.name}</strong><small>{i.type} · {i.look}</small>
            <input className="size-input" placeholder="Size (optional)" value={i.size} onChange={e => setSize(i.id, e.target.value)} aria-label={'Size for ' + i.name} />
          </div>
          <div className="qty"><button onClick={() => setQty(i.id, i.qty - 1)} aria-label="Less"><Icon name="minus" size={16} /></button><span>{i.qty}</span><button onClick={() => setQty(i.id, i.qty + 1)} aria-label="More"><Icon name="plus" size={16} /></button></div>
          <button className="icon-btn small" onClick={() => removeItem(i.id)} aria-label={'Remove ' + i.name}><Icon name="trash" size={17} /></button>
        </li> })}</ul>
        <div className="drawer-foot">
          <div className="order-fields">
            <input placeholder="Your name (optional)" value={info.name} onChange={e => setInfo({ ...info, name: e.target.value })} aria-label="Your name" />
            <input placeholder="Your area, e.g. Avondale (optional)" value={info.area} onChange={e => setInfo({ ...info, area: e.target.value })} aria-label="Your area" />
            <textarea rows="2" placeholder="Anything we should know? (optional)" value={info.note} onChange={e => setInfo({ ...info, note: e.target.value })} aria-label="Note" />
          </div>
          <a className="btn btn-wa btn-block" href={whatsappLink(bag, info)} target="_blank" rel="noreferrer"><WhatsAppIcon /> Send bag to Gavena Fits</a>
          <p className="fine">Confirm prices, sizes and delivery with Gavena Fits on WhatsApp.</p>
          <button className="link danger" onClick={clearBag}>Empty the bag</button>
        </div>
      </>}
    </aside>
  </div>
}
