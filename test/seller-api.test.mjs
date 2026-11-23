import assert from 'node:assert/strict'
import { mkdtemp, readFile, rm } from 'node:fs/promises'
import { createServer } from 'node:http'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { pathToFileURL } from 'node:url'
import { test } from 'node:test'
import { sellerApi } from '../lib/seller-api.mjs'
import inventory from '../data/exhibition.json' with { type: 'json' }

test('seller registration, guest matches, sign-in and stock changes', async t => {
  const folder = await mkdtemp(join(tmpdir(), 'gavena-sellers-'))
  const file = pathToFileURL(join(folder, 'accounts.json'))
  const api = sellerApi({ local: true, file, token: '' })
  const server = createServer((req, res) => api(req, res, () => res.writeHead(404).end()))
  await new Promise(resolve => server.listen(0, '127.0.0.1', resolve))
  t.after(async () => {
    await new Promise(resolve => server.close(resolve))
    await rm(folder, { recursive: true, force: true })
  })
  const base = 'http://127.0.0.1:' + server.address().port + '/api/sellers/'
  const request = (action, data, cookie) => fetch(base + action, {
    method: data ? 'POST' : 'GET',
    headers: { ...(data ? { 'Content-Type': 'application/json' } : {}), ...(cookie ? { Cookie: cookie } : {}) },
    body: data ? JSON.stringify(data) : undefined
  })
  const [first, second] = inventory.collections[0].looks[0].pieces.map(piece => piece.id)
  const credentials = { phone: '+263 78 000 0001', password: 'a test password only' }
  const stock = { ...credentials, name: 'Test Shop', items: [first], consent: true }
  assert.equal((await request('register', { ...stock, items: [] })).status, 400)
  assert.deepEqual(await (await request('matches', { items: [first] })).json(), [])
  const signup = await request('register', stock)
  assert.equal(signup.status, 200)
  const cookie = signup.headers.get('set-cookie').split(';')[0]
  assert.match(signup.headers.get('set-cookie'), /HttpOnly/)
  const saved = JSON.parse(await readFile(file, 'utf8')).sellers[0]
  assert.equal(cookie.split('=')[1].split('.')[0], saved.id)
  assert.deepEqual((await (await request('profile', null, cookie)).json()).items, [first])
  assert.equal((await request('register', stock)).status, 409)
  assert.equal((await request('login', { ...credentials, password: 'wrong password' })).status, 401)
  assert.equal((await request('login', credentials)).status, 200)
  assert.deepEqual(await (await request('matches', { items: [first, second] })).json(), [])
  assert.equal((await request('stock', { items: [first, second] })).status, 401)
  assert.equal((await request('stock', { items: [first, second] }, cookie)).status, 200)
  const matches = await (await request('matches', { items: [first, second] })).json()
  assert.deepEqual(matches.map(({ name, phone }) => ({ name, phone })), [{ name: 'Test Shop', phone: '263780000001' }])
  assert.deepEqual(Object.keys(matches[0]).sort(), ['id', 'name', 'phone'])
  assert.ok(!(await readFile(file, 'utf8')).includes(credentials.password))
  assert.match((await request('logout', {}, cookie)).headers.get('set-cookie'), /Max-Age=0/)
})
