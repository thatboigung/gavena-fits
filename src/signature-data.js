import { blackShirts } from './black-data.js'

const artwork = import.meta.glob('./assets/signature/*.webp', { eager: true, query: '?url', import: 'default' })

const piece = (asset, name, type, colors, description) => ({
  id: 'signature-' + asset, name, type, colors, description,
  look: { name: 'Gavena Signature' },
  signatureImage: artwork['./assets/signature/' + asset + '.webp']
})

export const signatureSweats = [
  ['hoodie', 'Plain Oversized Hoodie', 'Hoodies', 'black', 'Dropped shoulders, a roomy hood and a kangaroo pocket.'],
  ['sweatpants', 'Plain Baggy Sweatpants', 'Sweatpants', 'gray', 'A wide leg with open hems and a soft elastic waist.']
].map(([asset, name, type, defaultColour, description]) => ({
  name,
  variants: blackShirts.map(({ id }) => {
    const colour = id === 'gray' ? 'grey' : id
    return {
      ...piece(id === defaultColour ? asset : asset + '-' + id, name, type, [colour], description),
      colour
    }
  })
}))

export const signatureFootwear = [
  ['nb-1000', 'New Balance 1000', 'Sneakers', ['silver', 'grey'], 'A layered retro runner with a sculpted sole.'],
  ['nb-2000', 'New Balance ABZORB 2000', 'Sneakers', ['grey', 'white'], 'A chunky runner with visible segmented cushioning.'],
  ['adidas-superstar', 'Adidas Superstar', 'Sneakers', ['black', 'white'], 'Black leather with white stripes and a ribbed shell toe.'],
  ['timberland-premium', 'Timberland Premium 6-Inch Boots', 'Boots', ['tan'], 'Wheat nubuck boots with a padded collar and a lug sole.']
].map(args => piece(...args))

export const signaturePieces = [...signatureSweats.flatMap(group => group.variants), ...signatureFootwear]
export const signatureFootwearKeys = ['airforce-black', 'airforce-white', 'triple-s', 'dior-jordan', 'knu-skool', 'converse-black']
