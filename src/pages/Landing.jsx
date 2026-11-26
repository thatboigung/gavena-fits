import React, { useEffect, useState } from 'react'
import { Header, Footer, Cutout, Icon, WhatsAppIcon, LookModal, PieceModal } from '../ui.jsx'
import { plainLink } from '../cart.js'
import Runway from './Runway.jsx'
import FeaturedOutfit from './FeaturedOutfit.jsx'
import MoodShop from './MoodShop.jsx'
import WardrobeStaples from './WardrobeStaples.jsx'
import { NaiaLandingSection } from './NaiaPreview.jsx'
import { BlackLandingSection } from './BlackPreview.jsx'
import { StoryCard } from './JournalCard.jsx'
import { posts } from '../journal-data.js'
import closingMannequin from '../assets/editorial/noir-female.webp'

const scrollTo = id => e => {
  e.preventDefault()
  document.getElementById(id)?.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' })
}

function Story() {
  return <section id="story" className="section story">
    <div className="wrap story-grid">
      <h2>About</h2>
      <div className="story-copy">
        <p>Gavena Fits is a store and a style culture. We want everyone to have the tools to dress well, feel like themselves and show up as the best version of who they are, whatever their budget.</p>
        <p>Clothes can change how ready you feel for the day and shape the first impression someone forms of you. We think of style as a way to express your energy, from the comfort of a familiar outfit to the intention behind getting dressed for something important.</p>
        <details className="story-details">
          <summary>
            <span className="story-more">Read more</span>
            <span className="story-less">Read less</span>
            <Icon name="plus" size={16} />
          </summary>
          <div className="story-extra">
            <h3>Dress with intention</h3>
            <p>Think of getting dressed as a small ritual. Decide how you want to feel, then choose a texture, colour or familiar piece that puts you in that frame of mind. We explore how clothing, identity and first impressions meet in the <a href="#/journal">Gavena Journal</a>.</p>
            <h3>Build around the clothes you already wear</h3>
            <p>Think about a typical week. What do you wear to class, to work, on weekends or when you go out? A black or white T-shirt, jeans you like the fit of and shoes you can comfortably wear all day are a good place to start. Add the pieces that make sense for your plans, like a smarter shirt, a skirt you can style a few ways or a layer you can throw on when it gets cool.</p>
            <h3>Figure out what’s worth buying</h3>
            <p>Shopping gets tiring when every piece looks good on its own and you still have to figure out what goes with it. Use the outfit breakdown to compare each look with what’s already in your wardrobe. If you already own the trousers and shoes, you might only need the top. Seeing the whole outfit first saves you the effort of guessing how a new piece will fit into your week.</p>
            <h3>Try different looks for the same week</h3>
            <p>Flip through Outfits for the Week to see ideas for everyday plans and dressier occasions. Switch to an alternative week for a different mix, then open the wardrobe groups to compare similar pieces. You can borrow a colour combination, try a new silhouette or see how a different pair of shoes changes a fit you already wear.</p>
            <h3>Make shopping feel easier and more fun</h3>
            <p>Browse by mood when you’re looking for inspiration, or start with a specific occasion when you need something soon. Save what you like to your bag as you go, then look at your picks together. Keep the pieces you’re excited to wear and that go with what you already own. You can shop a full fit or use it as a guide for your next shopping trip.</p>
          </div>
        </details>
      </div>
    </div>
  </section>
}

const budgetPosts = ['the-100-dollar-start', 'rotating-monthly-purchases', 'shop-with-three-outfits']
  .map(slug => posts.find(post => post.slug === slug))

