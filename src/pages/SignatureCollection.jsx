import React, { useId, useState } from 'react'
import { LoadingImage } from '../loading.jsx'
import { pieces, pieceAsset } from '../data.js'
import { signatureFootwearKeys, signatureFootwear, signatureTops, signatureBottoms } from '../signature-data.js'
import { AddButton, Modal } from '../ui.jsx'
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

function GarmentThumbnail({ group, variant }) {
  const filterId = useId()
  if (!group.previewPosition) return <LoadingImage src={variant.signatureImage} alt=""
    className="signature-variant-image signature-variant-cutout" />

  const channels = variant.tone.slice(1).match(/../g).map(channel => parseInt(channel, 16) / 255)

  return <>
    <svg className="signature-colour-filter" width="0" height="0" aria-hidden="true" focusable="false">
      <filter id={filterId} colorInterpolationFilters="sRGB">
        <feColorMatrix type="saturate" values="0" />
        <feComponentTransfer>
          {channels.map((channel, index) => {
            const Transfer = ['feFuncR', 'feFuncG', 'feFuncB'][index]
            const tones = [channel * .18, channel * .83, channel * .85 + .15, .68 + channel * .32, .85, 1]
            return <Transfer key={Transfer} type="table" tableValues={tones.join(' ')} />
          })}
        </feComponentTransfer>
      </filter>
    </svg>
    <LoadingImage src={variant.signatureImage} alt="" className="signature-variant-image"
      style={{ objectPosition: group.previewPosition, filter: variant.colour === 'black' ? undefined : 'url(#' + filterId + ')' }} />
  </>
}

function SignatureStyles({ title, headingId, styles }) {
  const [group, setGroup] = useState(null)
  const [selected, setSelected] = useState(null)
  const close = () => setGroup(null)

  return <section className="signature-sweat-group" aria-labelledby={headingId}>
    <h3 className="signature-group-title" id={headingId}>{title}</h3>
    <div className="signature-grid">
      {styles.map(option => <article className="signature-bottom" key={option.name}>
        {option.variants.map(variant => <span key={variant.id} id={variant.id} />)}
        <button className="signature-bottom-card" type="button" aria-haspopup="dialog" onClick={() => {
          setSelected(null)
          setGroup(option)
        }}>
          <LoadingImage src={option.image} alt="" loading="lazy" className={option.position ? 'signature-bottom-editorial' : undefined}
            style={{ objectPosition: option.position, aspectRatio: option.squarePreview ? '1' : undefined }} />
          <strong>{option.name}</strong>
          <span>{option.variants[0].description}</span>
        </button>
      </article>)}
    </div>
    <Modal open={Boolean(group)} label={group?.name} className="signature-bottom-modal" onClose={close}>
      {group && <>
        <h2>{group.name}</h2>
        <fieldset>
          <legend>Choose a colour</legend>
          <div className="signature-variant-grid">
            {group.variants.map(variant => <button key={variant.id} type="button" className="signature-variant"
              aria-pressed={selected?.id === variant.id} onClick={() => setSelected(variant)}>
              <GarmentThumbnail group={group} variant={variant} />
              {variant.lettering && <span>{variant.lettering}</span>}
              <small>{variant.colour}</small>
            </button>)}
          </div>
        </fieldset>
        {selected && <div className="signature-bottom-action" onClick={close}><AddButton piece={selected} label="Add to bag" /></div>}
      </>}
    </Modal>
  </section>
}

export default function SignatureCollection() {
  return <section className="signature-section" id="signature" aria-labelledby="signature-title">
    <div className="wrap">
      <div className="section-head">
        <h2 id="signature-title">Gavena Signature</h2>
        <p className="lead">Baggy-sleeve tops, relaxed bottoms and sneakers. Wear them together or build the fit around the shoes.</p>
      </div>
      <SignatureStyles title="Hoodies and sweaters" headingId="signature-tops-title" styles={signatureTops} />
      <SignatureStyles title="Bottom fits" headingId="bottom-fits-title" styles={signatureBottoms} />
      <h3 className="signature-group-title">Footwear</h3>
      <div className="signature-grid">{footwear.map(piece => <SignatureCard key={piece.id} piece={piece} />)}</div>
      <div className="signature-model">
        <div><h3>New Balance 540</h3><p>Send us a reference photo or the style code so we can confirm the pair you mean.</p></div>
        <a className="btn btn-ghost" href={plainLink('Hi Gavena Fits! I’d like help identifying the New Balance 540. I can share a reference photo or style code.')} target="_blank" rel="noreferrer">Confirm on WhatsApp</a>
      </div>
    </div>
  </section>
}
