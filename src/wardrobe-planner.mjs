import { bagProductKey } from './bag-product.mjs'

const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday']

const moods = {
  work: { shared: ['clean', 'black-trousers'], female: ['female-work'] },
  casual: { shared: ['casual', 'plain'], female: ['female-casual'] },
  active: { shared: ['sweats', 'jersey'], female: ['female-lounge', 'female-casual'] },
  polished: { shared: ['minimal', 'polo', 'clean'], female: ['female-minimal', 'female-work'] },
  evening: { shared: ['date', 'black-trousers'], female: ['female-girls-night', 'female-date'] },
  weekend: { shared: ['jorts', 'clean-outfits'], female: ['female-summer', 'female-date'] },
  sunday: { shared: ['clean-outfits', 'minimal'], female: ['female-church'] },
  lounge: { shared: ['lounge', 'sweats'], female: ['female-lounge'] }
}

const weekStyles = [
  { id: 'everyday', name: 'Everyday week', days: [
    ['Work day', 'work'], ['Coffee and errands', 'casual'], ['A day on the move', 'active'],
    ['Lunch in town', 'polished'], ['An evening out', 'evening'], ['Weekend plans', 'weekend'], ['Sunday get-together', 'sunday']
  ] },
  { id: 'workweek', name: 'The workweek', days: [
    ['First meeting', 'work'], ['Office layers', 'work'], ['Lunch meeting', 'polished'],
    ['Presentation day', 'work'], ['Desk to dinner', 'evening'], ['Saturday brunch', 'casual'], ['Sunday plans', 'sunday']
  ] },
  { id: 'active', name: 'On the move', days: [
    ['Morning walk', 'active'], ['Errands around town', 'casual'], ['Easy training day', 'active'],
    ['Casual lunch', 'weekend'], ['After a busy day', 'lounge'], ['Game day', 'active'], ['Slow Sunday', 'lounge']
  ] },
  { id: 'weekends', name: 'Off-duty week', days: [
    ['Relaxed Monday', 'lounge'], ['Coffee run', 'casual'], ['Market day', 'weekend'],
    ['Neighbourhood lunch', 'casual'], ['Friends after work', 'weekend'], ['Out in the sun', 'weekend'], ['Family lunch', 'sunday']
  ] },
  { id: 'evenings', name: 'After hours', days: [
    ['Dinner reservation', 'evening'], ['Gallery visit', 'polished'], ['Midweek meetup', 'casual'],
    ['Evening drinks', 'evening'], ['Night out', 'evening'], ['Celebration', 'evening'], ['Sunday lunch', 'sunday']
  ] },
  { id: 'travel', name: 'Away for the week', days: [
    ['Travel day', 'lounge'], ['Explore the city', 'casual'], ['Day trip', 'active'],
    ['Warm-weather walk', 'weekend'], ['Dinner away', 'evening'], ['Sightseeing', 'weekend'], ['Journey home', 'lounge']
  ] }
]

function chooseRandom(items, random) {
  return items[Math.floor(random() * items.length)]
}

export function planWardrobeWeeks(looks, audience, random = Math.random) {
  const female = audience === 'female'
  const eligible = looks.filter(look => female || !look.femaleOnly)
  const used = new Set()

  return weekStyles.map((style, weekIndex) => {
    const chosen = new Set()
    const week = style.days.map(([occasion, mood], dayIndex) => {
      const available = eligible.filter(look => !chosen.has(look.id))
      const prefersFemale = female && (weekIndex + dayIndex) % 2 === 0
      const pools = moods[mood]
      const preferred = available.filter(look => (
        Boolean(look.femaleOnly) === prefersFemale && pools[prefersFemale ? 'female' : 'shared'].includes(look.collection.id)
      ))
      const related = available.filter(look => pools[look.femaleOnly ? 'female' : 'shared'].includes(look.collection.id))
      const candidates = [preferred.filter(look => !used.has(look.id)), related.filter(look => !used.has(look.id)),
        preferred, related, available.filter(look => !used.has(look.id)), available].find(pool => pool.length) ?? []
      const look = chooseRandom(candidates, random)
      if (look) {
        chosen.add(look.id)
        used.add(look.id)
      }
      return { name: days[dayIndex], short: days[dayIndex].slice(0, 3), occasion, look }
    }).filter(day => day.look)
    return { id: style.id, name: style.name, week }
  })
}

export function groupWeeklyStaples(week, catalogPieces, audience) {
  const groups = new Map()
  const weeklyKeys = new Set()
  const available = catalogPieces.filter(piece => audience === 'female' || !piece.look.femaleOnly)

  function groupFor(type) {
    if (!groups.has(type)) groups.set(type, { name: type, pieces: [], essentials: [], alternatives: [] })
    return groups.get(type)
  }

  for (const id of ['look-39-top', 'look-29-top']) {
    const tee = available.find(piece => piece.id === id)
    if (tee) groupFor(tee.type).essentials.push(tee)
  }
  for (const piece of week.flat()) {
    const key = bagProductKey(piece)
    if (weeklyKeys.has(key)) continue
    weeklyKeys.add(key)
    groupFor(piece.type).pieces.push(piece)
  }

  const seen = new Set([...weeklyKeys, ...[...groups.values()].flatMap(group => group.essentials.map(bagProductKey))])
  for (const piece of available) {
    const group = groups.get(piece.type)
    if (!group || group.alternatives.length >= 4) continue
    const key = bagProductKey(piece)
    if (seen.has(key)) continue
    seen.add(key)
    group.alternatives.push(piece)
  }

  return [...groups.values()]
}
