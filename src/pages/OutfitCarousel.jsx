import React, { useRef } from 'react'
import { Icon, OutfitImage } from '../ui.jsx'
import { outfitStudio } from '../data.js'

export default function OutfitCarousel({ outfits, activeId, onSelect, modelMode }) {
  const activeIndex = outfits.findIndex(outfit => outfit.id === activeId)
  const gesture = useRef(null)
  const suppressClick = useRef(false)
  const multiple = outfits.length > 1

  function step(direction) {
    const next = outfits[activeIndex + direction]
    if (next) onSelect(next.id)
  }

  function startSwipe(event) {
    if (!event.isPrimary || event.button !== 0) return
    suppressClick.current = false
    gesture.current = { id: event.pointerId, x: event.clientX, y: event.clientY }
  }

  function trackSwipe(event) {
    const start = gesture.current
    if (start?.id !== event.pointerId) return
    const dx = Math.abs(event.clientX - start.x)
    const dy = Math.abs(event.clientY - start.y)
    if (dx > 10 && dx > dy && !suppressClick.current) {
      suppressClick.current = true
      event.currentTarget.setPointerCapture(event.pointerId)
    }
  }

  function finishSwipe(event) {
    const start = gesture.current
    if (start?.id !== event.pointerId) return
    gesture.current = null
    const dx = event.clientX - start.x
    if (Math.abs(dx) >= 40 && Math.abs(dx) > Math.abs(event.clientY - start.y)) {
      suppressClick.current = true
      step(dx < 0 ? 1 : -1)
    }
  }

  function onKeyDown(event) {
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return
    event.preventDefault()
    step(event.key === 'ArrowLeft' ? -1 : 1)
  }

  return <div className="mood-portrait outfit-carousel model-studio" data-studio={outfitStudio(activeId)} role="group" aria-label="Outfit slideshow"
    tabIndex={multiple ? 0 : undefined} onKeyDown={multiple ? onKeyDown : undefined}>
    <div className="outfit-carousel-stage" data-multiple={multiple} onPointerDown={multiple ? startSwipe : undefined}
      onPointerMove={multiple ? trackSwipe : undefined} onPointerUp={multiple ? finishSwipe : undefined}
      onPointerCancel={() => { gesture.current = null }} onDragStart={event => event.preventDefault()}
      onClickCapture={event => {
        if (suppressClick.current && event.detail > 0) event.stopPropagation()
      }}>
      {outfits.map((outfit, index) => {
        const offset = index - activeIndex
        const preview = Math.abs(offset) === 1
        return <button key={outfit.id} type="button" className="outfit-carousel-slide"
          data-position={Math.max(-2, Math.min(2, offset))} disabled={!preview}
          aria-hidden={Math.abs(offset) > 1 ? true : undefined}
          aria-label={preview ? 'Show ' + outfit.name : undefined} onClick={() => onSelect(outfit.id)}>
          {Math.abs(offset) <= 2 && <OutfitImage look={outfit} modelMode={modelMode} eager={Math.abs(offset) <= 1} />}
        </button>
      })}
    </div>
    {multiple && <div className="outfit-carousel-controls">
      <button type="button" className="icon-btn" aria-label="Previous outfit" disabled={activeIndex === 0} onClick={() => step(-1)}><Icon name="back" size={18} /></button>
      <span aria-live="polite">{activeIndex + 1} / {outfits.length}</span>
      <button type="button" className="icon-btn" aria-label="Next outfit" disabled={activeIndex === outfits.length - 1} onClick={() => step(1)}><Icon name="arrow" size={18} /></button>
    </div>}
  </div>
}
