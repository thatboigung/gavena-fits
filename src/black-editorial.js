import denimAndSweatsPhoto from './assets/black-editorial/bottom-fits-denim-and-sweats.png'
import bottomFitsPhoto from './assets/black-editorial/bottom-fits.png'

const assets = import.meta.glob('./assets/black-editorial/*.webp', { eager: true, query: '?url', import: 'default' })
const photo = id => assets['./assets/black-editorial/' + id + '.webp']

export const blackHero = photo('hero')
export const blackEditorial = [{
  src: bottomFitsPhoto,
  alt: 'Three people in blue three-quarter jorts, faded green baggy jeans and black cuffed joggers',
  caption: 'Jorts, baggy jeans and joggers',
  link: '#/black?piece=signature-jorts-blue'
}, {
  src: denimAndSweatsPhoto,
  alt: 'Two people in faded blue baggy jeans and black open-hem sweatpants',
  caption: 'Faded denim and open-hem sweatpants',
  link: '#/black?piece=signature-sweatpants-black'
}, ...[
  ['all-black', 'Two people in black tees, black sweats and black sneakers walking in the city', 'After hours in all black', 'edition=black'],
  ['grey-white', 'Woman with a short afro in a white tee, grey wide-leg sweats and white sneakers', 'Coffee in WHYT and grey sweats', 'edition=white'],
  ['forest', 'Man seated in a matching forest-green hoodie and baggy sweats with silver runners', 'Matching forest-green sweats and New Balance 1000s', 'piece=signature-hoodie-green'],
  ['cobalt', 'Woman with cornrows in a cobalt tee and baggy blue sweatpants at a skatepark', 'Cobalt layers with ABZORB 2000s', 'edition=blue'],
  ['pink', 'Woman in a pink hoodie and matching sweats outside a record shop', 'Pink sweats and Triple S for a record-store stop', 'piece=signature-hoodie-pink'],
  ['sunflower', 'Man in a matching yellow tee and baggy yellow sweats at a bus stop', 'Sunflower yellow on the morning commute', 'edition=yellow'],
  ['purple', 'Two people at a gallery in oversized purple and maroon tees with baggy sweats', 'Gallery night in purple and maroon', 'edition=purple'],
  ['off-white', 'Woman in an off-white tee and dark green sweats on a weekend walk', 'Weekend walk in off-white and green', 'piece=signature-sweatpants-green']
].map(([id, alt, caption, query]) => ({ src: photo(id), alt, caption, link: '#/black?' + query }))]
