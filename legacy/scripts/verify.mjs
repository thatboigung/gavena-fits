import { accessSync } from 'node:fs'
import { spawnSync } from 'node:child_process'
import { catalog, openStore } from '../lib/store.mjs'
for (const part of ['server.mjs','lib/store.mjs','lib/views.mjs','../public/site.js']) {
  const result=spawnSync(process.execPath,['--check',part],{stdio:'inherit'})
  if (result.status!==0) process.exit(1)
}
for(const fit of catalog.fits) for(const asset of [fit.modelImagePath,...fit.pieces.map(p=>p.imagePath)]) accessSync('../public'+asset)
const db=openStore(':memory:')
db.close()
console.log('Source, media and schema checks passed.')
