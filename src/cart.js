import { useSyncExternalStore } from 'react'
import { WHATSAPP_NUMBER } from './config.js'
import { pieceById } from './data.js'
import { bagProductKey, findBagProduct } from './bag-product.mjs'

/* The bag lives on this device only. Ordering happens on WhatsApp. */
const KEY = 'gavena-fits:bag'
const NONE = Object.freeze([])
let items = (() => { try { return JSON.parse(localStorage.getItem(KEY)) || NONE } catch { return NONE } })()
let open = false
const subs = new Set()
const emit = () => subs.forEach(f => f())
const save = next => { items = next; try { localStorage.setItem(KEY, JSON.stringify(items)) } catch { } emit() }
const subscribe = f => { subs.add(f); return () => subs.delete(f) }

export const useBag = () => useSyncExternalStore(subscribe, () => items)
export const useBagOpen = () => useSyncExternalStore(subscribe, () => open)
export const bagHasPiece = (bag, piece) => !!findBagProduct(bag, piece, pieceById)
export const setBagOpen = v => {
  if (v) document.querySelectorAll('dialog[open]').forEach(d => d.close())
  open = v; emit()
}

export function addToBag(piece, opts = {}) {
  const existing = findBagProduct(items, piece, pieceById)
  if (existing) save(items.map(i => i.id === existing.id ? { ...i, qty: i.qty + 1 } : i))
  else save([...items, { id: piece.id, productKey: bagProductKey(piece), name: piece.name, type: piece.type, look: piece.look.name, colors: piece.colors, qty: 1, size: opts.size || '' }])
  if (opts.open !== false) setBagOpen(true)
}
export function addLook(look, pieces) { pieces.forEach(p => addToBag(p, { open: false })); setBagOpen(true) }
export const setQty = (id, qty) => save(qty < 1 ? items.filter(i => i.id !== id) : items.map(i => i.id === id ? { ...i, qty } : i))
export const setSize = (id, size) => save(items.map(i => i.id === id ? { ...i, size } : i))
export const removeItem = id => save(items.filter(i => i.id !== id))
export const clearBag = () => save(NONE)

export function whatsappLink(list, { name, area, note }, seller) {
  const productLink = item => new URL('#/shop?piece=' + encodeURIComponent(item.id), window.location.href).href
  const lines = [
    `Hi ${seller?.name ?? 'Gavena Fits'}! I found your shop through Gavena Fits and I’m interested in these pieces:`,
    '',
    ...list.map((i, n) => `${n + 1}. ${i.name} (${i.type}${i.colors?.length ? ', ' + i.colors.join('/') : ''}) — from the "${i.look}" look ×${i.qty}${i.size ? ' — size ' + i.size : ''}\n${productLink(i)}`),
    '',
    `Total pieces: ${list.reduce((a, i) => a + i.qty, 0)}`,
    name ? `Name: ${name}` : null,
    area ? `Area: ${area}` : null,
    note ? `Note: ${note}` : null,
    '',
    'Please confirm prices and availability. Thank you!'
  ].filter(l => l !== null)
  return `https://wa.me/${seller?.phone ?? WHATSAPP_NUMBER}?text=${encodeURIComponent(lines.join('\n'))}`
}
export const plainLink = text => `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`
