import React, { useState } from 'react'
import { bagProductKey } from '../bag-product.mjs'
import { plainLink, productLink } from '../cart.js'
import { Footer, Header, Icon, WhatsAppIcon } from '../ui.jsx'
import MoodShop from './MoodShop.jsx'
import { posts } from '../journal-data.js'
import { JournalPhoto } from './JournalCard.jsx'
import { blackHero } from '../black-editorial.js'
import { getOriginalPhoto } from '../naia/lib/assets.ts'
import { LoadingImage } from '../loading.jsx'

const PARTNERS = '#/investors'
const STOCK = '#/investors/stock'

const strategy = [
  ['Vision', 'Make personal style easier to access. We want Gavena Fits to be the place people turn to when they want to dress with confidence, build a versatile wardrobe and discover design with a point of view.'],
  ['Problem', 'Shopping one piece at a time makes it hard to see how everything will work together. People spend time comparing options and can still end up with clothes they rarely wear.'],
  ['Solution', 'We show complete outfits by mood, wardrobe staples and a week of looks. Shoppers can see how each piece works in context, choose what fills a gap and confirm their order directly with Gavena Fits on WhatsApp.']
]

const collections = [
  { name: 'BlACK', href: '#/black', image: blackHero, alt: 'Two people wearing BlACK and Gavena Signature', copy: 'Oversized tees with tonal raised lettering, relaxed sweats and optional custom QR backs. BlACK brings a clear design identity to everyday streetwear.' },
  { name: 'Naia Crochet', href: '#/geraldin', image: getOriginalPhoto('granny sqare 2 piece/IMG_0244.PNG'), alt: 'Naia’s Granny Square two-piece styled by a brick staircase', copy: 'Geraldin Knife’s hand-looped crochet brings sets, tops and accessories to Gavena Fits, with room for custom work and collaborations.' }
]

const founders = [
  ['Tapuwa Mapfumo', 'Founder of Gavena Fits and BlACK', 'Tapuwa built Gavena Fits around a simple idea. A good wardrobe should give you more options and fewer decisions. With BlACK, he brings that thinking to oversized streetwear and gives a familiar everyday piece a little more personality.'],
  ['Geraldin Knife', 'Founder of Naia Crochet', 'Geraldin brings hand-looped crochet into the Gavena Fits wardrobe. Her sets, tops and accessories show what happens when slow craft meets clothes you can actually wear out, and give shoppers a chance to discover the maker behind the piece.']
]

const opportunities = [
  ['Investment and joint ventures', 'Help us expand the range, strengthen fulfilment and bring the Gavena Fits experience to more people. Tell us what you want to build, what you bring and where you see room for us to grow together.'],
  ['Creative and community partnerships', 'Work with us on editorial stories, styling events or community projects that make personal style feel more accessible. Share the audience, idea and kind of collaboration you have in mind.'],
  ['Stock and sourcing partners', 'If you make, source or supply apparel, footwear or accessories, show us what you carry. Gavena Fits handles customer orders directly while we discuss sourcing and available stock with you.']
]

