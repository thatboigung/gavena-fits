const chain = {
  shape: 'chain',
  type: 'Jewellery',
  colors: ['silver'],
  name: 'Fine silver chain',
  description: 'A fine silver-tone chain.',
  artworkKey: 'chain-fine'
}

const watch = {
  shape: 'watch',
  type: 'Watches',
  colors: ['silver'],
  name: 'Silver wristwatch',
  description: 'An understated silver-tone wristwatch.',
  artworkKey: 'watch-silver'
}

export function buildFemaleEdit({ collections, items }) {
  return collections.map(collection => ({
    ...collection,
    audience: 'female',
    tone: '#e4dfdc',
    looks: collection.looks.map(look => {
      const garments = look.pieces.map(femaleItemKey => ({ ...items[femaleItemKey], femaleItemKey }))
      const names = garments.map(({ name }) => name)
      const description = new Intl.ListFormat('en', { style: 'long', type: 'conjunction' }).format(names) + '.'
      return {
        ...look,
        femaleOnly: true,
        description,
        pieces: [...garments, chain, watch].map((piece, index) => ({
          ...piece,
          id: look.id + '-piece-' + (index + 1)
        }))
      }
    })
  }))
}
