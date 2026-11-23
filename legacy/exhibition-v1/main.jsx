import React, { useEffect, useRef, useState } from 'react'
import { createRoot } from 'react-dom/client'
import { collections as inventory } from '../data/exhibition.json'
import sellers from '../data/seller-catalogue.json'
import { matchingSellers } from './seller-matches.mjs'
import './style.css'

const collections = [...inventory.filter(collection => collection.id === 'clean'), ...inventory.filter(collection => collection.id !== 'clean')]
const artwork = import.meta.glob('../public/exhibition/**/*.webp', { eager:true, query:'?url', import:'default' })
const asset = (id, role) => artwork['../public/exhibition/' + id + '/' + role + '.webp']
function pieceAsset(piece) {
  const exact = piece.id.slice(piece.look.id.length + 1)
  return asset(piece.look.id,exact) || asset('items',piece.artworkKey || piece.shape + '-' + piece.colors[0])
}
const allLooks = collections.flatMap(collection => collection.looks)
const pieces = allLooks.flatMap(look => look.pieces.map(piece => ({ ...piece, look })))
const varieties = [...new Set(pieces.map(piece => piece.type))].sort()
const pageSize = 24

function Brand() {
  return <a className="brand" href="#/" aria-label="GAvENa FIts home">GAvENa FIts<small>Artistic Design</small></a>
}

function Cutout({ src, alt, eager = false }) {
  return src ? <img className="cutout" src={src} alt={alt}
    loading={eager ? 'eager' : 'lazy'} fetchPriority={eager && alt ? 'high' : 'auto'} decoding="async" />
    : <span className="artwork-missing">Image pending</span>
}

function Figure({ look, eager }) {
  return <figure className="figure">
    <div className="figure-image">
      <Cutout src={asset(look.id,'model')} alt={'Full outfit: ' + look.name} eager={eager} />
    </div>
    <figcaption aria-live="polite">{look.name}</figcaption>
  </figure>
}

function PieceTile({ piece, onPick }) {
  return <button className="piece-tile" onClick={() => onPick(piece)} aria-haspopup="dialog">
    <span className="piece-image"><Cutout src={pieceAsset(piece)} alt="" /></span>
    <span className="piece-name">{piece.name}<span aria-hidden="true">↗</span></span>
  </button>
}

function Chapter({ collection, index, onPick }) {
  const [selected, choose] = useState(collection.looks[0].id)
  const look = collection.looks.find(option => option.id === selected)
  const Title = index === 0 ? 'h1' : 'h2'
  const breakdownId = 'pieces-' + collection.id
  const selectedPieces = pieces.filter(piece => piece.look.id===look.id)
  const description=look.id==='clean' ? 'An ivory open-collar shirt, wide black trousers and white sneakers. A simple palette gives each piece room to stand out.' : look.description.replace(/^(Titled (?:mannequin )?board|Flat-lay screenshot|Flat lay|Screenshot)\.?\s*(?:of |with )?/i,'')
  function focusPieces(event) {
    event.preventDefault()
    const element = document.getElementById(breakdownId)
    element.scrollIntoView({block:'nearest'})
    element.querySelector('button')?.focus({preventScroll:true})
  }
  return <section id={'collection-' + collection.id} data-look={collection.id} className="chapter" tabIndex={-1}>
    <div className="chapter-stage">
      <div className="chapter-copy">
        <Title>{collection.title}</Title>
        <p>{description[0].toUpperCase()+description.slice(1)}</p>
        <a className="line-link" href={'#' + breakdownId} onClick={focusPieces}>Explore the pieces <span aria-hidden="true">↓</span></a>
      </div>
      <Figure look={look} eager={index===0} />
      <aside className="related" aria-label={collection.title + ' looks'}>
        <div className="look-rail-header"><p className="eyebrow">Looks in this collection</p><span>{collection.looks.length}</span></div>
        <div className="look-rail">
          {collection.looks.map((option,position) => <button type="button" className="related-look" key={option.id}
            onClick={() => choose(option.id)} aria-pressed={selected===option.id}>
            <Cutout src={asset(option.id,'model')} alt="" eager={index===0&&position<3} /><span>{option.name}</span>
          </button>)}
        </div>
      </aside>
    </div>
    <div className="breakdown" id={breakdownId}>
      <div><p className="eyebrow">Outfit breakdown</p><p className="breakdown-note">Select a piece to see seller matches.</p></div>
      <div className="piece-tray">{selectedPieces.map(piece => <PieceTile key={piece.id} piece={piece} onPick={onPick} />)}</div>
    </div>
  </section>
}

function Catalogue({ onPick }) {
  const [query,setQuery] = useState('')
  const [type,setType] = useState('')
  const [page,setPage] = useState(1)
  const matches = pieces.filter(piece => (!type || piece.type === type) &&
    [piece.name,piece.type,piece.look.title,piece.look.name,...piece.colors].join(' ').toLowerCase().includes(query.trim().toLowerCase()))
  const totalPages=Math.ceil(matches.length/pageSize)
  function move(next) {
    setPage(next)
    document.getElementById('catalogue-heading').scrollIntoView()
  }
  return <section className="catalogue">
    <h1 id="catalogue-heading">Find a piece.</h1>
    <div className="filters">
      <label>Search pieces<input type="search" value={query} onChange={event => {setQuery(event.target.value);setPage(1)}} /></label>
      <label>Piece type<select value={type} onChange={event => {setType(event.target.value);setPage(1)}}>
        <option value="">All types</option>{varieties.map(value => <option key={value}>{value}</option>)}
      </select></label>
    </div>
    {matches.length ? <div className="catalogue-grid">{matches.slice((page-1)*pageSize,page*pageSize).map(piece => <PieceTile key={piece.id} piece={piece} onPick={onPick} />)}</div> : <p>No pieces match your search.</p>}
    {totalPages>1 && <nav className="pagination" aria-label="Catalogue pages">
      <button type="button" onClick={() => move(page-1)} disabled={page===1}>Previous</button>
      <span>{page} / {totalPages}</span>
      <button type="button" onClick={() => move(page+1)} disabled={page===totalPages}>Next</button>
    </nav>}
  </section>
}