export default function Investors({ stock }) {
  return <>
    <Header links={[[ '#/', 'Home'], ['#/shop', 'Shop']]} />
    {stock ? <StockProposal /> : <main className="investors-page">
      <section className="section partner-hero">
        <div className="wrap partner-hero-layout">
          <div>
            <h1>Build the future of Gavena Fits with us</h1>
            <p className="lead">We’re growing a fashion business and a culture that helps people show up as themselves. If you want to invest, build a joint venture or bring your expertise to Gavena Fits, let’s talk.</p>
            <div className="editorial-actions">
              <button type="button" className="btn btn-light" onClick={focusEnquiry}>Discuss an investment</button>
              <a className="link" href={STOCK}>Propose stock</a>
            </div>
          </div>
          <JournalPhoto post={posts[0]} eager />
        </div>
      </section>
      <section className="wrap section partner-strategy" aria-labelledby="partner-strategy-title">
        <h2 id="partner-strategy-title">What we’re building</h2>
        <div className="partner-strategy-grid">
          {strategy.map(([title, copy]) => <article key={title}><h3>{title}</h3><p>{copy}</p></article>)}
        </div>
      </section>
      <section className="section partner-collections" aria-labelledby="partner-collections-title">
        <div className="wrap">
          <h2 id="partner-collections-title">BlACK and Naia</h2>
          <div className="partner-collections-grid">
            {collections.map(({ name, href, image, alt, copy }) => <article key={name}>
              <LoadingImage src={image} alt={alt} loading="lazy" />
              <h3>{name}</h3>
              <p>{copy}</p>
              <a className="link" href={href}>Explore {name}</a>
            </article>)}
          </div>
        </div>
      </section>
      <section className="wrap section partner-founders" aria-labelledby="partner-founders-title">
        <h2 id="partner-founders-title">Meet the founders</h2>
        <div className="partner-collections-grid">
          {founders.map(([name, role, copy]) => <article key={name}>
            <h3>{name}</h3>
            <p className="partner-founder-role">{role}</p>
            <p>{copy}</p>
            {name === 'Tapuwa Mapfumo'
              ? <a className="link" href="https://www.instagram.com/thegovenor/" target="_blank" rel="noreferrer">Instagram · @thegovenor</a>
              : <a className="link" href="https://www.tiktok.com/@naia" target="_blank" rel="noreferrer">TikTok · @naia</a>}
          </article>)}
        </div>
        <div className="partner-impact">
          <h3>Fewer wardrobe spirals</h3>
          <p>Your wardrobe has one job. It should help you get dressed, not schedule a 7 a.m. meeting about which trousers go with that top. We show what works together so you can decide faster, buy with a purpose and get more wear out of the pieces you bring home. Making room for handmade design also gives people another way to shop and another reason to get curious about who made their clothes.</p>
        </div>
      </section>
      <section className="wrap section seller-benefits">
        <h2>Ways to work together</h2>
        <div>{opportunities.map(([title, copy]) => <article key={title}><h3>{title}</h3><p>{copy}</p></article>)}</div>
      </section>
      <section className="section partner-process">
        <div className="wrap">
          <h2>What happens next</h2>
          <ol>
            <li><strong>Introduce yourself.</strong> Share your idea, what you can contribute and where you’d like to work together.</li>
            <li><strong>Find common ground.</strong> We’ll discuss where your idea fits, what each side could contribute and what a first project could look like.</li>
            <li><strong>Agree on the details.</strong> If there’s a fit, we can work through the scope, timelines and terms together.</li>
          </ol>
          <div className="editorial-actions">
            <button type="button" className="btn" onClick={focusEnquiry}>Start a conversation</button>
            <a href={STOCK}>Send us your stock list</a>
          </div>
        </div>
      </section>
      <PartnerEnquiry />
    </main>}
    <Footer />
  </>
}

function focusEnquiry() {
  document.getElementById('partner-enquiry-title')?.focus()
}

function PartnerEnquiry() {
  const [error, setError] = useState('')

  function submit(event) {
    event.preventDefault()
    const fields = new FormData(event.currentTarget)
    const value = key => fields.get(key).trim()
    if (!value('name') || !value('message')) {
      setError('Enter your name and a short description of your proposal.')
      return
    }
    setError('')
    const organisation = value('organisation')
    const message = [
      'Hi Gavena Fits! I’d like to discuss working together.',
      '',
      'Name: ' + value('name'),
      ...(organisation ? ['Organisation: ' + organisation] : []),
      'Interested in: ' + value('interest'),
      'Proposal: ' + value('message')
    ]
    window.location.assign(plainLink(message.join('\n')))
  }

  return <section className="wrap section partner-contact" aria-labelledby="partner-enquiry-title">
    <div>
      <h2 id="partner-enquiry-title" tabIndex={-1}>Get in touch</h2>
      <p>Tell us what you’d like to build together. We’ll open a WhatsApp draft for you to review and send.</p>
    </div>
    <form className="seller-form partner-enquiry" onSubmit={submit}>
      <label>Your name<input name="name" autoComplete="name" maxLength={80} required /></label>
      <label>Organisation (optional)<input name="organisation" autoComplete="organization" maxLength={100} /></label>
      <label>What are you interested in?
        <select name="interest" defaultValue="" required>
          <option value="" disabled>Choose an interest</option>
          <option>Investment or joint venture</option>
          <option>BlACK collaboration</option>
          <option>Naia Crochet collaboration</option>
          <option>Creative or community partnership</option>
          <option>Stock or sourcing partnership</option>
          <option>Something else</option>
        </select>
      </label>
      <label>Tell us about your proposal<textarea name="message" rows={5} maxLength={800} required /></label>
      {error && <p role="alert">{error}</p>}
      <button className="btn" type="submit"><WhatsAppIcon /> Continue to WhatsApp</button>
    </form>
  </section>
}

