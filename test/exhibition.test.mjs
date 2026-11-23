import { test } from 'node:test'
import assert from 'node:assert/strict'
import { existsSync, readFileSync } from 'node:fs'
import { matchingSellers } from '../src/seller-matches.mjs'
import { expandWardrobe } from '../src/wardrobe-expansion.mjs'
import { buildFemaleEdit } from '../src/female-edit.mjs'
import { bagProductKey, findBagProduct } from '../src/bag-product.mjs'
import { groupWeeklyStaples, planWardrobeWeeks } from '../src/wardrobe-planner.mjs'

const read = file => JSON.parse(readFileSync(new URL(file,import.meta.url),'utf8'))
const {collections}=read('../data/exhibition.json')
const {references}=read('../data/fit-manifest.json')
const looks=collections.flatMap(collection=>collection.looks)

test('every source has a role and every outfit source is selectable once',()=>{
  assert.equal(collections.length,12)
  assert.equal(looks.length,62)
  assert.equal(references.length,80)
  assert.equal(collections.find(group=>group.id==='jorts').looks.length,10)
  const used=new Map()
  for(const look of looks) for(const id of look.sourceReferences){
    assert.ok(!used.has(id),'duplicate look assignment for ref '+id)
    used.set(id,look.id)
  }
  for(const ref of references){
    assert.ok(existsSync(new URL('../public' + ref.sourcePath, import.meta.url)), ref.sourcePath)
    const number=Number(ref.referenceId.slice(4))
    if(ref.kind==='title card'||ref.kind==='end card'){
      assert.ok(!used.has(number))
      assert.equal(ref.exhibition.use,ref.kind==='title card'?'collection heading':'end card')
    } else {
      assert.equal(used.get(number),ref.exhibition.lookId)
      assert.ok(used.has(number),'missing reference '+number)
    }
  }
  for(const collection of collections){
    assert.ok(collection.looks.length)
    assert.ok(collection.categoryReferences.length)
  }
})

test('look and piece IDs are unique and each item has inventory metadata',()=>{
  assert.equal(new Set(looks.map(look=>look.id)).size,looks.length)
  const items=looks.flatMap(look=>look.pieces)
  assert.equal(new Set(items.map(piece=>piece.id)).size,items.length)
  assert.ok(items.every(piece=>piece.type && piece.shape && piece.colors.length && piece.name))
})

test('seller matches are scoped to available items with the selected piece ID',()=>{
  const items=[{id:'available',pieceId:'jorts-bottom',available:true},{id:'gone',pieceId:'jorts-bottom',available:false},{id:'other',pieceId:'jorts-shoes',available:true}]
  const sellers=[{catalogueUrl:'https://example.com/catalogue',items},{catalogueUrl:'javascript:alert(1)',items}]
  const result=matchingSellers(sellers,'jorts-bottom')
  assert.equal(result.length,1)
  assert.deepEqual(result[0].items.map(item=>item.id),['available'])
})


test('all full looks and individual items resolve to editorial artwork',()=>{
  for(const look of looks){
    const available=path=>existsSync(new URL('../public/exhibition/'+path+'.webp',import.meta.url))
    const model = mode => new URL('../src/assets/models/' + look.id + '-' + mode + '.png', import.meta.url)
    for (const mode of ['male', 'female']) {
      assert.ok(existsSync(model(mode)), look.id + ' is missing its ' + mode + ' model')
    }
    assert.ok(!readFileSync(model('male')).equals(readFileSync(model('female'))), look.id + ' uses the same image for both model views')
    for(const piece of look.pieces){
      const role=piece.id.slice(look.id.length+1)
      assert.ok(available(look.id+'/'+role)||available('items/'+(piece.artworkKey||piece.shape+'-'+piece.colors[0])),piece.id+' is missing its item image')
    }
  }
})

test('every outfit has dedicated transparent male and female mannequin art', () => {
  for (const look of looks) {
    for (const mode of ['male', 'female']) {
      const artwork = new URL('../src/assets/editorial/fit-' + look.id + '-' + mode + '.png', import.meta.url)
      assert.ok(existsSync(artwork), 'Missing mannequin render for ' + look.id + ' (' + mode + ')')
      const png = readFileSync(artwork)
      assert.equal(png[25], 6, 'Expected a PNG with an alpha channel for ' + look.id + ' (' + mode + ')')
    }
  }
})

