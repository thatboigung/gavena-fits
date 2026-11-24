const assets = import.meta.glob('./assets/black/*.webp', { eager: true, query: '?url', import: 'default' })

export const blackShirts = [
  ['black', 'BlACK', '#151515', true], ['gray', 'GRAY', '#67666a', true], ['white', 'WHYT', '#f8f6ef', true],
  ['red', 'RED', '#a82431'], ['green', 'BOMB', '#315842'], ['blue', 'SHARK', '#294c99'],
  ['yellow', 'MELLO', '#e4b634'], ['pink', 'PINK', '#df85a1'], ['purple', 'KING', '#663b86']
].map(([id, name, tone, qr]) => ({ id, name, tone, qr }))

export const blackPhoto = (id, sleeve = 'short', back = false) =>
  assets['./assets/black/' + id + '-' + sleeve + (back ? '-back' : '') + '.webp']