function StockProposal() {
  const [contact, setContact] = useState({ name: '', business: '', phone: '', area: '', notes: '' })
  const [choosing, setChoosing] = useState(false)
  const [stock, setStock] = useState(new Map())
  const [draft, setDraft] = useState('')
  const [notice, setNotice] = useState('')
  const has = piece => stock.has(bagProductKey(piece))

  function select(pieces, toggle = false) {
    setDraft('')
    setStock(previous => {
      const next = new Map(previous)
      for (const piece of pieces) {
        const key = bagProductKey(piece)
        if (toggle && next.has(key)) next.delete(key)
        else if (!next.has(key)) next.set(key, piece)
      }
      return next
    })
  }

  function prepare() {
    const lines = [
      'Hi Gavena Fits! I’d like to supply stock or work with you on selling these pieces.',
      '',
      'Name: ' + contact.name.trim(),
      contact.business.trim() ? 'Business: ' + contact.business.trim() : null,
      'WhatsApp: ' + contact.phone.trim(),
      contact.area.trim() ? 'Based in: ' + contact.area.trim() : null,
      contact.notes.trim() ? 'What I can supply: ' + contact.notes.trim() : null,
      '',
      ...[...stock.values()].map((piece, index) => (index + 1) + '. ' + piece.name + ' · ' + piece.colors.join(', ') + '\n' + productLink(piece))
    ]
    setDraft(lines.filter(line => line !== null).join('\n').trim())
    setNotice('')
  }

  const field = event => setContact({ ...contact, [event.target.name]: event.target.value })
  const tooLong = draft && plainLink(draft).length > 7500
  return <main className="seller-page">
    <div className="wrap">
      <a className="back" href={PARTNERS}><Icon name="back" size={18} /> Investors & partners</a>
      <h1>Propose stock</h1>
      {!choosing ? <form className="seller-form" onSubmit={event => { event.preventDefault(); setDraft(''); setChoosing(true) }}>
        <p>Introduce yourself, then pick what you can supply. We’ll prepare a WhatsApp draft for you to review and send to Gavena Fits.</p>
        <label>Your name<input name="name" autoComplete="name" required maxLength={80} value={contact.name} onChange={field} /></label>
        <label>Business name (optional)<input name="business" autoComplete="organization" maxLength={80} value={contact.business} onChange={field} /></label>
        <label>Your WhatsApp number<input name="phone" type="tel" autoComplete="tel" placeholder="+263…" required pattern="[+]?[0-9][0-9 ]{7,23}" value={contact.phone} onChange={field} /></label>
        <label>Town or area (optional)<input name="area" autoComplete="address-level2" maxLength={80} value={contact.area} onChange={field} /></label>
        <label>Other stock or notes (optional)<textarea name="notes" rows="3" maxLength={1100} value={contact.notes} onChange={field} /></label>
        <button className="btn">Continue to stock</button>
      </form> : <p>Browse by mood and add an entire fit or individual pieces. You can also describe stock outside the catalogue in your notes.</p>}
    </div>
    {choosing && <>
      <div className="wrap shop-tools seller-stock-tools">
        <div className="editorial-actions">
          <span role="status">{stock.size} selected</span>
          <button className="btn btn-small" disabled={!stock.size && !contact.notes.trim()} onClick={prepare}>Review WhatsApp draft</button>
          <button className="link" onClick={() => { setDraft(''); setChoosing(false) }}>Edit contact details</button>
        </div>
        {draft && <div className="stock-draft">
          <label>Review your stock proposal<textarea readOnly value={draft} rows={5} /></label>
          <div className="editorial-actions">
            {tooLong && <button className="btn btn-small" onClick={async () => {
              try { await navigator.clipboard.writeText(draft); setNotice('Copied. Open WhatsApp and paste your stock proposal.') }
              catch { setNotice('Select and copy the draft above, then paste it into WhatsApp.') }
            }}>Copy full proposal</button>}
            <a className="btn btn-wa btn-small" href={plainLink(tooLong ? '' : draft)} target="_blank" rel="noreferrer"><WhatsAppIcon /> Open WhatsApp</a>
          </div>
          {tooLong && <p role="status">{notice || 'This proposal is long. Copy it, then open WhatsApp and paste it into the chat.'}</p>}
        </div>}
      </div>
      <MoodShop stock={{ has, toggle: piece => select([piece], true), add: select, target: 'proposal' }} />
    </>}
  </main>
}
