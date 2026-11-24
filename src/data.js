import { collections as inventory } from '../data/exhibition.json'
import { naiaPieceById } from './naia/collection.js'
import { signaturePieces } from './signature-data.js'
import { blackPhoto } from './black-data.js'
import { getAssetUrl as naiaPhoto } from './naia/lib/assets.ts'
import wardrobeExpansion from '../data/wardrobe-expansion.json'
import femaleEdit from '../data/female-edit.json'
import { expandWardrobe } from './wardrobe-expansion.mjs'
import { buildFemaleEdit } from './female-edit.mjs'

const artwork = import.meta.glob(['../public/exhibition/**/*.webp', '!../public/exhibition/**/model.webp'], { eager: true, query: '?url', import: 'default' })
const footwearArtwork = import.meta.glob('./assets/editorial/shoe-*.webp', { eager: true, query: '?url', import: 'default' })
const femaleItemArtwork = import.meta.glob('./assets/editorial/female-piece-*.webp', { eager: true, query: '?url', import: 'default' })
const modelArtwork = import.meta.glob('./assets/editorial/fit-*.webp', { eager: true, query: '?url', import: 'default' })
export const modelAsset = (id, mode = 'male') => modelArtwork['./assets/editorial/fit-' + id + '-' + mode + '.webp']
export const asset = (id, role) => role === 'model'
  ? modelAsset(id)
  : artwork['../public/exhibition/' + id + '/' + role + '.webp']

/* Editorial copy and a soft accent per collection */
const meta = {
  clean: { mood: 'Polished, understated, crisp.', tone: '#d5d5d5' },
  casual: { mood: 'Everyday pieces that still feel considered.', tone: '#e4e4e4' },
  sweats: { mood: 'Comfort, cut with intention.', tone: '#dcdcdc' },
  minimal: { mood: 'Relaxed silhouettes, quiet colour.', tone: '#d8d8d8' },
  jorts: { mood: 'Denim shorts, done properly.', tone: '#e8e8e8' },
  jersey: { mood: 'Sport-inspired, street-ready.', tone: '#d2d2d2' },
  'clean-outfits': { mood: 'Simple combinations that always work.', tone: '#dedede' },
  'black-trousers': { mood: 'One staple, many sharp looks.', tone: '#cbcbcb' },
  polo: { mood: 'Classic collars, easy denim.', tone: '#e6e6e6' },
  plain: { mood: 'No prints. No noise. Just fit.', tone: '#ededed' },
  lounge: { mood: 'Soft sets for slow days.', tone: '#e2e2e2' },
  date: { mood: 'Darker tones for evenings out.', tone: '#d0d0d0' }
}

const order = ['clean', 'casual', 'minimal', 'date', 'black-trousers', 'polo', 'jorts', 'jersey', 'clean-outfits', 'sweats', 'lounge', 'plain']
const sharedCollections = expandWardrobe(inventory, wardrobeExpansion)
  .sort((a, b) => order.indexOf(a.id) - order.indexOf(b.id))
  .map(c => ({ ...c, title: c.title.replace(/ for men$/i, ''), short: c.short.replace(/ for men$/i, ''), ...(meta[c.id] || { mood: '', tone: '#dedede' }) }))

export const collections = [...sharedCollections, ...buildFemaleEdit(femaleEdit)]

const unisexLooks = new Set(['clean', 'jersey', 'minimal', 'look-4', 'black-trousers', 'casual'])
export const looks = collections.flatMap(c => c.looks.map(l => ({ ...l, collection: c, unisex: unisexLooks.has(l.id) })))
const studioBackgrounds = ['graph', 'paper', 'ledger', 'spotlight', 'cool']
export function outfitStudio(id) {
  const position = looks.findIndex(look => look.id === id)
  return studioBackgrounds[Math.max(position, 0) % studioBackgrounds.length]
}

export const lookById = id => looks.find(l => l.id === id)
export const collectionById = id => collections.find(c => c.id === id)

