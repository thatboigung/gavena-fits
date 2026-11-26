import { blackShirts } from './black-data.js'
import baggyTopsPhoto from './assets/black-editorial/baggy-tops.png'
import bottomsOnModel from './assets/black-editorial/bottoms-on-model.png'
import bottomsProductSheet from './assets/black-editorial/bottoms-product-sheet.png'
import bottomFitsPhoto from './assets/black-editorial/bottom-fits.png'

const artwork = import.meta.glob('./assets/signature/*.webp', { eager: true, query: '?url', import: 'default' })

const piece = (asset, name, type, colors, description) => ({
  id: 'signature-' + asset, name, type, colors, description,
  look: { name: 'Gavena Signature' },
  signatureImage: artwork['./assets/signature/' + asset + '.webp']
})

const sweatpants = blackShirts.map(({ id, tone }) => {
  const colour = id === 'gray' ? 'grey' : id
  return {
    ...piece(id === 'gray' ? 'sweatpants' : 'sweatpants-' + id, 'Plain Baggy Sweatpants', 'Sweatpants', [colour],
      'A wide leg with open hems and a soft elastic waist.'),
    colour, tone
  }
})

export const signatureTops = [
  ['zip-hoodie', 'Zip Hoodie', 'Hoodies', 'Full-length zip and a roomy hood.', 'left'],
  ['hoodie', 'Hoodie', 'Hoodies', 'Pullover hood and a kangaroo pocket.', 'center'],
  ['sweater', 'Sweater', 'Sweaters', 'Crew neck and a ribbed hem.', 'right']
].map(([asset, name, type, cut, position]) => ({
  name, image: baggyTopsPhoto, position, squarePreview: true, previewPosition: position,
  variants: blackShirts.map(({ id, name: lettering, tone }) => {
    const colour = id === 'gray' ? 'grey' : id
    return {
      ...piece(id === 'black' ? asset : asset + '-' + id, name, type, [colour],
        cut + ' Baggy sleeves and raised, tone-on-tone lettering.'),
      signatureImage: baggyTopsPhoto, colour, tone, lettering
    }
  })
}))

const sweatPalette = blackShirts.map(({ id, tone }) => [id, id === 'gray' ? 'grey' : id, tone])
const denimPalette = [
  ['blue', 'blue', '#3e5674'],
  ['black', 'black', '#232328'],
  ['gray', 'gray', '#77787a'],
  ['faded-blue', 'faded blue', '#8da8bd'],
  ['faded-green', 'faded green', '#858c73']
]


export const signatureBottoms = [
  {
    name: 'Bottoms',
    image: bottomsOnModel, position: 'center',
    variants: sweatpants
  },
  ...[
    ['jorts', 'Jorts', 'Three-quarter-length baggy denim shorts.', denimPalette, 'left'],
    ['baggy-jeans', 'Baggy Jeans', 'Full-length denim with a roomy, wide leg.', denimPalette, 'center'],
    ['baggy-joggers', 'Baggy Joggers', 'Relaxed sweatpants with elastic cuffs.', sweatPalette, 'right']
  ].map(([id, name, description, palette, position]) => ({
    name, image: bottomFitsPhoto, position, previewPosition: position,
    variants: palette.map(([key, colour, tone]) => ({
      ...piece(id + '-' + key, name, id === 'baggy-joggers' ? 'Sweatpants' : 'Denim', [colour], description),
      signatureImage: bottomsProductSheet, colour, tone
    }))
  }))
]

export const signatureFootwear = [
  ['nb-1000', 'New Balance 1000', 'Sneakers', ['silver', 'grey'], 'A layered retro runner with a sculpted sole.'],
  ['nb-2000', 'New Balance ABZORB 2000', 'Sneakers', ['grey', 'white'], 'A chunky runner with visible segmented cushioning.'],
  ['adidas-superstar', 'Adidas Superstar', 'Sneakers', ['black', 'white'], 'Black leather with white stripes and a ribbed shell toe.'],
  ['timberland-premium', 'Timberland Premium 6-Inch Boots', 'Boots', ['tan'], 'Wheat nubuck boots with a padded collar and a lug sole.']
].map(args => piece(...args))

export const signaturePieces = [...signatureTops.flatMap(group => group.variants), ...signatureBottoms.flatMap(group => group.variants), ...signatureFootwear]
export const signatureFootwearKeys = ['airforce-black', 'airforce-white', 'triple-s', 'dior-jordan', 'knu-skool', 'converse-black']
