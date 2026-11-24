import React, { useEffect, useState } from 'react'
import QRCode from 'qrcode'
import { Footer, Header, WhatsAppIcon } from '../ui.jsx'
import { plainLink } from '../cart.js'
import SignatureCollection from './SignatureCollection.jsx'
import { blackPhoto, blackShirts as shirts } from '../black-data.js'
import { blackEditorial, blackHero } from '../black-editorial.js'
import EditorialGallery from './EditorialGallery.jsx'
import { LoadingImage } from '../loading.jsx'

const sleeves = { short: 'Short sleeves', long: 'Long wide sleeves' }
const outfitIdeas = [
  ['The all-black fit', 'Black hoodie, black baggy sweats, black Air Force 1s.', 'Let the silhouette do the work. An oversized hoodie and open-hem sweats keep the outfit relaxed. Check that the hem clears the heel when you walk.', 'signature-hoodie'],
  ['Grey with a clean finish', 'Grey sweats, a white WHYT tee and white Air Force 1s.', 'Start with the lighter pieces, then add a charcoal layer when it cools down. The palette stays simple and the different fabric weights do the styling.', 'signature-sweatpants'],
  ['One strong colour', 'Forest-green hoodie, black sweats and silver New Balance 1000s.', 'Let the hoodie carry the colour. The dark bottoms and silver runners give it room while keeping the outfit easy to repeat.', 'signature-hoodie-green']
]
const blackQuestions = [
  ['What can I link to?', 'Use a public web address for something you want others to open, like a portfolio, song, website or social profile. Preview the code and scan it on another phone to check the destination before ordering.'],
  ['Which editions have the QR?', 'BlACK, GRAY and WHYT are available with a custom QR on the back. The other six tee colours, the plain hoodies and the sweatpants have no QR.'],
  ['What happens if my link changes?', 'The QR stores the address you provide. If you want to change where people land later, use a page you control and update what that page shows, or set up a redirect at that address.'],
  ['How do I order?', 'Choose an edition and sleeve cut, add your link if you are ordering a QR tee, then open the WhatsApp draft. For Signature pieces, use the Gavena Fits bag. We confirm sizing, availability and the total in the chat.']
]

function destinationFor(input) {
  try {
    const url = new URL(input.trim())
    if (['http:', 'https:'].includes(url.protocol) && !url.username && !url.password) return url.href
  } catch {}
  return ''
}

