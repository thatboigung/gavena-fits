import React, { useState } from 'react'
import { cleanDescription, collections, lookById, pieceAsset, pieceById } from '../data.js'
import { BagItemStatus, Cutout } from '../ui.jsx'
import { ModelModeSwitch } from '../model-mode.jsx'
import OutfitCarousel from './OutfitCarousel.jsx'
import { NaiaMoodPreview } from './NaiaPreview.jsx'
import { BlackMoodPreview } from './BlackPreview.jsx'

const edits = [
  { id: 'unisex', label: 'Unisex', collections: collections.filter(collection => collection.audience !== 'female') },
  { id: 'female', label: 'Female', collections: collections.filter(collection => collection.audience === 'female') }
]

function initialSelections() {
  return Object.fromEntries(edits.map(({ id, collections: [first] }) => [id, { mood: first.id, look: first.looks[0].id }]))
}

export default function MoodShop({ onOpenLook, onOpenPiece, stock }) {
  const [audience, setAudience] = useState('unisex')
  const [selections, setSelections] = useState(initialSelections)
  const [brand, setBrand] = useState(null)
  const edit = edits.find(option => option.id === audience)
  const selection = selections[audience]
  const mood = edit.collections.find(collection => collection.id === selection.mood)
  const look = lookById(selection.look)
  const pieces = look.pieces.map(piece => pieceById(piece.id))
  const fullFitSelected = stock && pieces.every(stock.has)
  const target = stock?.target ?? 'profile'

  function choose(moodId, lookId) {
    setBrand(null)
    setSelections(current => ({ ...current, [audience]: { mood: moodId, look: lookId } }))
  }

  function chooseAudience(id) {
    setBrand(null)
    setAudience(id)
  }

  function navigateTabs(event, index) {
    const next = { ArrowLeft: 1 - index, ArrowRight: 1 - index, Home: 0, End: 1 }[event.key]
    if (next === undefined) return
    event.preventDefault()
    chooseAudience(edits[next].id)
    event.currentTarget.parentElement.children[next].focus()
  }

  return <section id={stock ? 'stock-edit' : 'edit'} className="section edit" aria-labelledby="mood-title">
    <div className="wrap">
      <div className="section-head split">
        <h2 id="mood-title">{stock ? 'Choose stock by' : 'Shop by'} <em>mood.</em></h2>
        {!stock && <a className="btn btn-ghost" href={'#/shop?view=looks&fit=' + audience}>Shop {audience} looks</a>}
      </div>
      <div className="switch mood-edit-tabs" role="tablist" aria-label="Outfit edit">
        {edits.map(({ id, label }, index) => <button key={id} type="button" role="tab"
          id={'mood-tab-' + id} aria-controls="mood-edit-panel" aria-selected={id === audience}
          tabIndex={id === audience ? 0 : -1} className={id === audience ? 'on' : ''}
          onClick={() => chooseAudience(id)} onKeyDown={event => navigateTabs(event, index)}>{label}</button>)}
      </div>
      <div role="tabpanel" id="mood-edit-panel" aria-labelledby={'mood-tab-' + audience}>
        <div className="mood-picker" role="group" aria-label="Choose a mood">
          {!stock && <>
            <button type="button" className="mood-choice" aria-pressed={brand === 'naia'} onClick={() => setBrand('naia')}>Naia Crochet</button>
            <button type="button" className="mood-choice" aria-pressed={brand === 'black'} onClick={() => setBrand('black')}>BlACK</button>
          </>}
          {edit.collections.map(collection => <button
            key={collection.id}
            className="mood-choice"
            aria-pressed={!brand && mood.id === collection.id}
            onClick={() => choose(collection.id, collection.looks[0].id)}
          >{collection.short}</button>)}
        </div>
  
        {brand === 'naia' ? <NaiaMoodPreview /> : brand === 'black' ? <BlackMoodPreview /> : <div className="mood-showcase" style={{ '--tone': mood.tone }}>
          <div className="mood-showcase-head">
            <h3>{mood.title}</h3>
            <p>{mood.mood}</p>
            {audience === 'unisex' && <ModelModeSwitch />}
          </div>
          <article className="mood-feature" aria-labelledby="mood-look-title">
            <OutfitCarousel key={mood.id} outfits={mood.looks} activeId={look.id}
              onSelect={id => choose(mood.id, id)} />
            <div className="mood-outfit">
              <div className="mood-outfit-head">
                <h4 id="mood-look-title" aria-live="polite">{look.name}</h4>
                {look.unisex && <span className="muted">Unisex</span>}
              </div>
              <p className="mood-caption muted">{cleanDescription(look)}</p>
              <h5 className="mood-pieces-label">In this outfit</h5>
              <ul className="mood-pieces" key={look.id} aria-label="Pieces in this outfit">
                {pieces.map(piece => <li key={piece.id}>
                  <button type="button" aria-haspopup={stock ? undefined : 'dialog'}
                    aria-pressed={stock ? stock.has(piece) : undefined}
                    aria-label={stock ? (stock.has(piece) ? 'Remove from ' : 'Add to ') + target + ': ' + piece.name : undefined}
                    disabled={stock?.pending} onClick={() => stock ? stock.toggle(piece) : onOpenPiece(piece)}>
                    <span className="mood-piece-image"><Cutout src={pieceAsset(piece)} /></span>
                    <span className="mood-piece-name">{piece.name}<span className="kicker">{piece.type}</span>
                      {stock ? <span className={stock.has(piece) ? 'item-in-bag' : 'muted'}>{stock.has(piece) ? 'In ' + target : 'Add to ' + target}</span> : <BagItemStatus piece={piece} />}
                    </span>
                  </button>
                </li>)}
              </ul>
              {stock ? <button type="button" className="btn" disabled={fullFitSelected || stock.pending} onClick={() => stock.add(pieces)}>
                {fullFitSelected ? 'Full fit in ' + target : 'Add full fit to ' + target}
              </button> : <button type="button" className="btn" aria-haspopup="dialog" onClick={() => onOpenLook(look)}>Shop this outfit</button>}
            </div>
          </article>
        </div>}
      </div>
    </div>
  </section>
}
