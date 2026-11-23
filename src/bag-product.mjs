export function bagProductKey(piece) {
  if (piece.femaleItemKey) return 'female-item:' + piece.femaleItemKey
  if (piece.footwearKey) return 'footwear:' + piece.footwearKey
  if (piece.artworkKey && (piece.shape === 'chain' || piece.shape === 'watch')) {
    return 'accessory:' + piece.artworkKey + ':' + piece.colors.join('/')
  }
  return 'piece:' + (piece.sourcePieceId ?? piece.id)
}

export function findBagProduct(bag, piece, resolvePiece) {
  const key = bagProductKey(piece)
  return bag.find(item => item.id === piece.id ||
    (item.productKey ?? bagProductKey(resolvePiece(item.id) ?? item)) === key)
}
