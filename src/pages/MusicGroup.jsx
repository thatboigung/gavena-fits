import React, { useState } from 'react'
import { Footer, Header } from '../ui.jsx'
import { plainLink } from '../cart.js'
import { LoadingImage } from '../loading.jsx'
import studioImage from '../assets/black-editorial/gmg-studio.png'

import zimbabwePortraits from '../assets/black-editorial/gmg-zimbabwe.png'
import internationalPortraits from '../assets/black-editorial/gmg-international.png'
import trapPortraits from '../assets/black-editorial/gmg-trap.png'

const closingSlides = [zimbabwePortraits, internationalPortraits, trapPortraits]

const tracks = [
  ['5Foid7T3KbQ', 'City in Motion', 'Melodic trap'],
  ['qDGHTV0l6VY', 'Off the Grid', 'Bounce and bass'],
  ['xr65J6XplsQ', 'Concrete Stories', 'Boom bap'],
  ['EigrUZuBOQ8', 'Pages from Home', 'Soulful hip-hop'],
  ['IbFkyBtio4A', 'Last Light', 'Late-night R&B and trap']
]

const influences = [
  ['Zimbabwe', ['Holy Ten', 'Voltz JT', 'Probeatz', 'Young Gemini', 'Crooger']],
  ['International', ['J. Cole', 'Young Thug', 'Drake', 'Kendrick Lamar', 'Lil Baby']]
]

const enquire = text => plainLink('Hi Gavena Music Group! ' + text)
const jump = id => document.getElementById(id)?.scrollIntoView()

function Listen() {
  const [active, setActive] = useState(null)
  return <section id="gmg-listen" className="gmg-section wrap" aria-labelledby="gmg-listen-title">
    <h2 id="gmg-listen-title">The sound</h2>
    <p>Five instrumentals from YouTube producers that give you a feel for the GMG sound.</p>
    <div className="gmg-tracks">
      {tracks.map(([id, name, mood]) => <article key={id} className="gmg-track">
        <button type="button" aria-expanded={active === id} onClick={() => setActive(active === id ? null : id)}>
          <span className="gmg-play" aria-hidden="true">{active === id ? '−' : '▶'}</span>
          <span><strong>{name}</strong><small>{mood}</small></span>
        </button>
        {active === id && <div className="gmg-video">
          <iframe title={name + ' instrumental'} src={'https://www.youtube-nocookie.com/embed/' + id}
            allow="encrypted-media; picture-in-picture" allowFullScreen />
          <a href={'https://www.youtube.com/watch?v=' + id} target="_blank" rel="noreferrer">Open original on YouTube</a>
        </div>}
      </article>)}
    </div>
  </section>
}

function MusicClosing() {
  const [paused, setPaused] = useState(false)
  return <section className="gmg-close" aria-labelledby="gmg-close-title">
    <div className="gmg-close-slides" data-paused={paused} aria-hidden="true">
      {closingSlides.map(src => <LoadingImage key={src} src={src} alt="" loading="lazy" />)}
    </div>
    <div className="wrap gmg-close-content">
      <h2 id="gmg-close-title">Make it yours.</h2>
      <p>Bring your voice, your story or the beat you haven’t stopped thinking about.</p>
      <div className="editorial-actions">
        <a className="btn btn-light" href={enquire('I’d like to get in touch about a music project.')}>Talk to GMG</a>
        <button className="link gmg-slideshow-toggle" type="button" onClick={() => setPaused(!paused)}>
          {paused ? 'Resume slideshow' : 'Pause slideshow'}
        </button>
      </div>
    </div>
  </section>
}

export default function MusicGroup() {
  return <>
    <Header links={[[ '#/', 'Home'], ['#/shop', 'Shop']]} />
    <main className="black-page gmg-page">
      <section className="black-hero gmg-hero" aria-labelledby="gmg-title">
        <div className="wrap black-intro">
          <div>
            <p className="gmg-label">Gavena Music Group</p>
            <h1 id="gmg-title">BlACK</h1>
            <p>Music that feels like yours. From Zimbabwe, for wherever you are.</p>
            <div className="editorial-actions black-intro-links">
              <button type="button" className="btn btn-light" onClick={() => jump('gmg-listen')}>Hear the sound</button>
              <button type="button" className="link" onClick={() => jump('gmg-studio')}>Work with GMG</button>
            </div>
          </div>
          <LoadingImage src={studioImage} alt="A performer at a studio microphone under purple light" fetchPriority="high" />
        </div>
      </section>
      <section className="gmg-section gmg-manifesto wrap" aria-labelledby="gmg-mission">
        <h2 id="gmg-mission">Feel good. Feel yourself.</h2>
        <p>Gavena Fits goes beyond fashion. Through Gavena Music Group, we’re amplifying hip-hop culture in Zimbabwe and across Africa. We want to make music you can live with, music that helps you know yourself a little better and discover something new about who you are.</p>
      </section>
      <Listen />
      <div id="gmg-studio" className="gmg-section gmg-work wrap">
        <section aria-labelledby="gmg-studio-title">
          <h2 id="gmg-studio-title">Studio</h2>
          <p>Want to record with GMG or request a feature from BlACK? Tell us about the track, where you’re based and when you want to work.</p>
          <div className="editorial-actions">
            <a className="btn btn-light" href={enquire('I’d like to enquire about a recording session.')}>Request a session</a>
            <a className="link" href={enquire('I’d like to request a feature from BlACK.')}>Request a feature</a>
          </div>
        </section>
        <section aria-labelledby="gmg-collab-title">
          <h2 id="gmg-collab-title">Beats &amp; collabs</h2>
          <p>Looking for a beat or want to build a track together? Share a demo, your sound references or a few lines about the idea.</p>
          <div className="editorial-actions">
            <a className="btn btn-light" href={enquire('I’d like to enquire about beats from GMG.')}>Enquire about beats</a>
            <a className="link" href={enquire('I’d like to pitch a collaboration to GMG.')}>Pitch a collab</a>
          </div>
        </section>
      </div>
      <section className="gmg-section wrap" aria-labelledby="gmg-influence">
        <h2 id="gmg-influence">Influences</h2>
        <div className="gmg-influences">
          {influences.map(([region, artists]) => <div key={region}>
            <h3>{region}</h3>
            <ul>{artists.map(artist => <li key={artist}>{artist}</li>)}</ul>
          </div>)}
        </div>
      </section>
      <MusicClosing />
    </main>
    <Footer />
  </>
}
