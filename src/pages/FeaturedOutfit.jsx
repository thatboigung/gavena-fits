import React, { useEffect, useRef, useState } from 'react'
import { collections, lookById, outfitStudio, pieceAsset, pieceById } from '../data.js'
import { ModelModeSwitch } from '../model-mode.jsx'
import { BagItemStatus, Cutout, Icon, OutfitImage } from '../ui.jsx'

function pickFeaturedLooks() {
  const picks = collections.map(({ looks }) => looks[Math.floor(Math.random() * looks.length)].id)
  for (let index = picks.length - 1; index > 0; index--) {
    const swap = Math.floor(Math.random() * (index + 1))
    ;[picks[index], picks[swap]] = [picks[swap], picks[index]]
  }
  return picks
}

export default function FeaturedOutfit({ onBrowse, onOpenLook, onOpenPiece, dialogOpen }) {
  const [outfits] = useState(pickFeaturedLooks)
  const [index, setIndex] = useState(0)
  const [playing, setPlaying] = useState(() => !matchMedia('(prefers-reduced-motion: reduce)').matches)
  const [hovered, setHovered] = useState(false)
  const [focused, setFocused] = useState(false)
  const [visible, setVisible] = useState(false)
  const boardRef = useRef(null)
  const featured = lookById(outfits[index])
  const rotating = playing && visible && !hovered && !focused && !dialogOpen

  useEffect(() => {
    if (!('IntersectionObserver' in window)) {
      setVisible(true)
      return
    }
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { threshold: .25 })
    observer.observe(boardRef.current)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (!rotating) return
    const timer = window.setTimeout(() => setIndex(current => (current + 1) % outfits.length), 6500)
    return () => window.clearTimeout(timer)
  }, [index, outfits.length, rotating])

  function browse(direction) {
    setPlaying(false)
    setIndex(current => (current + direction + outfits.length) % outfits.length)
  }
  const pieces = featured.pieces.map(({ id }) => pieceById(id))

  return <section className="editorial-hero wrap" aria-labelledby="featured-outfit-title">
    <div className="editorial-intro">

      <h2 id="featured-outfit-title">Minimal<br />essentials.</h2>
      <p className="editorial-lead">Complete outfits, styled piece by piece. Find your fit and order through WhatsApp.</p>
      <div className="editorial-actions">
        <a className="btn" href="#/shop?view=looks">Shop full looks</a>
        <a className="link" href="#edit" onClick={onBrowse}>Browse by mood</a>
      </div>
    </div>

    <article className="editorial-board" ref={boardRef} aria-label="Featured outfit slideshow"
      onMouseEnter={() => setHovered(true)} onMouseLeave={() => setHovered(false)}
      onFocusCapture={() => setFocused(true)}
      onBlurCapture={event => { if (!event.currentTarget.contains(event.relatedTarget)) setFocused(false) }}>
      <header className="board-heading">
        <h2 aria-live={rotating ? 'off' : 'polite'}>{featured.name}</h2>
        {!featured.femaleOnly && <ModelModeSwitch />}
      </header>
      <div className="board-layout">
        <div className="board-model model-studio" data-studio={outfitStudio(featured.id)}>
          <OutfitImage look={featured} eager />
        </div>
        <ul className="board-pieces" key={featured.id} aria-label="Pieces in this outfit" tabIndex={0}>
          {pieces.map(piece => <li key={piece.id}>
            <button type="button" onClick={() => onOpenPiece(piece)} aria-haspopup="dialog">
              <span className="board-piece-image"><Cutout src={pieceAsset(piece)} eager /></span>
              <span className="board-piece-copy"><strong>{piece.name}</strong><span className="kicker">{piece.type}</span><small>{piece.colors.join(' / ')}</small><BagItemStatus piece={piece} /></span>
            </button>
          </li>)}
        </ul>
      </div>
      <div className="board-slideshow-controls" role="group" aria-label="Featured outfit controls">
        <button type="button" className="icon-btn" aria-label="Previous featured outfit" onClick={() => browse(-1)}><Icon name="back" size={18} /></button>
        <span>{featured.collection.short}</span>
        <button type="button" className="icon-btn" aria-label="Next featured outfit" onClick={() => browse(1)}><Icon name="arrow" size={18} /></button>
        <button type="button" className="board-play" onClick={() => setPlaying(current => !current)}>{playing ? 'Pause' : 'Play'}</button>
      </div>
      <button type="button" className="board-shop" onClick={() => onOpenLook(featured)} aria-haspopup="dialog">View outfit details</button>
    </article>
  </section>
}
