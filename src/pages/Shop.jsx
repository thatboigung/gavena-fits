import React, { useEffect, useState } from 'react'
import { Header, Footer, Icon, PieceCard, LookCard, PieceModal, LookModal, swatch } from '../ui.jsx'
import { collections, looks, pieces, pieceTypes, pieceColors, collectionById, pieceById } from '../data.js'

import { ModelModeSwitch } from '../model-mode.jsx'
import { blackShirts } from '../black-data.js'
import { naiaPieces } from '../naia/collection.js'
import { signatureFootwearKeys, signaturePieces } from '../signature-data.js'

const STEP = 24
const storeCollections = { naia: 'Naia Crochet', black: 'BlACK', signature: 'Gavena Signature' }
const blackPieces = blackShirts.map(shirt => ({
  id: 'black-' + shirt.id, name: shirt.name, blackEdition: shirt.id,
  type: 'T-shirts', colors: [shirt.id === 'gray' ? 'grey' : shirt.id]
}))
const signatureFootwear = new Set(signatureFootwearKeys.map(key => pieces.find(piece => piece.footwearKey === key)?.id))
const catalog = [
  ...naiaPieces.slice(0, 3).map(piece => ({ piece, brand: 'naia' })),
  ...blackPieces.map(piece => ({ piece, brand: 'black' })),
  ...signaturePieces.slice(0, 2).map(piece => ({ piece, brand: 'signature' })),
  ...pieces.map(piece => ({ piece, brand: signatureFootwear.has(piece.id) ? 'signature' : '' })),
  ...naiaPieces.slice(3).map(piece => ({ piece, brand: 'naia' })),
  ...signaturePieces.slice(2).map(piece => ({ piece, brand: 'signature' }))
]
const shopTypes = [...new Set([...pieceTypes, ...catalog.map(({ piece }) => piece.type)])].sort()
const shopColors = [...new Set([...pieceColors, ...catalog.flatMap(({ piece }) => piece.colors)])].sort()

function collectionHref(piece) {
  if (piece.blackEdition) return '#/black?edition=' + piece.blackEdition
  if (piece.id.startsWith('naia-')) return '#/geraldin?piece=' + piece.id
  if (piece.id.startsWith('signature-')) return '#/black?piece=' + piece.id
}

