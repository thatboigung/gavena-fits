import React, { useMemo, useState } from 'react'
import { looks, pieces, pieceAsset, pieceById } from '../data.js'
import { bagProductKey } from '../bag-product.mjs'
import { groupWeeklyStaples, planWardrobeWeeks } from '../wardrobe-planner.mjs'
import { BagItemStatus, Cutout, Icon } from '../ui.jsx'
import OutfitCarousel from './OutfitCarousel.jsx'

function StapleItems({ items, onOpenPiece }) {
  return <ul className="staple-item-list">
    {items.map(piece => <li key={bagProductKey(piece)}>
      <button type="button" aria-haspopup="dialog" onClick={() => onOpenPiece(piece)}>
        <span className="staple-item-image"><Cutout src={pieceAsset(piece)} /></span>
        <span>{piece.name}</span>
        <BagItemStatus piece={piece} />
      </button>
    </li>)}
  </ul>
}

export default function WardrobeStaples({ onOpenLook, onOpenPiece }) {
  const [audience, setAudience] = useState('male')
  const [edits] = useState(() => ({ male: planWardrobeWeeks(looks, 'male'), female: planWardrobeWeeks(looks, 'female') }))
  const [activeWeek, setActiveWeek] = useState(0)
  const [activeDay, setActiveDay] = useState(0)
  const [expanded, setExpanded] = useState(null)
  const options = edits[audience]
  const { name: weekName, week } = options[activeWeek]
  const groups = useMemo(
    () => groupWeeklyStaples(week.map(day => day.look.pieces.map(piece => pieceById(piece.id))), pieces, audience),
    [week, audience]
  )
  const day = week[activeDay]
  const openGroup = groups.find(group => group.name === expanded)
  const essentials = new Set(openGroup?.essentials.map(bagProductKey))
  const featured = openGroup?.pieces.filter(piece => !essentials.has(bagProductKey(piece))) ?? []

  function chooseWeek(index) {
    setActiveWeek(index)
    setExpanded(null)
  }

  return <section id="staples" className="section cast-section" aria-labelledby="staples-title">
    <div className="wrap">
      <div className="section-head center"><h2 id="staples-title">Wardrobe staples.</h2></div>
      <div className="weekly-lookbook">
        <div className="weekly-copy">
          <h3>Outfits for the week</h3>
          <p className="muted">Swipe through seven looks for different days and occasions.</p>
          <div className="switch weekly-audience" role="group" aria-label="Weekly mannequin">
            {[['male', 'Male'], ['female', 'Female']].map(([id, label]) => <button
              key={id} type="button" className={audience === id ? 'on' : ''} aria-pressed={audience === id}
              onClick={() => { setAudience(id); setExpanded(null) }}>{label}</button>)}
          </div>
          <div role="group" className="weekly-days" aria-label="Choose a day">
            {week.map((entry, index) => <button key={entry.name} type="button"
              className={'chip' + (index === activeDay ? ' on' : '')} aria-pressed={index === activeDay}
              aria-label={entry.name} onClick={() => setActiveDay(index)}>{entry.short}</button>)}
          </div>
        </div>
        <article className="weekly-post" aria-label="Weekly outfit poster">
          <header className="weekly-post-header"><strong>{day.name}</strong><span>{day.occasion}</span></header>
          <OutfitCarousel outfits={week.map(entry => entry.look)} activeId={day.look.id} modelMode={audience}
            onSelect={id => setActiveDay(week.findIndex(entry => entry.look.id === id))} />
          <div className="weekly-post-caption">
            <h4 aria-live="polite">{day.look.name}</h4>
            <button className="link" type="button" aria-haspopup="dialog" onClick={() => onOpenLook(day.look)}>View outfit details</button>
          </div>
          <details className="weekly-alternatives">
            <summary><span>Alternative weeks</span><small aria-live="polite">{weekName}</small><Icon name="plus" size={16} /></summary>
            <div role="group" aria-label="Pick a week">
              {options.map((option, index) => <button key={option.id} type="button"
                className={'chip' + (index === activeWeek ? ' on' : '')} aria-pressed={index === activeWeek}
                onClick={() => chooseWeek(index)}>{option.name}</button>)}
            </div>
          </details>
        </article>
        <div className="weekly-wardrobe">
          <h3>Wardrobe items</h3>
          <div className="cast-grid staple-row" role="group" aria-label="Staple categories">
            {groups.map(group => {
              const open = expanded === group.name
              const covers = group.essentials.length ? group.essentials : group.pieces.slice(0, 1)
              return <button key={group.name} type="button" className="character staple-group" aria-expanded={open}
                aria-controls="staple-group-details" onClick={() => setExpanded(open ? null : group.name)}>
                <span className={'character-art' + (covers.length > 1 ? ' staple-pair' : '')}>
                  {covers.map(piece => <Cutout key={piece.id} src={pieceAsset(piece)} />)}
                </span>
                <span className="staple-group-name"><strong>{group.name}</strong><Icon name={open ? 'minus' : 'plus'} size={17} /></span>
              </button>
            })}
          </div>
          <section id="staple-group-details" className="staple-details" aria-label={openGroup?.name} hidden={!openGroup}>
            {openGroup && <>
              {openGroup.essentials.length > 0 && <div>
                <h3>Essentials</h3>
                <StapleItems items={openGroup.essentials} onOpenPiece={onOpenPiece} />
              </div>}
              {featured.length > 0 && <div>
                <h3>From this week</h3>
                <StapleItems items={featured} onOpenPiece={onOpenPiece} />
              </div>}
              {openGroup.alternatives.length > 0 && <div>
                <h3>Alternatives</h3>
                <StapleItems items={openGroup.alternatives} onOpenPiece={onOpenPiece} />
              </div>}
            </>}
          </section>
        </div>
      </div>
    </div>
  </section>
}