test('each look has one chain and watch, with optional accessories curated by outfit', () => {
  const accentTypes = new Set(['Hats', 'Eyewear', 'Bags'])
  const accentLookIds = []
  for (const look of looks) {
    for (const shape of ['chain', 'watch']) {
      assert.equal(look.pieces.filter(piece => piece.shape === shape).length, 1, look.id + ' must have one ' + shape)
    }
    if (look.pieces.some(piece => accentTypes.has(piece.type))) accentLookIds.push(look.id)
  }
  assert.deepEqual(accentLookIds.sort(), ['look-33', 'look-39', 'look-5', 'look-66'])
  assert.equal(looks.filter(look => look.pieces.some(piece => piece.shape === 'bracelet')).length, 8)
})

test('the expanded wardrobe adds 15 distinct looks per category with matching artwork', () => {
  const expansion = read('../data/wardrobe-expansion.json')
  const expanded = expandWardrobe(collections, expansion)
  const ids = new Set(looks.map(look => look.id))
  const combinations = new Set()
  const footwearTypes = new Set(['Sneakers', 'Loafers', 'Boots', 'Slides', 'Clogs'])
  for (const [index, collection] of expanded.entries()) {
    const additions = collection.looks.slice(collections[index].looks.length)
    assert.equal(additions.length, 15, collection.id)
    for (const look of additions) {
      assert.ok(!ids.has(look.id), look.id)
      ids.add(look.id)
      const signature = look.pieces.map(piece => piece.sourcePieceId ?? piece.footwearKey ?? piece.shape).join('/')
      assert.ok(!combinations.has(signature), 'Duplicate outfit ' + look.id)
      combinations.add(signature)
      assert.equal(look.pieces.filter(piece => footwearTypes.has(piece.type)).length, 1, look.id)
      for (const mode of ['male', 'female']) {
        const image = new URL('../src/assets/editorial/fit-' + look.id + '-' + mode + '.png', import.meta.url)
        assert.ok(existsSync(image), 'Missing mannequin for ' + look.id + ' (' + mode + ')')
      }
      for (const piece of look.pieces) {
        if (piece.footwearKey) {
          const image = new URL('../src/assets/editorial/shoe-' + piece.footwearKey + '.png', import.meta.url)
          assert.ok(existsSync(image), piece.name)
        } else {
          const exact = piece.sourcePieceId?.slice(piece.sourceLookId.length + 1)
          const original = exact && existsSync(new URL('../public/exhibition/' + piece.sourceLookId + '/' + exact + '.webp', import.meta.url))
          const shared = existsSync(new URL('../public/exhibition/items/' + (piece.artworkKey || piece.shape + '-' + piece.colors[0]) + '.webp', import.meta.url))
          assert.ok(original || shared, piece.id + ' is missing item art')
        }
      }
    }
  }
  assert.equal(ids.size, 242)
  for (const shoe of Object.keys(expansion.footwear)) {
    assert.ok(expansion.outfits.some(outfit => outfit.shoe === shoe), 'Unused shoe ' + shoe)
  }
})

test('bag indicators recognize reused pieces and named shoes across outfit listings', () => {
  const wardrobe = expandWardrobe(collections, read('../data/wardrobe-expansion.json'))
  const byId = new Map(wardrobe.flatMap(group => group.looks.flatMap(look => look.pieces.map(piece => [piece.id, piece]))))
  const original = byId.get('clean-shoes')
  const reused = [...byId.values()].find(piece => piece.sourcePieceId === original.id)
  const legacyEntry = { id: original.id, qty: 1 }
  assert.strictEqual(findBagProduct([legacyEntry], reused, id => byId.get(id)), legacyEntry)
  assert.equal(findBagProduct([legacyEntry], byId.get('look-72-shoes'), id => byId.get(id)), undefined)

  const whiteAirForce = [...byId.values()].filter(piece => piece.footwearKey === 'airforce-white')
  const blackAirForce = [...byId.values()].find(piece => piece.footwearKey === 'airforce-black')
  const currentEntry = { id: whiteAirForce[0].id, productKey: bagProductKey(whiteAirForce[0]), qty: 1 }
  assert.strictEqual(findBagProduct([currentEntry], whiteAirForce[1], id => byId.get(id)), currentEntry)
  assert.equal(findBagProduct([currentEntry], blackAirForce, id => byId.get(id)), undefined)
})

test('the USD pricing draft covers every catalog item as a price or a sourcing quote', () => {
  const draft = read('../data/draft-pricing.json')
  const wardrobe = [...expandWardrobe(collections, read('../data/wardrobe-expansion.json')), ...buildFemaleEdit(read('../data/female-edit.json'))]
  assert.equal(draft.status, 'draft')
  assert.equal(draft.currency, 'USD')
  for (const piece of wardrobe.flatMap(group => group.looks.flatMap(look => look.pieces))) {
    const price = piece.footwearKey
      ? draft.byFootwear[piece.footwearKey]
      : draft.byShape[piece.shape] ?? draft.byType[piece.type]
    if (price === null) assert.ok(draft.quoteOnly[piece.footwearKey], piece.id)
    else assert.ok(Number.isInteger(price) && price > 0, piece.id)
  }
})

