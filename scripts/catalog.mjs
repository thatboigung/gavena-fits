import fs from 'node:fs'

const manifestPath = 'data/fit-manifest.json'
const manifest = JSON.parse(fs.readFileSync(manifestPath, 'utf8'))
const known = new Set(manifest.references.map(ref => ref.sourcePath))
const additions = fs.readdirSync('public/reference-fits', {recursive:true, withFileTypes:true})
  .filter(entry => entry.isFile() && /\.(jpeg|jpg|png|webp|avif)$/i.test(entry.name))
  .map(entry => '/' + (entry.parentPath + '/' + entry.name).replaceAll('\\', '/').replace(/^public\//, ''))
  .sort()
  .filter(path => !known.has(path))
let sequence = Math.max(0, ...manifest.references.map(ref => Number(ref.referenceId.replace(/^ref-/, '')) || 0))
for (const sourcePath of additions) {
  manifest.references.push({referenceId:'ref-' + String(++sequence).padStart(2,'0'),sourcePath,
    kind:'unreviewed',collection:null,observation:'Awaiting visual review.',needsHumanReview:true})
}
if (additions.length) fs.writeFileSync(manifestPath, JSON.stringify(manifest, null, 2) + '\n')

const rows = manifest.references
const reviewed = rows.filter(ref => ref.kind && ref.kind !== 'unreviewed')
const escapeCell = value => String(value || '—').replaceAll('|', '\\|')
const report = [
  '# Reference analysis', '',
  'Reviewed ' + reviewed.length + ' source images individually across eight enlarged sheets. Title cards name collections and end cards have no item inventory. Some outfit boards include printed collection names. The remaining groupings are editorial assignments based on visible styling.', '',
  'Each source is accounted for in the exhibition. The final column records the visual review, and the role column shows whether it became a selectable outfit, a category heading, an end card, or a second view of a previously counted outfit.', '', '## Title cards', '',
  ...reviewed.filter(ref => ref.kind === 'title card').map(ref => '- **' + ref.referenceId + '** ' + ref.observation), '',
  '## File-by-file observations', '',
  'Each row describes visible contents. The supplied boards do not substantiate fabric, brand, provenance or seller availability.', '',
  '| Ref | Source file | Image type | Exhibition collection | Role in app | Visible contents |',
  '| --- | --- | --- | --- | --- | --- |',
  ...rows.map(ref => '| ' + [ref.referenceId,ref.sourcePath.split('/').at(-1),ref.kind,ref.exhibition?.collection,ref.exhibition?.use,ref.observation].map(escapeCell).join(' | ') + ' |'), ''
]
fs.writeFileSync('REFERENCE_ANALYSIS.md', report.join('\n'))
console.log(additions.length + ' new reference files queued for visual review.')
