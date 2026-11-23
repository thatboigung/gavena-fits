import React, { useEffect, useState } from 'react'
import { bagProductKey } from '../bag-product.mjs'
import { pieces } from '../data.js'
import { sellerRequest } from '../seller-client.js'
import { Footer, Header, Icon, OutfitImage } from '../ui.jsx'
import MoodShop from './MoodShop.jsx'

const HOME = '#/sellers'
const ACCOUNT = '#/sellers/register'
const steps = [
  ['Show what you stock', 'Choose the pieces you actually carry from the Gavena Fits catalogue. Keep your profile current so customers can find you when they need those items.'],
  ['See what customers want together', 'The lookbook shows how items are styled for everyday plans and special occasions. Each enquiry lists what the customer selected, including product links, quantities and any sizes they added. Use those requests to see which pieces customers shop for together.'],
  ['Get enquiries in your WhatsApp inbox', 'When your profile covers every item in a customer’s bag, your shop can appear at checkout. If they pick you, WhatsApp opens with their draft enquiry addressed to your number. You confirm stock, prices and delivery directly.']
]

export default function Sellers({ account, mode }) {
  return <>
    <Header links={[[ '#/', 'Home'], ['#/shop', 'Shop']]} />
    {account ? <SellerAccount initialLogin={mode === 'login'} /> : <main className="wrap seller-page">
      <section className="seller-hero">
        <div>
          <h1>Get your stock in front of shoppers</h1>
          <p className="lead">Join Gavena Fits to reach people already planning what to wear. Show them which pieces you carry and get enquiries directly on your WhatsApp.</p>
          <div className="editorial-actions"><a className="btn" href={ACCOUNT}>Register as a seller</a><a className="link" href={ACCOUNT + '?mode=login'}>Seller login</a></div>
        </div>
        <div className="seller-art" aria-hidden="true"><OutfitImage look={pieces[0].look} eager /></div>
      </section>
      <section className="seller-benefits">
        <h2>How it works</h2>
        <div>{steps.map(([heading, copy]) => <article key={heading}><h3>{heading}</h3><p>{copy}</p></article>)}</div>
      </section>
    </main>}
    <Footer />
  </>
}

function SellerAccount({ initialLogin }) {
  const [stage, setStage] = useState(initialLogin ? 'login' : 'register')
  const [profile, setProfile] = useState(null)
  const [contact, setContact] = useState({ name: '', phone: '', password: '', consent: false })
  const [stock, setStock] = useState(new Map())
  const [pending, setPending] = useState(true)
  const [error, setError] = useState('')
  const [notice, setNotice] = useState('')

  function openProfile(result) {
    setProfile(result)
    const byId = new Map(pieces.map(piece => [piece.id, piece]))
    setStock(new Map(result.items.flatMap(id => byId.has(id) ? [[bagProductKey(byId.get(id)), id]] : [])))
    setContact({ name: '', phone: '', password: '', consent: false })
    setStage('stock')
  }

  useEffect(() => {
    const controller = new AbortController()
    sellerRequest('profile', undefined, controller.signal)
      .then(result => { if (result) openProfile(result) })
      .catch(error => { if (!controller.signal.aborted) setError(error.message) })
      .finally(() => { if (!controller.signal.aborted) setPending(false) })
    return () => controller.abort()
  }, [])

  async function submit(action, data) {
    setPending(true)
    setError('')
    setNotice('')
    try {
      const result = await sellerRequest(action, data)
      if (action === 'logout') {
        setProfile(null)
        setStock(new Map())
        setStage('login')
      } else {
        openProfile(result)
        if (action === 'register') setNotice('Your seller profile is registered.')
        if (action === 'stock') setNotice('Your stock has been updated.')
      }
    } catch (error) { setError(error.message) }
    finally { setPending(false) }
  }

  const login = stage === 'login'
  const hasStock = piece => stock.has(bagProductKey(piece))

  function addFullFit(fitPieces) {
    setStock(previous => {
      const next = new Map(previous)
      for (const piece of fitPieces) {
        const key = bagProductKey(piece)
        if (!next.has(key)) next.set(key, piece.id)
      }
      return next
    })
  }
  function toggleStock(piece) {
    const key = bagProductKey(piece)
    setStock(previous => {
      const next = new Map(previous)
      if (next.has(key)) next.delete(key)
      else next.set(key, piece.id)
      return next
    })
  }

  const field = event => setContact({ ...contact, [event.target.name]: event.target.value })

  return <main className="seller-page">
    <div className="wrap">
      <a className="back" href={HOME}><Icon name="back" size={18} /> For Sellers</a>
      <h1>{profile ? profile.name : stage === 'stock' ? 'Choose what you stock' : login ? 'Seller login' : 'Register as a seller'}</h1>
      {error && <p className="seller-error" role="alert">{error}</p>}
      {notice && <p role="status">{notice}</p>}
      {stage !== 'stock' ? <>
        <form className="seller-form" onSubmit={event => {
          event.preventDefault()
          if (login) submit('login', { phone: contact.phone, password: contact.password })
          else { setStage('stock'); setError('') }
        }}>
          {!login && <label>Shop name<input name="name" autoComplete="organization" required minLength={2} maxLength={80} value={contact.name} onChange={field} /></label>}
          <label>WhatsApp number<input name="phone" type="tel" autoComplete="tel" placeholder="+263…" required maxLength={24} value={contact.phone} onChange={field} />Use your country code.</label>
          <label>Password<input name="password" type="password" autoComplete={login ? 'current-password' : 'new-password'} required minLength={12} maxLength={128} value={contact.password} onChange={field} /></label>
          {!login && <label className="seller-consent"><input type="checkbox" required checked={contact.consent} onChange={event => setContact({ ...contact, consent: event.target.checked })} /> I own or manage this WhatsApp number and agree to share it with shoppers whose bags match my stock.</label>}
          <button className="btn" disabled={pending}>{login ? 'Log in' : 'Continue to stock'}</button>
          <button type="button" className="link" disabled={pending} onClick={() => { setError(''); setStage(login ? 'register' : 'login') }}>{login ? 'Create a seller account' : 'Already registered? Log in'}</button>
        </form>
      </> : <p>Choose the items you can supply. Buyers will see your shop when you carry every piece in their bag.</p>}
    </div>
    {stage === 'stock' && <>
        <div className="wrap shop-tools seller-stock-tools">
          <div className="editorial-actions">
            <span role="status">{stock.size} selected</span>
            <button className="btn btn-small" disabled={pending || (!profile && !stock.size)}
              onClick={() => submit(profile ? 'stock' : 'register', { ...(profile ? {} : contact), items: [...stock.values()] })}>
              {pending ? 'Saving…' : profile ? 'Save stock' : 'Finish registration'}
            </button>
            <button className="link" disabled={pending} onClick={() => profile ? submit('logout', {}) : setStage('register')}>{profile ? 'Log out' : 'Edit contact details'}</button>
          </div>
        </div>
        <MoodShop stock={{ has: hasStock, toggle: toggleStock, add: addFullFit, pending }} />
    </>}
  </main>
}
