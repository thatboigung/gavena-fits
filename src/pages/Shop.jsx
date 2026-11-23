import React, { useEffect, useState } from 'react'
import { Header, Footer, Icon, PieceCard, LookCard, PieceModal, LookModal, swatch } from '../ui.jsx'
import { collections, looks, pieces, pieceTypes, pieceColors, collectionById, pieceById } from '../data.js'

import { ModelModeSwitch } from '../model-mode.jsx'

const STEP = 24

export default function Shop({ params }) {
  const [view, setView] = useState(params.get('view') === 'looks' ? 'looks' : 'pieces')
  const [col, setCol] = useState(params.get('c') || '')
  const [fit, setFit] = useState(params.get('fit') || '')
  const [q, setQ] = useState('')
  const [type, setType] = useState('')
  const [color, setColor] = useState('')
  const [shown, setShown] = useState(STEP)
  const [look, setLook] = useState(null)
  const [piece, setPiece] = useState(null)
  const linkedPiece = params.get('piece')
  useEffect(() => { if (linkedPiece) setPiece(pieceById(linkedPiece) ?? null) }, [linkedPiece])
  useEffect(() => { setCol(params.get('c') || ''); setFit(params.get('fit') || ''); if (params.get('view')) setView(params.get('view')) }, [params.toString()])
  useEffect(() => setShown(STEP), [view, col, q, type, color, fit])

  const term = q.trim().toLowerCase()
  const matchesFit = look => fit === 'female' ? look.femaleOnly : fit !== 'unisex' || !look.femaleOnly
  const fitCollections = new Set(looks.filter(matchesFit).map(look => look.collection.id))
  const pieceList = pieces.filter(p => matchesFit(p.look) && (!col || p.look.collection.id === col) && (!type || p.type === type) && (!color || p.colors.includes(color)) &&
    (!term || [p.name, p.type, p.look.name, p.look.collection.title, ...p.colors].join(' ').toLowerCase().includes(term)))
  const lookList = looks.filter(l => matchesFit(l) && (!col || l.collection.id === col) &&
    (!term || [l.name, l.description, l.collection.title].join(' ').toLowerCase().includes(term)) &&
    (!type || l.pieces.some(p => p.type === type)) && (!color || l.pieces.some(p => p.colors.includes(color))))
  const list = view === 'looks' ? lookList : pieceList
  const c = collectionById(col)
  const filtered = col || q || type || color || fit
  const reset = () => { setCol(''); setQ(''); setType(''); setColor(''); setFit('') }

  return <>
    <Header links={[['#/', 'Home'], ['#/shop', 'Shop']]} />
    <main className="shop">
      <section className="shop-hero wrap">
        <a className="back" href="#/"><Icon name="back" size={18} /> Back home</a>
        <h1>{c ? <>{c.title} <em>edit.</em></> : fit === 'female' ? 'Shop the Female edit.' : 'Shop'}</h1>
        <p className="lead">{c ? c.mood : 'Add pieces to your bag, choose a seller who stocks them, and send an enquiry directly on WhatsApp.'}</p>
      </section>

      <section className="wrap shop-tools" aria-label="Filters">
        <div className="tools-row">
          <div className="switch" role="tablist" aria-label="View">
            <button role="tab" aria-selected={view === 'pieces'} className={view === 'pieces' ? 'on' : ''} onClick={() => setView('pieces')}>Pieces <small>{pieceList.length}</small></button>
            <button role="tab" aria-selected={view === 'looks'} className={view === 'looks' ? 'on' : ''} onClick={() => setView('looks')}>Full looks <small>{lookList.length}</small></button>
          </div>
          <label className="search"><Icon name="search" size={18} /><input type="search" placeholder="Search shirts, loafers, black, date night…" value={q} onChange={e => setQ(e.target.value)} aria-label="Search" /></label>
          <select value={type} onChange={e => setType(e.target.value)} aria-label="Type of piece"><option value="">Every type</option>{pieceTypes.map(t => <option key={t}>{t}</option>)}</select>
        </div>
        {view === 'looks' && lookList.some(look => !look.femaleOnly) && <ModelModeSwitch />}
        <div className="mood-chips" aria-label="Mood and fit">
          {['unisex', 'female'].map(option => <button key={option} type="button"
            className={'chip' + (fit === option ? ' on' : '')} aria-pressed={fit === option}
            onClick={() => { setFit(fit === option ? '' : option); setCol('') }}>
            {option === 'female' ? 'Female' : 'Unisex'}
          </button>)}
          <button className={'chip' + (!col ? ' on' : '')} onClick={() => setCol('')}>All moods</button>
          {collections.filter(x => fitCollections.has(x.id)).map(x => <button key={x.id} className={'chip' + (col === x.id ? ' on' : '')} onClick={() => setCol(col === x.id ? '' : x.id)} style={{ '--tone': x.tone }}>{!fit && x.audience === 'female' ? 'Female · ' + x.short : x.short}</button>)}
        </div>
        <div className="color-dots" aria-label="Colour">
          <span className="hand">colour:</span>
          {pieceColors.map(cl => <button key={cl} className={'dot-btn' + (color === cl ? ' on' : '')} style={{ '--c': swatch(cl) }} onClick={() => setColor(color === cl ? '' : cl)} aria-pressed={color === cl} aria-label={cl} title={cl} />)}
          {filtered && <button className="link" onClick={reset}>Clear all</button>}
        </div>
      </section>

      <section className="wrap shop-results">
        {list.length === 0 ? <div className="nothing"><p className="hand big">hmm, nobody here matches that…</p><p className="muted">Try another word or colour, or clear the filters.</p><button className="btn" onClick={reset}>Clear filters</button></div>
          : view === 'looks'
            ? <div className="look-grid">{lookList.slice(0, shown).map((l, i) => <LookCard key={l.id} look={l} index={i} onOpen={setLook} />)}</div>
            : <div className="piece-grid">{pieceList.slice(0, shown).map((p, i) => <PieceCard key={p.id} piece={p} index={i} onOpen={setPiece} />)}</div>}
        {list.length > shown && <div className="more"><button className="btn btn-ghost btn-lg" onClick={() => setShown(shown + STEP)}>Show more <span className="hand">({list.length - shown} left)</span></button></div>}
      </section>
    </main>
    <Footer />
    <LookModal look={look} onClose={() => setLook(null)} onOpenPiece={p => { setLook(null); setPiece(p) }} />
    <PieceModal piece={piece} onClose={() => setPiece(null)} onOpenLook={l => { setPiece(null); setLook(l) }} />
  </>
}
