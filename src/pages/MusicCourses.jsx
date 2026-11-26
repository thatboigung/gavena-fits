import React, { useState } from 'react'
import { Footer, Header } from '../ui.jsx'
import { tracks } from './MusicGroup.jsx'
import { lessons, songs, writingPieces } from '../music-lessons.js'

function Courses() {
  return <section className="wrap gmg-section gmg-lessons" aria-labelledby="gmg-lessons-title">
    <h2 id="gmg-lessons-title">The lessons</h2>
    <p>Work through the lessons in order. Record one take per drill so you can hear what changes.</p>
    {lessons.map(({ title, question, explanation, steps, check }, index) => <article key={title}>
      <details open={index === 0 ? true : undefined}>
        <summary><span>Lesson {index + 1}</span><h3>{title}</h3></summary>
        <div className="gmg-lesson-body">
          <h4>{question}</h4>
          <p>{explanation}</p>
          <h4>Practice drill</h4>
          <ol>{steps.map(step => <li key={step}>{step}</li>)}</ol>
          <h4>Check your take</h4>
          <p>{check}</p>
          <a className="link" href="#/music/lyrics">Practice in the lyrics room</a>
        </div>
      </details>
    </article>)}
  </section>
}

function BeatPlayer() {
  const [genre, setGenre] = useState('')
  const [trackId, setTrackId] = useState(tracks[0][0])
  const [playingId, setPlayingId] = useState(null)
  const genres = [...new Set(tracks.map(([, , mood]) => mood))].sort()
  const matches = tracks.filter(([, , mood]) => !genre || mood === genre)
  const [id, name] = matches.find(([id]) => id === trackId) ?? matches[0]
  return <aside className="gmg-practice-controls" aria-label="Beat player">
    <h2>Beat player</h2>
    <label>Sound
      <select value={genre} onChange={event => setGenre(event.target.value)}>
        <option value="">All sounds · {tracks.length} beats</option>
        {genres.map(mood => <option key={mood}>{mood}</option>)}
      </select>
    </label>
    <label>Reference beat
      <select value={id} onChange={event => setTrackId(event.target.value)}>
        {matches.map(([id, name]) => <option key={id} value={id}>{name}</option>)}
      </select>
    </label>
    {playingId === id ? <iframe key={id} title={name + ' instrumental'}
      src={'https://www.youtube-nocookie.com/embed/' + id + '?autoplay=1'}
      allow="autoplay; encrypted-media; picture-in-picture" allowFullScreen /> :
      <button type="button" className="btn btn-light" onClick={() => setPlayingId(id)}>Play beat</button>}
    <a className="link" href={'https://www.youtube.com/watch?v=' + id} target="_blank" rel="noreferrer">Open original on YouTube</a>
  </aside>
}

function LyricsRoom({ writing }) {
  const [language, setLanguage] = useState('')
  const [search, setSearch] = useState('')
  const [selected, setSelected] = useState('')
  const pieces = writing ? writingPieces : songs
  const matches = pieces.filter(piece => (!language || piece.language === language) &&
    piece.title.toLowerCase().includes(search.trim().toLowerCase()))
  const piece = matches.find(piece => piece.title === selected) ?? matches[0]
  const lines = piece?.lines ?? piece?.sections.map(([, lines]) => lines).join('\n\n')

  return <section className="wrap gmg-section gmg-practice" aria-label={writing ? 'Notebook writing and beat practice' : 'Lyrics and beat practice'}>
    <BeatPlayer />
    <article className="gmg-lyrics">
      {writing && <ol className="gmg-notebook-steps">
        <li>Pick a story and copy it into your notebook by hand.</li>
        <li>Read it out loud. Mark the words you want to stress and where you want to breathe. Move the line breaks if it helps.</li>
        <li>Choose a beat, count yourself in and perform it your way. Try a second take with a different cadence or tune.</li>
      </ol>}
      <div className="gmg-library-controls">
        {!writing && <label>Language
          <select value={language} onChange={event => setLanguage(event.target.value)}>
            <option value="">English and Shona</option><option>English</option><option>Shona</option>
          </select>
        </label>}
        <label>{writing ? 'Find a situation' : 'Find a practice piece'}
          <input type="search" value={search} onChange={event => setSearch(event.target.value)} />
        </label>
        <label>{writing ? 'Story piece' : 'Practice lyrics'}
          <select value={piece?.title ?? ''} disabled={!matches.length} onChange={event => setSelected(event.target.value)}>
            {!matches.length && <option value="">No matches</option>}
            {matches.map(({ title, language }) => <option key={title} value={title}>{language ? title + ' · ' + language : title}</option>)}
          </select>
        </label>
        <p className="gmg-result-count" aria-live="polite">{matches.length} of {pieces.length} pieces</p>
      </div>
      {piece ? <section lang={piece.language === 'Shona' ? 'sn' : 'en'}>
        <h2>{piece.title}</h2>
        {writing && <p>{lines.trim().split(/\s+/).length} words</p>}
        <p className="gmg-freeform-lines">{lines}</p>
      </section> : <p>Try a different search.</p>}
    </article>
  </section>
}

export default function MusicCourses({ mode }) {
  const writing = mode === 'writing'
  const lyrics = mode === 'lyrics'
  const title = writing ? 'Writing room' : lyrics ? 'Lyrics practice' : 'Courses & practice'
  const intro = writing ? '100 free-form stories for your notebook. Find your own rhythm after you copy them.' :
    lyrics ? '50 full practice songs in English and modern Shona. Pick a beat and deliver them in your own flow.' :
    'Learn to stay on beat, make your words clear, freestyle and write a verse that hits.'
  return <>
    <Header links={[[ '#/', 'Home'], ['#/shop', 'Shop']]} />
    <main className="black-page gmg-page">
      <section className="gmg-landing" aria-labelledby="gmg-course-title">
        <div className="wrap">
          <a className="link" href="#/music">Back to GMG</a>
          <h1 id="gmg-course-title">{title}</h1>
          <p>{intro}</p>
          <nav className="editorial-actions" aria-label="GMG learning">
            {[['courses', 'Lessons'], ['lyrics', 'Lyrics practice'], ['writing', 'Writing']].map(([tab, label]) =>
              <a key={tab} className={mode === tab ? 'btn btn-light' : 'link'} aria-current={mode === tab ? 'page' : undefined}
                href={'#/music/' + tab}>{label}</a>)}
          </nav>
        </div>
      </section>
      {lyrics || writing ? <LyricsRoom writing={writing} /> : <Courses />}
    </main>
    <Footer />
  </>
}