function PieceDialog({ piece, onClose }) {
  const ref = useRef(null)
  useEffect(() => {
    if (!piece) return
    const dialog = ref.current
    const previous = document.activeElement
    dialog.showModal()
    return () => {
      if (dialog.open) dialog.close()
      if (previous?.isConnected) previous.focus({preventScroll:true})
    }
  }, [piece])
  const matches = piece ? matchingSellers(sellers,piece.id) : []
  return <dialog ref={ref} className="piece-dialog" aria-labelledby="piece-title"
    onCancel={event => {event.preventDefault();onClose()}}
    onClick={event => {if (event.target === event.currentTarget) onClose()}}>
    {piece && <div className="dialog-content">
      <button type="button" className="close" onClick={onClose} aria-label="Close piece details" autoFocus>×</button>
      <div className="dialog-art"><Cutout src={pieceAsset(piece)} alt={piece.name} eager /><p className="eyebrow">Style reference</p></div>
      <div className="dialog-copy"><p className="eyebrow">{piece.look.title}</p><h2 id="piece-title">{piece.name}</h2><p>{piece.description}</p>
        <div className="seller-matches"><h3>Matching seller catalogues</h3>
          {matches.length ? matches.map(seller => <article key={seller.id}>
            <h4>{seller.name}</h4><ul>{seller.items.map(item => <li key={item.id}>{item.name}{item.price && ' · ' + item.price}</li>)}</ul>
            <a className="line-link" href={seller.link} target="_blank" rel="noreferrer">Open seller catalogue <span aria-hidden="true">↗</span></a>
          </article>) : <p>No seller catalogues have a matching item yet.</p>}
        </div>
      </div>
    </div>}
  </dialog>
}

const readRoute = () => window.location.hash.startsWith('#/') ? window.location.hash.slice(2) : ''
function App() {
  const [route,setRoute] = useState(readRoute)
  const [active,setActive] = useState(collections[0].id)
  const [piece,setPiece] = useState(null)
  const gallery = route !== 'catalogue'
  useEffect(() => {
    const read = () => setRoute(readRoute())
    window.addEventListener('hashchange',read)
    return () => window.removeEventListener('hashchange',read)
  }, [])
  function moveTo(id) {
    const section = document.getElementById('collection-' + id)
    if (!section) return
    setActive(id)
    section.scrollIntoView({block:'start'})
    section.focus({preventScroll:true})
  }
  useEffect(() => {
    if (gallery && route.startsWith('look/')) moveTo(route.slice(5))
    else {
      window.scrollTo(0,0)
      if (!gallery) document.getElementById('main').focus({preventScroll:true})
    }
  }, [route,gallery])
  useEffect(() => {
    if (!gallery || !('IntersectionObserver' in window)) return
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) if (entry.isIntersecting) setActive(entry.target.dataset.look)
    }, {rootMargin:'-24% 0px -48% 0px'})
    document.querySelectorAll('[data-look]').forEach(section => observer.observe(section))
    return () => observer.disconnect()
  }, [gallery])
  useEffect(() => {
    if (!gallery) return
    const rail = document.querySelector('.collections')
    const tab = rail?.querySelector('[aria-current="location"]')
    if (!tab) return
    const frame = rail.getBoundingClientRect()
    const selected = tab.getBoundingClientRect()
    if (selected.left < frame.left || selected.right > frame.right) {
      rail.scrollLeft += selected.left + selected.width / 2 - frame.left - frame.width / 2
    }
  }, [active,gallery])
  function navigate(event,id) {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || route !== 'look/' + id) return
    event.preventDefault()
    moveTo(id)
  }
  return <>
    <a className="skip" href="#main" onClick={event => {event.preventDefault();document.getElementById('main').focus()}}>Skip to content</a>
    <header className="header"><Brand /><nav aria-label="Main navigation">
      <a href="#/" aria-current={gallery ? 'page' : undefined}>Explore Fits</a>
      <a href="#/catalogue" aria-current={route === 'catalogue' ? 'page' : undefined}>Find Pieces</a>
    </nav></header>
    {gallery && <nav className="collections" aria-label="Collections">
      {collections.map(collection => <a key={collection.id} className={active === collection.id ? 'active' : ''}
        aria-current={active === collection.id ? 'location' : undefined} href={'#/look/' + collection.id} onClick={event => navigate(event,collection.id)}>{collection.short}</a>)}
    </nav>}
    <main id="main" tabIndex={-1}>{gallery ?
      collections.map((collection,index) => <Chapter key={collection.id} collection={collection} index={index} onPick={setPiece} />)
      : <Catalogue onPick={setPiece} />}</main>
    <footer><Brand /><a href="#/catalogue">Find Pieces</a></footer>
    <PieceDialog piece={piece} onClose={() => setPiece(null)} />
  </>
}
createRoot(document.getElementById('root')).render(<App />)