export function pieceAsset(piece) {
  if (piece.blackEdition) return blackPhoto(piece.blackEdition)
  if (piece.id.startsWith('signature-')) return piece.signatureImage
  if (piece.id.startsWith('naia-')) return naiaPhoto(piece.images[0])
  if (piece.femaleItemKey) return femaleItemArtwork['./assets/editorial/female-piece-' + piece.femaleItemKey + '.webp']
  if (piece.footwearKey) return footwearArtwork['./assets/editorial/shoe-' + piece.footwearKey + '.webp']
  const lookId = piece.sourceLookId ?? piece.look.id
  const exact = (piece.sourcePieceId ?? piece.id).slice(lookId.length + 1)
  return asset(lookId, exact) || asset('items', piece.artworkKey || piece.shape + '-' + piece.colors[0])
}

export const pieces = looks.flatMap(look => look.pieces.map(p => ({ ...p, look })))
export const pieceById = id => naiaPieceById(id) ?? signaturePieces.find(piece => piece.id === id) ?? pieces.find(p => p.id === id)
export const pieceTypes = [...new Set(pieces.map(p => p.type))].sort()
export const pieceColors = [...new Set(pieces.flatMap(p => p.colors))].sort()

export function cleanDescription(look) {
  if (look.id === 'clean') return 'An ivory open-collar shirt, wide black trousers and white sneakers. A simple palette gives each piece room to stand out.'
  const d = look.description.replace(/^(Titled (?:mannequin )?board|Flat-lay screenshot|Flat lay|Screenshot)\.?\s*(?:of |with )?/i, '')
  return d.charAt(0).toUpperCase() + d.slice(1)
}

/* A different approved look each day, same for everyone */
export function lookOfTheDay(date = new Date()) {
  const day = Math.floor(date.getTime() / 864e5)
  return looks[day % looks.length]
}

export const stats = {
  looks: looks.length,
  collections: collections.length,
  pieces: pieces.length
}

/* Every piece has a personality — the anthropomorphic voice of the brand */
const personalities = {
  'Shirts': ['The Shirt', 'Says hello before you do.'],
  'T-shirts': ['The Tee', 'Easygoing, never sloppy.'],
  'Polo shirts': ['The Polo', 'Polite, but not boring.'],
  'Jerseys': ['The Jersey', 'Brings the team spirit everywhere.'],
  'Tank tops': ['The Tank', 'Loves the sun, shows the effort.'],
  'Knitwear': ['The Knit', 'Warm heart, soft hands.'],
  'Hoodies': ['The Hoodie', 'Your loyal, cosy best friend.'],
  'Jackets': ['The Jacket', 'Always has your back.'],
  'Vests': ['The Vest', 'Practical, full of pockets and ideas.'],
  'Trousers': ['The Trousers', 'Walks with intention.'],
  'Jeans': ['The Jeans', 'Gets better with every story.'],
  'Jorts': ['The Jorts', 'Cut loose, still put together.'],
  'Shorts': ['The Shorts', 'Weekend energy, any day.'],
  'Sweatpants': ['The Sweats', 'Relaxed, never lazy.'],
  'Sneakers': ['The Sneakers', 'Always ready to go out.'],
  'Loafers': ['The Loafers', 'Slips in, takes charge.'],
  'Boots': ['The Boots', 'Grounded and fearless.'],
  'Clogs': ['The Clogs', 'Quirky, and proud of it.'],
  'Slides': ['The Slides', 'Off duty, still looking good.'],
  'Socks': ['The Socks', 'The quiet detail people notice.'],
  'Watches': ['The Watch', 'Never late, never loud.'],
  'Jewellery': ['The Jewellery', 'Catches the light, and the eye.'],
  'Eyewear': ['The Shades', 'Sees everything, says nothing.'],
  'Belts': ['The Belt', 'Holds it all together.'],
  'Hats': ['The Cap', 'Keeps a cool head.'],
  'Bags': ['The Bag', 'Carries your whole day.'],
  'Wallets': ['The Wallet', 'Keeps your secrets safe.'],
  'Headphones': ['The Headphones', 'Has the soundtrack ready.'],
  'Accessories': ['The Accent', 'Small, but full of character.']
}
export const personality = type => personalities[type] || ['The Piece', 'Full of character.']
