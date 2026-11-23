PRAGMA foreign_keys=ON;
PRAGMA journal_mode=WAL;
PRAGMA busy_timeout=5000;

CREATE TABLE IF NOT EXISTS piece (
  slug TEXT PRIMARY KEY,
  published INTEGER NOT NULL CHECK(published IN (0,1)),
  eligible INTEGER NOT NULL CHECK(eligible IN (0,1))
);
CREATE TABLE IF NOT EXISTS listing (
  ref TEXT PRIMARY KEY,
  piece TEXT NOT NULL REFERENCES piece(slug),
  price INTEGER NOT NULL CHECK(price>0),
  currency TEXT NOT NULL CHECK(currency IN ('USD','ZAR','BWP','ZMW')),
  phone TEXT NOT NULL,
  displayName TEXT NOT NULL,
  size TEXT NOT NULL,
  color TEXT NOT NULL,
  condition TEXT NOT NULL,
  location TEXT NOT NULL,
  description TEXT NOT NULL,
  availability TEXT NOT NULL,
  mime TEXT NOT NULL CHECK(mime IN ('image/jpeg','image/png')),
  photo BLOB NOT NULL,
  consent TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'pending' CHECK(status IN ('pending','approved','rejected','hidden','sold','expired')),
  created TEXT NOT NULL DEFAULT (datetime('now')),
  updated TEXT NOT NULL DEFAULT (datetime('now')),
  approved TEXT,
  expires TEXT
);
CREATE INDEX IF NOT EXISTS listing_visibility ON listing(status,piece,created);
CREATE TABLE IF NOT EXISTS report (
  id INTEGER PRIMARY KEY,
  ref TEXT NOT NULL REFERENCES listing(ref),
  reason TEXT NOT NULL,
  details TEXT NOT NULL,
  resolved INTEGER NOT NULL DEFAULT 0,
  created TEXT NOT NULL DEFAULT (datetime('now'))
);
CREATE TABLE IF NOT EXISTS event (
  id INTEGER PRIMARY KEY,
  ref TEXT NOT NULL REFERENCES listing(ref),
  action TEXT NOT NULL,
  note TEXT NOT NULL,
  actor TEXT NOT NULL DEFAULT 'curator',
  created TEXT NOT NULL DEFAULT (datetime('now'))
);
CREATE TABLE IF NOT EXISTS throttle (
  key TEXT NOT NULL,
  window INTEGER NOT NULL,
  count INTEGER NOT NULL,
  PRIMARY KEY(key,window)
);
PRAGMA user_version=1;