function BudgetWardrobe() {
  return <section className="section budget-wardrobe" aria-labelledby="budget-title">
    <div className="wrap budget-layout">
      <div>
        <h2 id="budget-title">Build a wardrobe on $100</h2>
        <p>Start with the clothes you already reach for. Use your first $100 to fill the gaps that keep you from putting outfits together, like a plain tee, bottoms that fit well or shoes you can wear with several looks.</p>
        <p>Gavena Fits helps you see how a piece works in a whole outfit before you spend. You deserve to look and feel like yourself, whatever your budget.</p>
        <a className="btn btn-light" href="#edit" onClick={scrollTo('edit')}>Find outfits by mood</a>
      </div>
      <ol className="budget-steps">
        <li><h3>Set aside $20–$40 a month</h3><p>Put it towards one piece you’ll wear often, or carry it over when the item you want costs more. Pick something that works with at least three outfits you can already put together.</p></li>
        <li><h3>Rotate what you buy</h3><p>Try a top one month, bottoms the next, then save towards shoes or a layer. Let your week decide what comes first. If your shoes already work for most outfits, spend where you have a real gap.</p></li>
        <li><h3>Plan a few outfits before you shop</h3><p>Use the weekly looks and Wardrobe Staples to pair your next purchase with what you own. A short list saves time and helps you skip impulse buys that end up sitting in the wardrobe.</p></li>
      </ol>
    </div>
    <section className="wrap budget-journal" aria-labelledby="budget-journal-title">
      <div className="budget-journal-heading">
        <h3 id="budget-journal-title">From the Gavena Journal</h3>
        <a className="btn btn-light" href="#/journal">More from the Journal</a>
      </div>
      <div className="journal-grid">
        {budgetPosts.map(post => <StoryCard key={post.slug} post={post} heading="h4" />)}
      </div>
    </section>
  </section>
}

function Standard() {
  const rules = [
    ['It works as a whole', 'Colours, shapes and pieces chosen to go together — not just to look nice alone.'],
    ['It fits real life', 'Styled for real people and real days in town, not just for photos.'],
    ['It has a place in your wardrobe', 'We pick pieces you can wear across several looks and order directly from Gavena Fits.'],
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
    ['Send your bag to Gavena Fits', 'Open WhatsApp from your bag. Your items, links and any sizes you entered are already in the draft.'],
    ['Confirm your order', 'Send the draft and we’ll confirm prices, sizes, availability and delivery with you in the chat.'],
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
    ['Do I need an account?', 'No account is needed. Add pieces to your bag and send your order enquiry directly to Gavena Fits on WhatsApp.'],
    ['Why can’t I pay on the site?', 'Gavena Fits confirms stock, sizes, payment and delivery directly with you on WhatsApp.'],
    ['What does “approved” mean?', 'Every look is styled and checked: it has to work as a whole outfit, fit real life, be wearable now, and use pieces you can enquire about with Gavena Fits.'],
    ['Where do the clothes come from?', 'You order directly from Gavena Fits. We coordinate sourcing and availability before you pay.'],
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
          <div className="hero-ctas"><a className="btn btn-lg btn-light" href="#/shop">Shop <Icon name="arrow" size={18} /></a></div>
        </div>
        <div className="finale-art"><Cutout className="mannequin mannequin-flat" src={closingMannequin} alt="Faceless mannequin in a black skirt and boots" /></div>
      </div>
    </div>
  </section>
}

function MusicLandingSection() {
  return <section className="gmg-landing">
    <div className="wrap">
      <h2>Gavena Music Group</h2>
      <p>Gavena Fits goes beyond fashion. Hear the sound of GMG and meet BlACK.</p>
      <a className="btn btn-light" href="#/music">Explore GMG</a>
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
    <main><FeaturedOutfit dialogOpen={!!(look || piece)} onBrowse={scrollTo('edit')} onOpenLook={setLook} onOpenPiece={setPiece} /><MoodShop onOpenLook={setLook} onOpenPiece={setPiece} /><NaiaLandingSection /><BlackLandingSection /><MusicLandingSection /><Story /><WardrobeStaples onOpenLook={setLook} onOpenPiece={setPiece} /><BudgetWardrobe /><Standard /><Order /><FAQ /><Finale /></main>
    <Footer />
    <LookModal look={look} onClose={() => setLook(null)} onOpenPiece={p => { setLook(null); setPiece(p) }} />
    <PieceModal piece={piece} onClose={() => setPiece(null)} onOpenLook={l => { setPiece(null); setLook(l) }} />
  </>
}