export default function Shop({ params }) {
  const [view, setView] = useState(params.get('view') === 'looks' ? 'looks' : 'pieces')
  const [col, setCol] = useState(params.get('c') || '')
  const [fit, setFit] = useState(params.get('fit') || '')
  const [brand, setBrand] = useState(params.get('brand') || '')
  const [q, setQ] = useState('')
  const [type, setType] = useState('')
  const [color, setColor] = useState('')
  const [shown, setShown] = useState(STEP)
  const [look, setLook] = useState(null)
  const [piece, setPiece] = useState(null)
  const linkedPiece = params.get('piece')
  useEffect(() => { if (linkedPiece && !/^(naia|signature)-/.test(linkedPiece)) setPiece(pieceById(linkedPiece) ?? null) }, [linkedPiece])
  useEffect(() => {
    setCol(params.get('c') || '')
    setFit(params.get('fit') || '')
    setBrand(params.get('brand') || '')
    if (params.get('view') || params.get('brand')) setView(params.get('view') === 'looks' ? 'looks' : 'pieces')
  }, [params.toString()])
  useEffect(() => setShown(STEP), [view, col, q, type, color, fit, brand])

  const term = q.trim().toLowerCase()
  const matchesFit = look => fit === 'female' ? look.femaleOnly : fit !== 'unisex' || !look.femaleOnly
  const fitCollections = new Set(looks.filter(matchesFit).map(look => look.collection.id))
  const pieceList = catalog.filter(({ piece: p, brand: group }) =>
    (!brand || brand === group) &&
    (!fit || (p.look?.collection && matchesFit(p.look))) &&
    (!col || p.look?.collection?.id === col) &&
    (!type || p.type === type) && (!color || p.colors.includes(color)) &&
    (!term || [p.name, p.type, p.look?.name, p.look?.collection?.title, storeCollections[group], ...p.colors].join(' ').toLowerCase().includes(term)))
  const lookList = looks.filter(l => matchesFit(l) && (!col || l.collection.id === col) &&
    (!term || [l.name, l.description, l.collection.title].join(' ').toLowerCase().includes(term)) &&
    (!type || l.pieces.some(p => p.type === type)) && (!color || l.pieces.some(p => p.colors.includes(color))))
  const list = view === 'looks' ? lookList : pieceList
  const c = collectionById(col)
  const filtered = col || q || type || color || fit || brand
  const reset = () => { setCol(''); setQ(''); setType(''); setColor(''); setFit(''); setBrand('') }

  return <>
    <Header links={[['#/', 'Home'], ['#/shop', 'Shop']]} />
    <main className="shop">
      <section className="shop-hero wrap">
        <a className="back" href="#/"><Icon name="back" size={18} /> Back home</a>
        <a className="chip naia-shop-link" href="#/geraldin">Naia Crochet</a>
        <a className="chip naia-shop-link" href="#/black">BlACK</a>
        <h1>{view === 'pieces' && storeCollections[brand] ? storeCollections[brand] : c ? <>{c.title} <em>edit.</em></> : fit === 'female' ? 'Shop the Female edit.' : 'Shop'}</h1>
        <p className="lead">{c ? c.mood : 'Add pieces to your bag, and send an order enquiry directly to Gavena Fits on WhatsApp.'}</p>
      </section>

      <section className="wrap shop-tools" aria-label="Filters">
        <div className="tools-row">
          <div className="switch" role="tablist" aria-label="View">
            <button role="tab" aria-selected={view === 'pieces'} className={view === 'pieces' ? 'on' : ''} onClick={() => setView('pieces')}>Pieces <small>{pieceList.length}</small></button>
            <button role="tab" aria-selected={view === 'looks'} className={view === 'looks' ? 'on' : ''} onClick={() => setView('looks')}>Full looks <small>{lookList.length}</small></button>
          </div>
          <label className="search"><Icon name="search" size={18} /><input type="search" placeholder="Search shirts, loafers, black, date night…" value={q} onChange={e => setQ(e.target.value)} aria-label="Search" /></label>
          <select value={type} onChange={e => setType(e.target.value)} aria-label="Type of piece"><option value="">Every type</option>{(view === 'looks' ? pieceTypes : shopTypes).map(t => <option key={t}>{t}</option>)}</select>
        </div>
        {view === 'pieces' && <div className="mood-chips" aria-label="Shop collections">
          {[['', 'All collections'], ...Object.entries(storeCollections)].map(([id, label]) => <button type="button" key={id}
            className={'chip' + (brand === id ? ' on' : '')} aria-pressed={brand === id}
            onClick={() => { reset(); setBrand(id) }}>{label}</button>)}
        </div>}
        {view === 'looks' && lookList.some(look => !look.femaleOnly) && <ModelModeSwitch />}
        {(view === 'looks' || !brand) && <div className="mood-chips" aria-label="Mood and fit">
          {['unisex', 'female'].map(option => <button key={option} type="button"
            className={'chip' + (fit === option ? ' on' : '')} aria-pressed={fit === option}
            onClick={() => { setFit(fit === option ? '' : option); setCol('') }}>
            {option === 'female' ? 'Female' : 'Unisex'}
          </button>)}
          <button className={'chip' + (!col ? ' on' : '')} onClick={() => setCol('')}>All moods</button>
          {collections.filter(x => fitCollections.has(x.id)).map(x => <button key={x.id} className={'chip' + (col === x.id ? ' on' : '')} onClick={() => setCol(col === x.id ? '' : x.id)} style={{ '--tone': x.tone }}>{!fit && x.audience === 'female' ? 'Female · ' + x.short : x.short}</button>)}
        </div>}
        <div className="color-dots" aria-label="Colour">
          <span className="hand">colour:</span>
          {(view === 'looks' ? pieceColors : shopColors).map(cl => <button key={cl} className={'dot-btn' + (color === cl ? ' on' : '')} style={{ '--c': swatch(cl) }} onClick={() => setColor(color === cl ? '' : cl)} aria-pressed={color === cl} aria-label={cl} title={cl} />)}
          {filtered && <button className="link" onClick={reset}>Clear all</button>}
        </div>
      </section>

      <section className="wrap shop-results">
        {list.length === 0 ? <div className="nothing"><p className="hand big">hmm, nobody here matches that…</p><p className="muted">Try another word or colour, or clear the filters.</p><button className="btn" onClick={reset}>Clear filters</button></div>
          : view === 'looks'
            ? <div className="look-grid">{lookList.slice(0, shown).map((l, i) => <LookCard key={l.id} look={l} index={i} onOpen={setLook} />)}</div>
            : <div className="piece-grid">{pieceList.slice(0, shown).map(({ piece: p, brand: group }, i) => <PieceCard key={p.id} piece={p}
              index={i} onOpen={setPiece} href={collectionHref(p)} configure={Boolean(p.blackEdition)} collection={storeCollections[group]} />)}</div>}
        {list.length > shown && <div className="more"><button className="btn btn-ghost btn-lg" onClick={() => setShown(shown + STEP)}>Show more <span className="hand">({list.length - shown} left)</span></button></div>}
      </section>
    </main>
    <Footer />
    <LookModal look={look} onClose={() => setLook(null)} onOpenPiece={p => { setLook(null); setPiece(p) }} />
    <PieceModal piece={piece} onClose={() => setPiece(null)} onOpenLook={l => { setPiece(null); setLook(l) }} />
  </>
}
