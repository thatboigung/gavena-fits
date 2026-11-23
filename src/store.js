import { useSyncExternalStore } from 'react'

/*
  Front-end only store. Accounts, session, saved items and dealer submissions
  are kept in localStorage on this device until a backend is connected.
*/
const KEY = 'gavena-fits:v2'
const empty = { users: [], session: null, saved: {}, submissions: {} }

function load() {
  try {
    const raw = localStorage.getItem(KEY)
    return raw ? { ...empty, ...JSON.parse(raw) } : { ...empty }
  } catch { return { ...empty } }
}

let state = load()
const listeners = new Set()

function commit(next) {
  state = next
  try { localStorage.setItem(KEY, JSON.stringify(state)) } catch { /* storage unavailable: keep in memory */ }
  listeners.forEach(fn => fn())
}

const subscribe = fn => { listeners.add(fn); return () => listeners.delete(fn) }
export const useStore = select => useSyncExternalStore(subscribe, () => select(state))

export const currentUser = s => s.users.find(u => u.id === s.session) || null

async function hash(text) {
  try {
    const data = new TextEncoder().encode('gavena-fits::' + text)
    const buf = await crypto.subtle.digest('SHA-256', data)
    return [...new Uint8Array(buf)].map(b => b.toString(16).padStart(2, '0')).join('')
  } catch { return 'plain:' + btoa(unescape(encodeURIComponent(text))) }
}

export async function register(details) {
  const email = details.email.trim().toLowerCase()
  if (state.users.some(u => u.email === email)) throw new Error('An account with this email already exists. Try logging in.')
  const { password, confirm, ...rest } = details
  const user = {
    ...rest,
    email,
    id: 'u_' + Math.random().toString(36).slice(2, 10),
    passwordHash: await hash(password),
    createdAt: new Date().toISOString(),
    dealerStatus: details.role === 'dealer' ? 'review' : undefined
  }
  commit({ ...state, users: [...state.users, user], session: user.id })
  return user
}

export async function login(email, password) {
  const user = state.users.find(u => u.email === email.trim().toLowerCase())
  if (!user || user.passwordHash !== await hash(password)) throw new Error('That email and password don’t match an account on this device.')
  commit({ ...state, session: user.id })
  return user
}

export const logout = () => commit({ ...state, session: null })

export function updateUser(patch) {
  commit({ ...state, users: state.users.map(u => u.id === state.session ? { ...u, ...patch } : u) })
}

export function toggleSaved(kind, id) {
  const uid = state.session
  if (!uid) return
  const mine = state.saved[uid] || { looks: [], pieces: [] }
  const list = mine[kind] || []
  const next = list.includes(id) ? list.filter(x => x !== id) : [id, ...list]
  commit({ ...state, saved: { ...state.saved, [uid]: { ...mine, [kind]: next } } })
}

const NONE = Object.freeze([])
export const savedOf = (s, kind) => (s.saved[s.session] || {})[kind] || NONE

export function submitListing(listing) {
  const uid = state.session
  const mine = state.submissions[uid] || []
  const entry = { ...listing, id: 's_' + Date.now().toString(36), status: 'pending', createdAt: new Date().toISOString() }
  commit({ ...state, submissions: { ...state.submissions, [uid]: [entry, ...mine] } })
}

export function withdrawListing(id) {
  const uid = state.session
  commit({ ...state, submissions: { ...state.submissions, [uid]: (state.submissions[uid] || []).filter(s => s.id !== id) } })
}

export const submissionsOf = s => s.submissions[s.session] || NONE
