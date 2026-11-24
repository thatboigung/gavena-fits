import React from 'react'
import { LoadingImage } from '../loading.jsx'
import { blackPhoto, blackShirts } from '../black-data.js'

const featured = blackShirts.filter(shirt => ['black', 'gray', 'white', 'red', 'blue'].includes(shirt.id))

export function BlackMoodPreview() {
  return <section className="mood-showcase black-mood-preview" aria-labelledby="black-mood-title">
    <div className="mood-showcase-head">
      <h3 id="black-mood-title">BlACK</h3>
      <p>Tone-on-tone lettering, with custom glow QR editions.</p>
    </div>
    <div className="collection-mood-grid">
      {featured.map(shirt => <a key={shirt.id} href={'#/black?edition=' + shirt.id}>
        <LoadingImage src={blackPhoto(shirt.id)} alt="" loading="lazy" />
        <span>{shirt.name}</span>
      </a>)}
    </div>
    <a className="btn" href="#/black" aria-label="More from BlACK">More</a>
  </section>
}

export function BlackLandingSection() {
  return <section id="black-collection" className="section black-landing" aria-labelledby="black-landing-title">
    <div className="wrap naia-split">
      <div>
        <h2 id="black-landing-title">BlACK</h2>
        <p className="lead">Oversized tees with raised lettering across the chest. Pick a plain-back colour or make a glow QR edition your own with a link. Explore the plain hoodies, baggy sweats and sneakers in Gavena Signature too.</p>
        <a className="btn btn-light" href="#/black">Explore BlACK</a>
      </div>
      <a className="naia-landing-photo" href="#/black?edition=black">
        <LoadingImage src={blackPhoto('black', 'long')} alt="Black wide-sleeve tee with raised BlACK lettering" loading="lazy" />
      </a>
    </div>
  </section>
}
