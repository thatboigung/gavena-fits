export function expandWardrobe(collections, { footwear, outfits }) {
  const originals = new Map(collections.flatMap(collection =>
    collection.looks.flatMap(look => look.pieces.map(piece => [piece.id, { lookId: look.id, piece }]))
  ))
  const chain = {
    shape: 'chain',
    type: 'Jewellery',
    name: 'Fine silver chain',
    colors: ['silver'],
    description: 'A slim silver-tone chain for the neckline.',
    artworkKey: 'chain-fine'
  }
  const watch = {
    shape: 'watch',
    type: 'Watches',
    name: 'Silver wristwatch',
    colors: ['silver'],
    description: 'A classic silver-tone wristwatch.',
    artworkKey: 'watch-silver'
  }

  function sourcePiece(id) {
    const { lookId, piece } = originals.get(id)
    return { ...piece, sourceLookId: lookId, sourcePieceId: id }
  }

  return collections.map(collection => {
    const additions = outfits.filter(outfit => outfit.collection === collection.id).map(outfit => {
      const shoe = footwear[outfit.shoe]
      const garments = [
        ...outfit.top.map(sourcePiece),
        sourcePiece(outfit.bottom),
        shoe
          ? { ...shoe, shape: shoe.type === 'Slides' ? 'slide' : 'sneaker', footwearKey: outfit.shoe }
          : sourcePiece(outfit.shoe)
      ]
      const [first, ...rest] = garments.map(({ name }) => name)
      const description = first + ', ' + rest.slice(0, -1).join(', ') + ' and ' + rest.at(-1) + '.'
      return {
        id: outfit.id,
        name: outfit.name,
        description,
        pieces: [...garments, chain, watch].map((piece, index) => ({
          ...piece,
          id: outfit.id + '-piece-' + (index + 1)
        }))
      }
    })

    return { ...collection, looks: [...collection.looks, ...additions] }
  })
}
