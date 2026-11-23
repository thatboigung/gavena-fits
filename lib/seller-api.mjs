import { createCipheriv, createDecipheriv, createHmac, randomBytes, scrypt, timingSafeEqual } from 'node:crypto'
import { mkdir, readFile, rename, writeFile } from 'node:fs/promises'
import { promisify } from 'node:util'
import { bagProductKey } from '../src/bag-product.mjs'
import { buildFemaleEdit } from '../src/female-edit.mjs'
import { expandWardrobe } from '../src/wardrobe-expansion.mjs'
import inventory from '../data/exhibition.json' with { type: 'json' }
import expansion from '../data/wardrobe-expansion.json' with { type: 'json' }
import female from '../data/female-edit.json' with { type: 'json' }

const catalog = new Map([...expandWardrobe(inventory.collections, expansion), ...buildFemaleEdit(female)]
  .flatMap(collection => collection.looks.flatMap(look => look.pieces.map(piece => [piece.id, bagProductKey(piece)]))))
const derive = promisify(scrypt)
const fail = (status, message) => Object.assign(new Error(message), { status })
const equal = (a, b) => a.length === b.length && timingSafeEqual(a, b)
const EMPTY = { sellers: [] }
const DAY = 86400

export function sellerApi({
  local = false,
  file = local ? new URL('../.runtime/sellers.json', import.meta.url) : undefined,
  settings = process.env,
  token = settings.SELLER_GITHUB_TOKEN
} = {}) {
  const repo = settings.SELLER_GITHUB_REPO || 'thatboigung/gavena-fits'
  const branch = settings.SELLER_GITHUB_BRANCH || 'seller-data'
  const key = settings.SELLER_DATA_KEY
    ? Buffer.from(settings.SELLER_DATA_KEY, 'base64')
    : local && !token ? randomBytes(32) : null
  const endpoint = 'https://api.github.com/repos/' + repo + '/contents/data/seller-accounts.enc'
  const headers = { Authorization: 'Bearer ' + token, Accept: 'application/vnd.github+json' }
  const seal = data => {
    const iv = randomBytes(12)
    const cipher = createCipheriv('aes-256-gcm', key, iv)
    const payload = Buffer.concat([cipher.update(JSON.stringify(data)), cipher.final()])
    return Buffer.concat([iv, cipher.getAuthTag(), payload]).toString('base64')
  }
  const unseal = encoded => {
    const payload = Buffer.from(encoded, 'base64')
    const cipher = createDecipheriv('aes-256-gcm', key, payload.subarray(0, 12))
    cipher.setAuthTag(payload.subarray(12, 28))
    return JSON.parse(Buffer.concat([cipher.update(payload.subarray(28)), cipher.final()]))
  }
  async function load() {
    if (!token) {
      try { return { data: JSON.parse(await readFile(file, 'utf8')) } }
      catch (error) { if (error.code === 'ENOENT') return { data: structuredClone(EMPTY) }; throw error }
    }
    const response = await fetch(endpoint + '?ref=' + encodeURIComponent(branch), { headers, signal: AbortSignal.timeout(10000) })
    if (response.status === 404) {
      const ref = await fetch('https://api.github.com/repos/' + repo + '/git/ref/heads/' + encodeURIComponent(branch), { headers, signal: AbortSignal.timeout(10000) })
      if (ref.ok) return { data: structuredClone(EMPTY) }
    }
    if (!response.ok) throw fail(503, 'Seller storage is unavailable.')
    const remoteFile = await response.json()
    return { data: unseal(Buffer.from(remoteFile.content, 'base64').toString()), sha: remoteFile.sha }
  }
  let writes = Promise.resolve()
  async function persist(change) {
    for (let attempt = 0; attempt < 4; attempt++) {
      const { data, sha } = await load()
      const result = change(data)
      if (!token) {
        await mkdir(new URL('.', file), { recursive: true })
        const temp = new URL(file.href + '.tmp')
        await writeFile(temp, JSON.stringify(data), { mode: 0o600 })
        await rename(temp, file)
        return result
      }
      const response = await fetch(endpoint, {
        method: 'PUT', headers: { ...headers, 'Content-Type': 'application/json' },
        signal: AbortSignal.timeout(10000),
        body: JSON.stringify({ branch, sha, message: 'Update seller records', content: Buffer.from(seal(data)).toString('base64') })
      })
      if (response.ok) return result
      if (response.status !== 409 && response.status !== 422) break
    }
    throw fail(503, 'Seller storage could not save the change. Please try again.')
  }
  function update(change) {
    if (token) return persist(change)
    const task = writes.then(() => persist(change))
    writes = task.catch(() => {})
    return task
  }

  const sign = value => createHmac('sha256', key).update('seller-session:' + value).digest('base64url')
  function session(req) {
    const cookie = req.headers.cookie?.match(/(?:^|;\s*)gavena_seller=([^;]+)/)?.[1] ?? ''
    const [id, expires, signature = ''] = cookie.split('.')
    if (!id || Number(expires) <= Date.now() || !equal(Buffer.from(signature), Buffer.from(sign(id + '.' + expires)))) return null
    return id
  }
  function setSession(res, id) {
    const value = id + '.' + (Date.now() + DAY * 1000)
    res.setHeader('Set-Cookie', 'gavena_seller=' + (id ? value + '.' + sign(value) : '') +
      '; Path=/api/sellers; HttpOnly; SameSite=Strict; Max-Age=' + (id ? DAY : 0) + (local ? '' : '; Secure'))
  }
  const profile = ({ name, phone, items }) => ({ name, phone, items })
  const attempts = new Map()
  function limit(req) {
    const now = Date.now()
    for (const [ip, entry] of attempts) if (entry.until <= now) attempts.delete(ip)
    const ip = req.cloudflare ? req.headers['cf-connecting-ip'] ?? req.socket.remoteAddress : req.socket.remoteAddress
    const entry = attempts.get(ip) ?? { until: now + 60000, count: 0 }
    attempts.set(ip, entry)
    if (++entry.count > 10) throw fail(429, 'Too many attempts. Try again in a minute.')
  }
  async function readBody(req) {
    if (!req.headers['content-type']?.startsWith('application/json') || req.headers['sec-fetch-site'] === 'cross-site') {
      throw fail(415, 'Expected a same-site JSON request.')
    }
    let size = 0
    const chunks = []
    for await (const chunk of req) {
      if ((size += chunk.length) > 65536) throw fail(413, 'Request is too large.')
      chunks.push(chunk)
    }
    try { return JSON.parse(Buffer.concat(chunks)) ?? {} }
    catch { throw fail(400, 'Invalid request.') }
  }
  function selection(items) {
    if (!Array.isArray(items) || items.length > catalog.size || items.some(id => !catalog.has(id))) throw fail(400, 'Select items from the catalogue.')
    return [...new Map(items.map(id => [catalog.get(id), id])).values()]
  }

  return async (req, res, next) => {
    const route = req.url.split('?')[0]
    if (!route.startsWith('/api/sellers/')) return next()
    res.setHeader('Content-Type', 'application/json')
    res.setHeader('Cache-Control', 'no-store')
    const reply = value => res.end(JSON.stringify(value))
    try {
      if (key?.length !== 32 || (!local && !token)) throw fail(503, 'Seller storage is awaiting configuration.')
      const action = route.slice('/api/sellers/'.length)
      if (req.method === 'GET' && action === 'profile') {
        const id = session(req)
        if (!id) return reply(null)
        const { data } = await load()
        const seller = data.sellers.find(s => s.id === id)
        return reply(seller ? profile(seller) : null)
      }
      if (req.method !== 'POST') throw fail(405, 'Method not allowed.')
      const body = await readBody(req)
      if (action === 'logout') { setSession(res, null); return reply({ ok: true }) }
      if (action === 'matches') {
        const wanted = selection(body.items).map(id => catalog.get(id))
        if (!wanted.length) return reply([])
        const { data } = await load()
        return reply(data.sellers.filter(s => {
          const stock = new Set(s.items.map(id => catalog.get(id)))
          return wanted.every(product => stock.has(product))
        }).map(({ id, name, phone }) => ({ id, name, phone })))
      }
      if (action === 'stock') {
        const id = session(req)
        if (!id) throw fail(401, 'Log in to update your stock.')
        const items = selection(body.items)
        return reply(await update(data => {
          const seller = data.sellers.find(s => s.id === id)
          if (!seller) throw fail(401, 'Log in to update your stock.')
          seller.items = items
          return profile(seller)
        }))
      }
      if (action !== 'register' && action !== 'login') throw fail(404, 'Seller action not found.')
      limit(req)
      const phone = String(body.phone ?? '').replace(/[\s()+-]/g, '')
      const password = typeof body.password === 'string' ? body.password : ''
      if (!/^[1-9]\d{7,14}$/.test(phone) || password.length < 12 || password.length > 128) {
        throw fail(400, 'Use an international WhatsApp number and a password of 12 to 128 characters.')
      }
      if (action === 'login') {
        const { data } = await load()
        const seller = data.sellers.find(s => s.phone === phone)
        const hash = await derive(password, seller?.salt ?? 'gavena-no-account', 64)
        if (!seller || !equal(hash, Buffer.from(seller.hash, 'hex'))) throw fail(401, 'The WhatsApp number or password is incorrect.')
        setSession(res, seller.id)
        return reply(profile(seller))
      }
      const name = String(body.name ?? '').trim()
      const items = selection(body.items)
      if (name.length < 2 || name.length > 80 || !items.length || body.consent !== true) throw fail(400, 'Enter a shop name, select stock and confirm WhatsApp contact.')
      const salt = randomBytes(16).toString('hex')
      const hash = (await derive(password, salt, 64)).toString('hex')
      const seller = { id: randomBytes(16).toString('hex'), name, phone, items, salt, hash }
      await update(data => {
        if (data.sellers.some(s => s.phone === phone)) throw fail(409, 'This number is already registered.')
        data.sellers.push(seller)
      })
      setSession(res, seller.id)
      return reply(profile(seller))
    } catch (error) {
      res.statusCode = error.status ?? 500
      reply({ error: error.status ? error.message : 'Seller service is temporarily unavailable.' })
    }
  }
}
