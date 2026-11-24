import React from 'react'
import { LoadingImage } from '../loading.jsx'
import { naiaPieces } from '../naia/collection.js'
import { getAssetUrl } from '../naia/lib/assets.ts'

const featured = naiaPieces.filter((piece, index, list) =>
  list.findIndex(candidate => candidate.category === piece.category) === index
).slice(0, 5)

export function NaiaMoodPreview() {
  return <section className="mood-showcase naia-mood-preview" aria-labelledby="naia-mood-title">
    <div className="mood-showcase-head">
      <h3 id="naia-mood-title">Naia Crochet</h3>
      <p>Hand-looped pieces by Geraldin Knife.</p>
    </div>
    <div className="naia-mood-grid collection-mood-grid">
      {featured.map(piece => <a key={piece.id} href={'#/geraldin?piece=' + piece.id}>
        <LoadingImage src={getAssetUrl(piece.images[0])} alt="" loading="lazy" />
        <span>{piece.name}</span>
      </a>)}
    </div>
    <a className="btn" href="#/geraldin" aria-label="More from Naia Crochet">More</a>
  </section>
}

export function NaiaLandingSection() {
  const photo = naiaPieces[0]
  return <section id="naia" className="section naia-landing" aria-labelledby="naia-landing-title">
    <div className="wrap naia-split">
      <div>
        <h2 id="naia-landing-title">Naia Crochet</h2>
        <p className="naia-byline">By Geraldin Knife</p>
        <p className="lead">Colourful twinsets, textured shrugs, bralettes and bags, all hand-looped. Explore Geraldin’s collection, see how the pieces are made, or bring your own crochet idea.</p>
        <a className="btn" href="#/geraldin">Explore Naia Crochet</a>
      </div>
      <a className="naia-landing-photo" href={'#/geraldin?piece=' + photo.id}>
        <LoadingImage src={getAssetUrl(photo.images[0])} alt={photo.name} loading="lazy" />
      </a>
    </div>
  </section>
}
