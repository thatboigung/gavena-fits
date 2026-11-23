import React, { useState } from 'react'
import { Icon, Logo, Cutout } from '../ui.jsx'
import { asset, collections, pieceTypes } from '../data.js'
import { register, login } from '../store.js'
import { go } from '../router.js'

function AuthLayout({ children, aside }) {
  return <div className="auth">
    <div className="auth-main">
      <div className="auth-top"><Logo /><a className="link-quiet" href="#/"><Icon name="back" size={16} /> Back to home</a></div>
      <div className="auth-body">{children}</div>
      <p className="auth-note"><Icon name="shield" size={15} /> Demo mode — your account is stored only on this device until our servers go live.</p>
    </div>
    <aside className="auth-aside" aria-hidden="true">{aside}</aside>
  </div>
}

function Aside({ look = 'clean', quote, sub }) {
  return <div className="aside-inner">
    <div className="aside-art"><Cutout src={asset(look, 'model')} eager /></div>
    <div className="aside-quote"><p>{quote}</p><small>{sub}</small></div>
  </div>
}

function Field({ label, error, hint, children }) {
  return <label className={'field' + (error ? ' has-error' : '')}>
    <span className="field-label">{label}</span>{children}
    {error ? <span className="field-error" role="alert">{error}</span> : hint && <span className="field-hint">{hint}</span>}
  </label>
}

/* ---------------- Login ---------------- */
export function Login() {
  const [f, setF] = useState({ email: '', password: '' })
  const [err, setErr] = useState('')
  const [busy, setBusy] = useState(false)
  async function submit(e) {
    e.preventDefault(); setErr('')
    if (!f.email || !f.password) return setErr('Enter your email and password.')
    setBusy(true)
    try { await login(f.email, f.password); go('/app') } catch (x) { setErr(x.message) } finally { setBusy(false) }
  }
  return <AuthLayout aside={<Aside look="date" quote="Welcome back. Your saved looks are waiting." sub="Gavena Fits" />}>
    <h1>Log in</h1>
    <p className="muted">Good to see you again.</p>
    <form className="form" onSubmit={submit} noValidate>
      {err && <div className="alert" role="alert">{err}</div>}
      <Field label="Email"><input type="email" autoComplete="email" value={f.email} onChange={e => setF({ ...f, email: e.target.value })} /></Field>
      <Field label="Password"><input type="password" autoComplete="current-password" value={f.password} onChange={e => setF({ ...f, password: e.target.value })} /></Field>
      <button className="btn btn-lg btn-block" disabled={busy}>{busy ? 'Logging in…' : 'Log in'}</button>
    </form>
    <p className="switch">New to Gavena Fits? <a href="#/signup">Create an account</a></p>
  </AuthLayout>
}

/* ---------------- Sign up ---------------- */
const sizes = { tops: ['XS', 'S', 'M', 'L', 'XL', 'XXL'], bottoms: ['28', '30', '32', '34', '36', '38', '40'], shoes: ['6', '7', '8', '9', '10', '11', '12'] }
const budgets = ['Under $30', '$30 – $60', '$60 – $120', '$120+']
const areas = ['CBD', 'Avondale', 'Borrowdale', 'Sam Levy’s', 'Westgate', 'Eastlea', 'Other']
const emailOk = v => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim())
const phoneOk = v => v.replace(/[^\d]/g, '').length >= 9

