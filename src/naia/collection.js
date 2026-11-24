import { products } from './data/products.ts'

export const naiaPieces = products.map(piece => ({
  ...piece,
  id: 'naia-' + piece.id,
  type: piece.category,
  colors: [],
  look: { name: 'Naia Crochet' }
}))

export const naiaPieceById = id => naiaPieces.find(piece => piece.id === id)
