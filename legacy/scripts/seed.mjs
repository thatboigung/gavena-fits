import { openStore } from '../lib/store.mjs'
const db = openStore(process.env.DB_PATH || '../.runtime/gavena.sqlite')
console.log(db.prepare('SELECT count(*) AS count FROM piece').get().count+' curated pieces available for setup')
db.close()