export function Signup({ params }) {
  const initialRole = params.get('role') === 'dealer' ? 'dealer' : params.get('role') === 'shopper' || params.get('for') ? 'shopper' : null
  const [step, setStep] = useState(initialRole ? 1 : 0)
  const [f, setF] = useState({
    role: initialRole, name: '', email: '', phone: '', password: '', confirm: '', agree: false,
    shopFor: params.get('for') || 'men', styles: [], sizeTop: '', sizeBottom: '', sizeShoe: '', budget: '',
    business: '', area: '', categories: [], catalogue: '', about: ''
  })
  const [errors, setErrors] = useState({})
  const [busy, setBusy] = useState(false)
  const [formErr, setFormErr] = useState('')
  const set = (k, v) => setF(p => ({ ...p, [k]: v }))
  const toggle = (k, v) => setF(p => ({ ...p, [k]: p[k].includes(v) ? p[k].filter(x => x !== v) : [...p[k], v] }))
  const dealer = f.role === 'dealer'
  const labels = ['Account type', 'Your details', dealer ? 'Your business' : 'Your style']

  function validate(s) {
    const e = {}
    if (s === 1) {
      if (f.name.trim().length < 2) e.name = 'Please enter your full name.'
      if (!emailOk(f.email)) e.email = 'Enter a valid email address.'
      if (!phoneOk(f.phone)) e.phone = 'Enter a WhatsApp number, e.g. +263 77 123 4567.'
      if (f.password.length < 8) e.password = 'Use at least 8 characters.'
      else if (!/[0-9]/.test(f.password) || !/[a-zA-Z]/.test(f.password)) e.password = 'Mix letters and numbers.'
      if (f.confirm !== f.password) e.confirm = 'Passwords don’t match.'
      if (!f.agree) e.agree = 'Please accept the terms to continue.'
    }
    if (s === 2 && dealer) {
      if (f.business.trim().length < 2) e.business = 'Enter your business or shop name.'
      if (!f.area) e.area = 'Choose where you trade.'
      if (!f.categories.length) e.categories = 'Pick at least one category you stock.'
      if (f.catalogue && !/^https:\/\//i.test(f.catalogue.trim())) e.catalogue = 'Use a secure link starting with https://'
    }
    if (s === 2 && !dealer && f.shopFor !== 'women' && !f.styles.length) e.styles = 'Pick at least one style you like.'
    setErrors(e)
    return !Object.keys(e).length
  }

  async function next(e) {
    e?.preventDefault()
    if (!validate(step)) return
    if (step < 2) { setStep(step + 1); window.scrollTo(0, 0); return }
    setBusy(true); setFormErr('')
    try {
      await register({
        role: f.role, name: f.name.trim(), email: f.email, phone: f.phone.trim(), password: f.password, confirm: f.confirm,
        ...(dealer
          ? { business: f.business.trim(), area: f.area, categories: f.categories, catalogue: f.catalogue.trim(), about: f.about.trim() }
          : { shopFor: f.shopFor, styles: f.styles, sizes: { top: f.sizeTop, bottom: f.sizeBottom, shoe: f.sizeShoe }, budget: f.budget })
      })
      setStep(3)
    } catch (x) { setFormErr(x.message); setStep(1) } finally { setBusy(false) }
  }

  const asides = [
    <Aside look="minimal" quote="Only approved fashion. Only trusted dealers." sub="That’s the whole idea." />,
    <Aside look="clean" quote="One account. Every approved look in town." sub="Free for shoppers." />,
    <Aside look={dealer ? 'black-trousers' : 'casual'} quote={dealer ? 'Get matched to the looks people want.' : 'Tell us your style — we’ll do the picking.'} sub="Gavena Fits" />,
    <Aside look="date" quote="Welcome to Gavena Fits." sub="Let’s get you looking good." />
  ]

  if (step === 3) return <AuthLayout aside={asides[3]}>
    <div className="done">
      <span className="done-icon"><Icon name="check" size={30} /></span>
      <h1>{dealer ? 'Application received.' : `You’re in, ${f.name.split(' ')[0]}.`}</h1>
      <p className="muted">{dealer
        ? 'Our team will review your business. While you wait, you can explore the approved catalogue and prepare listings in your Dealer Studio.'
        : 'Your style profile is set. We’ve picked approved looks to start with — have a look around.'}</p>
      <a className="btn btn-lg btn-block" href={dealer ? '#/app/studio' : '#/app'}>{dealer ? 'Open Dealer Studio' : 'See my looks'} <Icon name="arrow" size={18} /></a>
    </div>
  </AuthLayout>

  return <AuthLayout aside={asides[step]}>
    {step > 0 && <ol className="stepper" aria-label="Sign-up progress">{labels.map((l, i) =>
      <li key={l} className={i < step ? 'done' : i === step ? 'current' : ''} aria-current={i === step ? 'step' : undefined}><span>{i < step ? <Icon name="check" size={13} /> : i + 1}</span>{l}</li>)}</ol>}

    {step === 0 && <>
      <h1>Join Gavena Fits</h1>
      <p className="muted">How will you use Gavena Fits?</p>
      <div className="role-grid">
        {[['shopper', 'heart', 'I want to look good', 'Browse approved looks, save pieces and find dealers in town.'],
          ['dealer', 'store', 'I’m a dealer', 'Apply to have your stock matched to approved looks.']].map(([r, icon, t, d]) =>
          <button key={r} type="button" className={'role' + (f.role === r ? ' on' : '')} aria-pressed={f.role === r} onClick={() => set('role', r)}>
            <span className="card-icon"><Icon name={icon} /></span><strong>{t}</strong><span className="muted">{d}</span>
            <span className="radio" />
          </button>)}
      </div>
      <button className="btn btn-lg btn-block" disabled={!f.role} onClick={() => setStep(1)}>Continue <Icon name="arrow" size={18} /></button>
      <p className="switch">Already have an account? <a href="#/login">Log in</a></p>
    </>}

    {step === 1 && <form className="form" onSubmit={next} noValidate>
      <h1>{dealer ? 'Your contact details' : 'Create your account'}</h1>
      {formErr && <div className="alert" role="alert">{formErr}</div>}
      <Field label="Full name" error={errors.name}><input autoComplete="name" value={f.name} onChange={e => set('name', e.target.value)} /></Field>
      <div className="two">
        <Field label="Email" error={errors.email}><input type="email" autoComplete="email" value={f.email} onChange={e => set('email', e.target.value)} /></Field>
        <Field label="WhatsApp number" error={errors.phone} hint={dealer ? 'Shoppers will reach you here.' : 'For updates on saved pieces.'}><input type="tel" autoComplete="tel" placeholder="+263 77 …" value={f.phone} onChange={e => set('phone', e.target.value)} /></Field>
      </div>
      <div className="two">
        <Field label="Password" error={errors.password} hint="8+ characters, letters and numbers."><input type="password" autoComplete="new-password" value={f.password} onChange={e => set('password', e.target.value)} /></Field>
        <Field label="Confirm password" error={errors.confirm}><input type="password" autoComplete="new-password" value={f.confirm} onChange={e => set('confirm', e.target.value)} /></Field>
      </div>
      <PasswordMeter value={f.password} />
      <label className={'check' + (errors.agree ? ' has-error' : '')}>
        <input type="checkbox" checked={f.agree} onChange={e => set('agree', e.target.checked)} />
        <span>I agree to the Terms of Use and Privacy Policy.</span>
      </label>
      {errors.agree && <span className="field-error">{errors.agree}</span>}
      <div className="form-nav"><button type="button" className="btn btn-ghost" onClick={() => setStep(0)}><Icon name="back" size={18} /> Back</button><button className="btn btn-lg">Continue <Icon name="arrow" size={18} /></button></div>
    </form>}

    {step === 2 && !dealer && <form className="form" onSubmit={next} noValidate>
      <h1>Your style</h1>
      <p className="muted">This shapes the looks we pick for you. You can change it any time.</p>
      <fieldset><legend>I shop for</legend>
        <div className="segmented">{[['men', 'Men'], ['women', 'Women'], ['both', 'Both']].map(([v, l]) =>
          <button type="button" key={v} className={f.shopFor === v ? 'on' : ''} aria-pressed={f.shopFor === v} onClick={() => set('shopFor', v)}>{l}</button>)}</div>
        {f.shopFor !== 'men' && <p className="note"><Icon name="spark" size={16} /> The women’s edit is launching soon — you’ll be first to see it.</p>}
      </fieldset>
      {f.shopFor !== 'women' && <fieldset><legend>Styles I like <small>(pick any)</small></legend>
        <div className="style-grid">{collections.map(c =>
          <button type="button" key={c.id} className={'style-chip' + (f.styles.includes(c.id) ? ' on' : '')} aria-pressed={f.styles.includes(c.id)} onClick={() => toggle('styles', c.id)} style={{ '--tone': c.tone }}>
            <span className="style-art"><Cutout src={asset(c.looks[0].id, 'model')} /></span><span>{c.short}</span>{f.styles.includes(c.id) && <i className="tick"><Icon name="check" size={12} /></i>}
          </button>)}</div>
        {errors.styles && <span className="field-error">{errors.styles}</span>}
      </fieldset>}
      <fieldset><legend>My sizes <small>(optional)</small></legend>
        <div className="three">
          <Field label="Tops"><select value={f.sizeTop} onChange={e => set('sizeTop', e.target.value)}><option value="">—</option>{sizes.tops.map(s => <option key={s}>{s}</option>)}</select></Field>
          <Field label="Waist"><select value={f.sizeBottom} onChange={e => set('sizeBottom', e.target.value)}><option value="">—</option>{sizes.bottoms.map(s => <option key={s}>{s}</option>)}</select></Field>
          <Field label="Shoes (UK)"><select value={f.sizeShoe} onChange={e => set('sizeShoe', e.target.value)}><option value="">—</option>{sizes.shoes.map(s => <option key={s}>{s}</option>)}</select></Field>
        </div>
      </fieldset>
      <fieldset><legend>Usual budget per piece <small>(optional)</small></legend>
        <div className="segmented wrap-seg">{budgets.map(b => <button type="button" key={b} className={f.budget === b ? 'on' : ''} aria-pressed={f.budget === b} onClick={() => set('budget', f.budget === b ? '' : b)}>{b}</button>)}</div>
      </fieldset>
      {formErr && <div className="alert">{formErr}</div>}
      <div className="form-nav"><button type="button" className="btn btn-ghost" onClick={() => setStep(1)}><Icon name="back" size={18} /> Back</button><button className="btn btn-lg" disabled={busy}>{busy ? 'Creating…' : 'Create my account'}</button></div>
    </form>}

    {step === 2 && dealer && <form className="form" onSubmit={next} noValidate>
      <h1>Your business</h1>
      <p className="muted">Tell us about your shop. We review every application before dealers are shown to shoppers.</p>
      <Field label="Business / shop name" error={errors.business}><input value={f.business} onChange={e => set('business', e.target.value)} /></Field>
      <Field label="Where do you trade?" error={errors.area}><select value={f.area} onChange={e => set('area', e.target.value)}><option value="">Choose an area</option>{areas.map(a => <option key={a}>{a}</option>)}</select></Field>
      <fieldset><legend>What do you stock?</legend>
        <div className="chip-select">{pieceTypes.map(t => <button type="button" key={t} className={'chip' + (f.categories.includes(t) ? ' on' : '')} aria-pressed={f.categories.includes(t)} onClick={() => toggle('categories', t)}>{t}</button>)}</div>
        {errors.categories && <span className="field-error">{errors.categories}</span>}
      </fieldset>
      <Field label="Online catalogue link (optional)" error={errors.catalogue} hint="Instagram, Facebook or WhatsApp catalogue — must start with https://"><input type="url" placeholder="https://" value={f.catalogue} onChange={e => set('catalogue', e.target.value)} /></Field>
      <Field label="Tell shoppers about your shop (optional)"><textarea rows="3" maxLength="280" value={f.about} onChange={e => set('about', e.target.value)} /></Field>
      {formErr && <div className="alert">{formErr}</div>}
      <div className="form-nav"><button type="button" className="btn btn-ghost" onClick={() => setStep(1)}><Icon name="back" size={18} /> Back</button><button className="btn btn-lg" disabled={busy}>{busy ? 'Submitting…' : 'Submit application'}</button></div>
    </form>}
  </AuthLayout>
}

function PasswordMeter({ value }) {
  const score = [value.length >= 8, /[a-z]/i.test(value) && /\d/.test(value), /[^a-z0-9]/i.test(value), value.length >= 12].filter(Boolean).length
  if (!value) return null
  const words = ['Too short', 'Weak', 'Okay', 'Strong', 'Very strong']
  return <div className="meter" aria-live="polite"><div className="meter-bars">{[0, 1, 2, 3].map(i => <i key={i} className={i < score ? 'on s' + score : ''} />)}</div><span>{words[score]}</span></div>
}
