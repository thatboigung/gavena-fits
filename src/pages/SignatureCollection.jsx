import React from 'react'
import { LoadingImage } from '../loading.jsx'
import { pieces, pieceAsset } from '../data.js'
import { signatureFootwearKeys, signatureFootwear, signatureSweats } from '../signature-data.js'
import { AddButton } from '../ui.jsx'
import { plainLink } from '../cart.js'

const sneakers = signatureFootwearKeys.map(key => pieces.find(piece => piece.footwearKey === key))
const footwear = [...sneakers, ...signatureFootwear]

function SignatureCard({ piece }) {
  return <article className="signature-card" id={piece.id}>
    <LoadingImage src={pieceAsset(piece)} alt={piece.colour ? piece.colour + ' ' + piece.name : piece.name} loading="lazy" />
    <div>
      <h3 className={piece.colour ? 'signature-colour-name' : undefined}>{piece.colour ?? piece.name}</h3>
      <AddButton piece={piece} compact />
      {!piece.colour && piece.signatureImage && <p>{piece.description}</p>}
    </div>
  </article>
}

export default function SignatureCollection() {
  return <section className="signature-section" id="signature" aria-labelledby="signature-title">
    <div className="wrap">
      <div className="section-head">
        <h2 id="signature-title">Gavena Signature</h2>
        <p className="lead">A plain hoodie, baggy sweats and a pair of sneakers. Wear them together or build the fit around the shoes.</p>
      </div>
      {signatureSweats.map(group => <section key={group.name} className="signature-sweat-group" aria-label={group.name}>
        <h3 className="signature-group-title">{group.name}</h3>
        <p>{group.variants[0].description}</p>
        <div className="signature-grid signature-sweats">{group.variants.map(piece => <SignatureCard key={piece.id} piece={piece} />)}</div>
      </section>)}
      <h3 className="signature-group-title">Footwear</h3>
      <div className="signature-grid">{footwear.map(piece => <SignatureCard key={piece.id} piece={piece} />)}</div>
      <div className="signature-model">
        <div><h3>New Balance 540</h3><p>Send us a reference photo or the style code so we can confirm the pair you mean.</p></div>
        <a className="btn btn-ghost" href={plainLink('Hi Gavena Fits! I’d like help identifying the New Balance 540. I can share a reference photo or style code.')} target="_blank" rel="noreferrer">Confirm on WhatsApp</a>
      </div>
    </div>
  </section>
}
