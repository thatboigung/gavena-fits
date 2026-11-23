import React, { useEffect, useState } from 'react'
import { Header, Footer, Cutout, Icon, WhatsAppIcon, LookModal, PieceModal } from '../ui.jsx'
import { plainLink } from '../cart.js'
import Runway from './Runway.jsx'
import FeaturedOutfit from './FeaturedOutfit.jsx'
import MoodShop from './MoodShop.jsx'
import WardrobeStaples from './WardrobeStaples.jsx'
import closingMannequin from '../assets/editorial/noir-female.jpg'

const scrollTo = id => e => {
  e.preventDefault()
  document.getElementById(id)?.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' })
}

function Story() {
  return <section id="story" className="section story">
    <div className="wrap story-grid">
      <h2>About</h2>
      <div className="story-copy">
        <p>We style complete looks with pieces from trusted local dealers. Shop the whole fit or pick the pieces that make it yours.</p>
        <p>Start with a mood or a piece you already own. Use the lookbook to see how different cuts, colours and shoes work together, then adapt the fit to what you wear day to day.</p>
      </div>
    </div>
  </section>
}

function Standard() {
  const rules = [
    ['It works as a whole', 'Colours, shapes and pieces chosen to go together — not just to look nice alone.'],
    ['It fits real life', 'Styled for real people and real days in town, not just for photos.'],
    ['It comes from the best', 'Every piece is sourced through dealers we’ve checked for quality and honesty.'],
    ['It’s wearable now', 'Practical, available looks you can actually put on this week.']
  ]
  return <section className="section standard">
    <div className="wrap standard-grid">
      <div><h2>Nothing gets in <em>without a stamp.</em></h2><p className="lead">A look only joins Gavena Fits when it passes all four checks.</p></div>
      <ol className="checks">{rules.map(([t, d], i) => <li key={t}><span className="check-stamp">0{i + 1}</span><div><h3>{t}</h3><p>{d}</p></div></li>)}</ol>
    </div>
  </section>
}

function Order() {
  const steps = [
    ['Pick your pieces', 'Browse looks and add single pieces — or the whole outfit — to your bag.'],
    ['Send us your bag', 'Tap “Send my bag on WhatsApp”. Your list arrives in our DMs, ready to go.'],
    ['We confirm everything', 'We reply with prices, sizes and availability, straight from our dealers.'],
    ['Look good', 'Pick up or get it delivered. Then go out and enjoy the compliments.']
  ]
  return <section id="order" className="section order">
    <div className="wrap">
      <div className="section-head center"><h2>No accounts. No checkout. <em>Just a DM.</em></h2></div>
      <ol className="order-steps">{steps.map(([t, d], i) => <li key={t}><span className="order-n">{i + 1}</span><h3>{t}</h3><p>{d}</p></li>)}</ol>
      <div className="order-cta">
        <a className="btn btn-lg" href="#/shop">Start filling your bag <Icon name="arrow" size={18} /></a>
        <a className="btn btn-lg btn-wa" href={plainLink('Hi Gavena Fits! I’d like some help putting a look together.')} target="_blank" rel="noreferrer"><WhatsAppIcon /> Ask us anything</a>
      </div>
    </div>
  </section>
}

function FAQ() {
  const qs = [
    ['Do I need an account?', 'No. Add pieces to your bag and send it to us on WhatsApp. That’s it — your bag is simply saved on your phone or computer until you send it.'],
    ['Why can’t I pay on the site?', 'Every order is confirmed personally. We check stock, sizes and the best price with our dealers first, then agree payment and delivery with you on WhatsApp.'],
    ['What does “approved” mean?', 'Every look is styled and checked: it has to work as a whole outfit, fit real life, be wearable now, and use pieces we can source from trusted dealers.'],
    ['Where do the clothes come from?', 'From the best dealers in town — shops we’ve vetted for quality, fair prices and good service. We bring their best pieces into one place.'],
    ['Do you deliver?', 'Yes, around town, or you can collect. We’ll agree what works best when we confirm your bag.'],
    ['Can women shop these looks?', 'Yes. Switch to the female mannequin view to see another way to wear the outfit. We’ll help you confirm sizes on WhatsApp.']
  ]
  return <section id="faq" className="section faq-section">
    <div className="wrap faq-grid">
      <div><h2>Good <em>questions.</em></h2><p className="muted">Still curious? A real person answers on WhatsApp.</p></div>
      <div className="faq">{qs.map(([q, a], i) => <details key={q} open={i === 0}><summary>{q}<span className="faq-plus"><Icon name="plus" size={18} /></span></summary><p>{a}</p></details>)}</div>
    </div>
  </section>
}

function Finale() {
  return <section className="section finale-wrap">
    <div className="wrap">
      <div className="finale">

        <div className="finale-copy">
          <h2>Your next favourite outfit <em>is waiting to meet you.</em></h2>
          <div className="hero-ctas"><a className="btn btn-lg btn-light" href="#/shop">Shop the edit <Icon name="arrow" size={18} /></a></div>
        </div>
        <div className="finale-art"><Cutout className="mannequin mannequin-flat" src={closingMannequin} alt="Faceless mannequin in a black skirt and boots" /></div>
      </div>
    </div>
  </section>
}

export default function Landing() {
  const [look, setLook] = useState(null)
  const [piece, setPiece] = useState(null)
  useEffect(() => {
    if (!('IntersectionObserver' in window)) return
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target) } }), { threshold: .1 })
    document.querySelectorAll('.section .wrap > *').forEach(el => { el.classList.add('rise'); io.observe(el) })
    return () => io.disconnect()
  }, [])
  const links = [['#story', 'About', scrollTo('story')], ['#edit', 'Shop by mood', scrollTo('edit')], ['#staples', 'Wardrobe', scrollTo('staples')], ['#order', 'How to order', scrollTo('order')], ['#faq', 'FAQ', scrollTo('faq')], ['#/shop', 'Shop']]
  return <>

    <Runway onBrowse={scrollTo('edit')} />
    <Header links={links} />
    <main><FeaturedOutfit dialogOpen={!!(look || piece)} onBrowse={scrollTo('edit')} onOpenLook={setLook} onOpenPiece={setPiece} /><MoodShop onOpenLook={setLook} onOpenPiece={setPiece} /><Story /><WardrobeStaples onOpenLook={setLook} onOpenPiece={setPiece} /><Standard /><Order /><FAQ /><Finale /></main>
    <Footer />
    <LookModal look={look} onClose={() => setLook(null)} onOpenPiece={p => { setLook(null); setPiece(p) }} />
    <PieceModal piece={piece} onClose={() => setPiece(null)} onOpenLook={l => { setPiece(null); setLook(l) }} />
  </>
}