test('the Female edit has its own categories, mannequin renders and item art', () => {
  const female = buildFemaleEdit(read('../data/female-edit.json'))
  assert.equal(female.length, 8)
  assert.ok(['female-summer', 'female-church', 'female-girls-night'].every(id => female.some(group => group.id === id)))
  const femaleLooks = female.flatMap(group => {
    assert.equal(group.audience, 'female')
    assert.equal(group.looks.length, 10, group.id)
    return group.looks
  })
  assert.equal(new Set(femaleLooks.map(look => look.id)).size, 80)
  const outfits = new Set()
  const inventoryIds = new Set()
  for (const look of femaleLooks) {
    assert.equal(look.femaleOnly, true)
    assert.ok(existsSync(new URL('../src/assets/editorial/fit-' + look.id + '-female.png', import.meta.url)), look.id)
    const combination = look.pieces.flatMap(piece => piece.femaleItemKey ? [piece.femaleItemKey] : []).sort().join('/')
    assert.ok(!outfits.has(combination), 'Duplicate outfit ' + look.id)
    outfits.add(combination)
    for (const piece of look.pieces) {
      assert.ok(!inventoryIds.has(piece.id), piece.id)
      inventoryIds.add(piece.id)
      const image = piece.femaleItemKey
        ? new URL('../src/assets/editorial/female-piece-' + piece.femaleItemKey + '.png', import.meta.url)
        : new URL('../public/exhibition/items/' + piece.artworkKey + '.webp', import.meta.url)
      assert.ok(existsSync(image), piece.id)
    }
  }
  const repeatedSneakers = femaleLooks.flatMap(look => look.pieces).filter(piece => piece.femaleItemKey === 'cream-sneakers')
  assert.ok(repeatedSneakers.length > 1)
  assert.equal(bagProductKey(repeatedSneakers[0]), bagProductKey(repeatedSneakers[1]))
  for (const key of ['white-crop', 'denim-short-shorts', 'tennis-skirt', 'denim-mini', 'black-short-dress', 'pink-runners', 'flare-leggings']) {
    assert.ok(femaleLooks.some(look => look.pieces.some(piece => piece.femaleItemKey === key)), key)
  }
})

test('weekly alternatives change outfit plans and group their staples by garment type', () => {
  const catalog = [
    ...expandWardrobe(collections, read('../data/wardrobe-expansion.json')),
    ...buildFemaleEdit(read('../data/female-edit.json'))
  ].flatMap(collection => collection.looks.map(look => ({ ...look, collection })))
  const inventory = catalog.flatMap(look => look.pieces.map(piece => ({ ...piece, look })))
  for (const audience of ['male', 'female']) {
    const plans = planWardrobeWeeks(catalog, audience, () => .37)
    assert.equal(plans.length, 6)
    assert.equal(new Set(plans.map(plan => plan.week.map(day => day.look.id).join('/'))).size, plans.length)
    for (const { week } of plans) {
      assert.deepEqual(week.map(day => day.name), ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'])
      assert.equal(new Set(week.map(day => day.look.id)).size, 7)
      if (audience === 'female') {
        assert.ok(week.some(day => day.look.femaleOnly))
        assert.ok(week.some(day => !day.look.femaleOnly))
      } else {
        assert.ok(week.every(day => !day.look.femaleOnly))
      }
      const dailyPieces = week.map(day => day.look.pieces)
      const groups = groupWeeklyStaples(dailyPieces, inventory, audience)
      const weeklyKeys = new Set(dailyPieces.flat().map(bagProductKey))
      const groupedKeys = groups.flatMap(group => group.pieces.map(bagProductKey))
      assert.equal(new Set(groupedKeys).size, groupedKeys.length)
      assert.deepEqual(new Set(groupedKeys), weeklyKeys)
      const tees = groups.find(group => group.name === 'T-shirts')
      assert.deepEqual(tees.essentials.flatMap(piece => piece.colors).sort(), ['black', 'white'])
      assert.ok(groups.some(group => group.alternatives.length))
      const reservedKeys = new Set([...weeklyKeys, ...tees.essentials.map(bagProductKey)])
      for (const group of groups) {
        assert.ok(group.pieces.every(piece => piece.type === group.name))
        for (const alternative of group.alternatives) {
          assert.equal(alternative.type, group.name)
          if (audience === 'male') assert.ok(!alternative.look.femaleOnly)
          assert.ok(!reservedKeys.has(bagProductKey(alternative)))
        }
      }
    }
  }
})