export default function BlackCollection({ pieceId, edition }) {
  const [shirt, setShirt] = useState(() => shirts.find(option => option.id === edition) ?? shirts[0])
  const [sleeve, setSleeve] = useState('short')
  const [back, setBack] = useState(false)
  const [glow, setGlow] = useState(false)
  const [input, setInput] = useState('')
  const [size, setSize] = useState('')
  const [preview, setPreview] = useState(null)
  const destination = destinationFor(input)
  const showBack = shirt.qr && back
  const sample = new URL('#/black', window.location.href).href
  const qrText = shirt.qr ? destination || sample : ''
  const qrImage = preview?.text === qrText && preview.image
  const qrError = preview?.text === qrText && preview.error
  const photo = blackPhoto(shirt.id, sleeve, showBack)
  const jump = id => document.getElementById(id)?.scrollIntoView()

  useEffect(() => {
    const target = pieceId?.startsWith('signature-') ? pieceId : edition ? 'black-garment-builder' : null
    if (!target) return
    const frame = requestAnimationFrame(() => document.getElementById(target)?.scrollIntoView())
    return () => cancelAnimationFrame(frame)
  }, [edition, pieceId])

  useEffect(() => {
    if (!qrText) return
    let active = true
    QRCode.toDataURL(qrText, {
      width: 360,
      margin: 4,
      errorCorrectionLevel: 'M',
      color: { dark: '#252525', light: '#a8a8a5' }
    })
      .then(image => { if (active) setPreview({ text: qrText, image }) })
      .catch(() => { if (active) setPreview({ text: qrText, error: true }) })
    return () => { active = false }
  }, [qrText])

  const order = plainLink([
    'Hi Gavena Fits! I’d like to enquire about the BlACK collection.',
    'Edition: ' + shirt.name + ' (' + shirt.id + ')',
    'Cut: ' + sleeves[sleeve],
    size.trim() && 'Size: ' + size.trim(),
    shirt.qr ? 'Glow QR destination: ' + destination : 'Plain back, no QR code.',
    'Please confirm availability, price and sizing.'
  ].filter(Boolean).join('\n'))

  return <>
    <Header links={[[ '#/', 'Home'], ['#/shop', 'Shop']]} />
    <main className="black-page">
      <section className="black-hero" aria-labelledby="black-title">
        <div className="wrap black-intro">
          <div>
            <h1 id="black-title">BlACK</h1>
            <p>Raised lettering on the front. A link to your world on the back.</p>
            <div className="editorial-actions black-intro-links">
              <button type="button" className="btn btn-light" onClick={() => jump('black-garment-builder')}>Design your tee</button>
              <button type="button" className="link" onClick={() => jump('signature')}>Explore Gavena Signature</button>
            </div>
          </div>
          <LoadingImage src={blackHero} alt="Two people in BlACK and Gavena Signature outfits walking side by side" fetchPriority="high" />
        </div>
      </section>
      <section className="wrap black-configure" id="black-garment-builder" aria-labelledby="black-builder-title">
        <header className="black-builder-heading">
          <h2 id="black-builder-title">Make it yours</h2>
          <p>Pick an edition and sleeve cut, then preview the front or add your link to a QR back.</p>
        </header>
        <div className="black-builder">
        <div>
          <div className={'black-preview' + (showBack && glow ? ' glow' : '')}>
            <LoadingImage className="black-garment" src={photo} alt={shirt.name + ' tee, ' + sleeves[sleeve].toLowerCase() + ', ' + (showBack ? 'back' : 'front') + ' view'} loading="lazy" />
            {showBack && qrImage && <div className="black-qr"><img src={qrImage} alt={destination ? 'Scannable QR code for your custom link' : 'Scannable sample QR code'} /></div>}
          </div>
          {shirt.qr && <div className="black-preview-controls">
            <div className="switch" role="group" aria-label="Shirt view">
              <button className={!back ? 'on' : ''} aria-pressed={!back} onClick={() => setBack(false)}>Front</button>
              <button className={back ? 'on' : ''} aria-pressed={back} onClick={() => setBack(true)}>QR back</button>
            </div>
            {showBack && <button className="chip" aria-pressed={glow} onClick={() => setGlow(!glow)}>{glow ? 'Lights on' : 'Preview glow'}</button>}
          </div>}
          <p className="black-caption">{showBack ? destination ? 'Your link is encoded in the QR. The glow effect is simulated.' : 'Sample QR shown. Add your link to generate yours.' : 'Garment design mockup.'}</p>
        </div>
        <div className="black-config">
          <h3>{shirt.name}</h3>
          <p>{shirt.qr ? 'Glow QR edition' : 'Raised front lettering · Plain back'}</p>
          {[['Glow QR editions', true], ['Plain-back colour editions', false]].map(([label, qr]) => <fieldset key={label}>
            <legend>{label}</legend>
            <div className="black-options black-edition-options">
              {shirts.filter(option => Boolean(option.qr) === qr).map(option => <button key={option.id} className="black-option"
                aria-label={option.name + ' · ' + option.id} aria-pressed={shirt.id === option.id}
                onClick={() => { setShirt(option); setBack(false); setGlow(false) }}>
                <span style={{ backgroundColor: option.tone }} />{option.name}
              </button>)}
            </div>
          </fieldset>)}
          <fieldset>
            <legend>Sleeve cut</legend>
            <div className="black-options">
              {Object.entries(sleeves).map(([key, label]) => <button key={key} className="black-option" aria-pressed={sleeve === key}
                onClick={() => setSleeve(key)}>{label}</button>)}
            </div>
          </fieldset>
          {shirt.qr && <label className="black-field">Your QR link
            <input type="url" value={input} maxLength={1000} placeholder="https://…" onChange={event => { setInput(event.target.value); setBack(true) }} />
            <small>{qrError ? 'Try a shorter link to create the QR.' : input.trim() && !destination ? 'Enter a complete link beginning with https:// or http://.' : 'Use a website, TikTok, Instagram or another web link.'}</small>
          </label>}
          <label className="black-field">Size (optional)<input value={size} maxLength={35} placeholder="Your usual size" onChange={event => setSize(event.target.value)} /></label>
          {shirt.qr && (!destination || !qrImage) ? <button className="btn btn-wa" disabled><WhatsAppIcon /> Enquire on WhatsApp</button>
            : <a className="btn btn-wa" href={order} target="_blank" rel="noreferrer"><WhatsAppIcon /> Enquire on WhatsApp</a>}
        </div>
        </div>
      </section>
      <section className="wrap black-details" aria-label="About the collection">
        <article><h2>Built into the fabric</h2><p>Oversized lettering stretches across the front and takes up about half its height. A shallow emboss and a slight curve give the lettering shape in the same colour as the cotton.</p></article>
        <article><h2>Make the back yours</h2><p>BlACK, GRAY and WHYT are designed with a glow-in-the-dark QR on the back. Set it to the link you want people to visit when they scan.</p></article>
        <article><h2>Colour up front</h2><p>RED, BOMB, SHARK, MELLO, PINK and KING have raised lettering and a plain back. All editions come in short sleeves and a long, wide cut.</p></article>
      </section>
      <section className="black-story" aria-labelledby="black-story-title">
        <div className="wrap naia-split">
          <div>
            <h2 id="black-story-title">The art of simplicity</h2>
            <p className="lead">BlACK started with a question. How much can a plain tee say?</p>
          </div>
          <div className="black-story-copy">
            <p>Start with a familiar shape and get the details right. A wide sleeve changes how a tee hangs. A letter pressed into the same cotton catches the light as you move. We draw inspiration from the way a few deliberate choices can make a piece recognisable.</p>
            <h3>A culture of wearing it your way</h3>
            <p>BlACK is for people who get attached to the pieces they wear often. An oversized tee, baggy sweats and the sneakers you keep reaching for can become a personal uniform. Change the colour or the shoes, or wear the same combination again because it feels right. Gavena Signature grew out of that habit.</p>
            <h3>An identity you choose to share</h3>
            <p>The QR editions carry a small piece of your world. It could be the track you just put out, the things you make, your team’s page or the account where friends can find you. The front keeps the design simple. Turn around and there’s a way to share something more personal.</p>
          </div>
        </div>
      </section>
      <div className="black-brand-band">
        <div className="black-brand-ribbon">
          <div className="black-brand-track">
            {[false, true].map(duplicate => <ul key={String(duplicate)} aria-label="Footwear brands" aria-hidden={duplicate || undefined}>
              {['Nike', 'Dior', 'Adidas', 'Vans', 'Converse', 'Timberland'].map(brand => <li key={brand}>{brand}</li>)}
            </ul>)}
          </div>
        </div>
      </div>
      <SignatureCollection />
      <section className="wrap black-outfits" aria-labelledby="black-outfits-title">
        <h2 id="black-outfits-title">Three ways to wear it</h2>
        <div className="black-outfit-grid">
          {outfitIdeas.map(([title, combination, tip, id]) => <article key={id}>
            <h3>{title}</h3><p className="black-combination">{combination}</p><p>{tip}</p>
            <button type="button" className="link" onClick={() => document.getElementById(id)?.scrollIntoView()}>View the piece</button>
          </article>)}
        </div>
        <div className="black-styling">
          <EditorialGallery photos={blackEditorial} showCaptions={false} />
        </div>
      </section>
      <section className="wrap black-questions" aria-labelledby="black-questions-title">
        <h2 id="black-questions-title">From link to shirt</h2>
        <div className="black-question-list">
          {blackQuestions.map(([question, answer]) => <details key={question}><summary>{question}</summary><p>{answer}</p></details>)}
        </div>
      </section>
    </main>
    <Footer />
  </>
}
