import React, { useState } from 'react'
import { Footer, Header } from '../ui.jsx'
import { plainLink } from '../cart.js'
import { LoadingImage } from '../loading.jsx'
import studioImage from '../assets/black-editorial/gmg-studio.png'

import zimbabwePortraits from '../assets/black-editorial/gmg-zimbabwe.png'
import internationalPortraits from '../assets/black-editorial/gmg-international.png'
import trapPortraits from '../assets/black-editorial/gmg-trap.png'

const closingSlides = [zimbabwePortraits, internationalPortraits, trapPortraits]

export const tracks = [
  ['5Foid7T3KbQ', 'City in Motion', 'Melodic trap'],
  ['qDGHTV0l6VY', 'Off the Grid', 'Bounce and bass'],
  ['xr65J6XplsQ', 'Concrete Stories', 'Boom bap'],
  ['EigrUZuBOQ8', 'Pages from Home', 'Soulful hip-hop'],
  ['IbFkyBtio4A', 'Last Light', 'Late-night R&B and trap'],
  ["lX076p_PcOA","Eastbound","Melodic trap"],
  ["tUouGmuIPfc","Open Lanes","Melodic trap"],
  ["jUB8woRY6Ug","Backstep","Trap"],
  ["9dcQkDRJI1I","Corner Lights","Trap"],
  ["vhjU3FS2rcw","Brick Dust","Boom bap"],
  ["0FVknzC7QvM","Underlined","Soulful hip-hop"],
  ["rhILAGy8huU","Warm Tape","Soulful hip-hop"],
  ["y02E5wQVVcE","Low Ceiling","R&B trap"],
  ["YjnRUAEt0_c","Sunday Smoke","R&B trap"],
  ["UlfBS7F47Xw","Home Frequency","Zimbabwean hip-hop"],
  ["o78zpbGpnfQ","Street Current","Afro trap"],
  ["alByNYR0GcM","Palm Lines","Afro trap"],
  ["A_liro3Y_zc","Margin Notes","Storytelling hip-hop"],
  ["KduCoJxFi5I","Voice Memo","Storytelling hip-hop"],
  ["AQqnTesRFkk","Blacktop","Dark trap"],
  ["0oCkgt6NFbI","Night Shift","Dark trap"],
  ["kIT_eOobZpc","Easy Pace","Laid-back hip-hop"],
  ["WAFB516OD2M","Windows Down","Laid-back hip-hop"],
  ["7szRY0fWNZI","Six Strings","Guitar trap"],
  ["p0K-uOP8G5o","Long Way Round","Guitar trap"],
  ["oY2CtnSRhyM","Ivory Steps","Piano trap"],
  ["lxzpFUmNAgw","Keys After Five","Piano trap"],
  ["nYEIohmVy_g","Soft Static","Lo-fi boom bap"],
  ["-VX2Y36PKAo","Dust on Wax","Lo-fi boom bap"],
  ["BxGuaC8Oq4k","Pressure Drop","Hard trap"],
  ["p1Rtqt0jdQg","Pacific Bend","West Coast hip-hop"],
  ["lEYASizW-Mk","Westward","West Coast hip-hop"],
  ["dY2U_0sr0Gc","Blue Concrete","UK drill"],
  ["tqCxjjq0Yq8","Steel Steps","UK drill"],
  ["LoOVbSc4fL8","Crosswind","Afro drill"],
  ["HFvlCKZ95oY","Night Crossing","Afro drill"],
  ["mlbpY3M3eYA","Coastal Drum","Afro trap"],
  ["TYMUwlA5eNQ","Sundown Bounce","Afro trap"],
  ["ZvOgxeLgPgw","Hotel Lights","R&B trap"],
  ["Ynix5PUJiQU","Small Hours","R&B trap"],
  ["xbqGwPRwJFc","Break in the Clouds","Boom bap"],
  ["PyV0ZT0StG0","Golden Crate","Boom bap"],
  ["mpxL8DOwaBM","Bare Keys","Piano hip-hop"],
  ["91lmb_3Cfso","Rain on Glass","Piano hip-hop"],
  ["BfOhCx1pt4c","String Theory","Guitar trap"],
  ["2Ugw5AmaFJA","Porch Session","Guitar trap"],
  ["NufJXljtUmQ","Blue Note Alley","Jazz rap"],
  ["eiGUpEiGOGM","Smoke on Vinyl","Jazz rap"],
  ["Fkg2BWty5-I","Slow Corners","Slow hip-hop"],
  ["ktVWCD4Uzms","Empty Avenue","Slow hip-hop"]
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
    <p>Five instrumentals from YouTube producers that give you a feel for the GMG sound. <a className="link" href="#/music/lyrics">Browse all 50 beats</a></p>
    <div className="gmg-tracks">
      {tracks.slice(0, 5).map(([id, name, mood]) => <article key={id} className="gmg-track">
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
              <button type="button" className="link" onClick={() => jump('gmg-studio')}>Work with GMG</button><a className="link" href="#/music/courses">Courses &amp; practice</a>
            </div>
          </div>
          <LoadingImage src={studioImage} alt="A performer at a studio microphone under purple light" fetchPriority="high" />
        </div>
      </section>
      <section className="gmg-section gmg-manifesto wrap" aria-labelledby="gmg-mission">
        <h2 id="gmg-mission">Feel good. Feel yourself.</h2>
        <p>Gavena Fits goes beyond fashion. Through Gavena Music Group, we’re amplifying hip-hop culture in Zimbabwe and across Africa. We want to make music you can live with, music that helps you know yourself a little better and discover something new about who you are.</p>
      </section>
      <section className="gmg-section wrap" aria-labelledby="gmg-learn-title">
        <h2 id="gmg-learn-title">Learn the craft</h2>
        <p>Find your pocket, sharpen your delivery and write a verse you can perform. Practice in English or Shona over the GMG reference beats.</p>
        <div className="editorial-actions">
          <a className="btn btn-light" href="#/music/courses">Explore the lessons</a>
          <a className="link" href="#/music/lyrics">Open lyrics practice</a><a className="link" href="#/music/writing">Open the writing room</a>
        </div>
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
