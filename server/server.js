// Backend: REST-API mit Express und SQLite
// starten mit: npm run server  ->  http://localhost:3000/devices
import express from 'express'
import { DatabaseSync } from 'node:sqlite'

const app = express()
const PORT = 3000

// ---------- Datenbank ----------

// Datenbank-Datei öffnen (wird automatisch angelegt, wenn es sie noch nicht gibt)
const db = new DatabaseSync('server/devices.db')

// Tabelle anlegen, falls es sie noch nicht gibt
db.exec(`
  CREATE TABLE IF NOT EXISTS devices (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    category TEXT NOT NULL,
    location TEXT NOT NULL,
    serialNumber TEXT NOT NULL,
    status TEXT NOT NULL,
    purchaseDate TEXT NOT NULL
  )
`)

// Beispieldaten einfügen, wenn die Tabelle noch leer ist
const count = db.prepare('SELECT COUNT(*) AS anzahl FROM devices').get().anzahl

if (count === 0) {
  const insert = db.prepare(
    'INSERT INTO devices (name, category, location, serialNumber, status, purchaseDate) VALUES (?, ?, ?, ?, ?, ?)',
  )
  insert.run('Lenovo ThinkPad T14', 'Laptop', 'Raum 204', 'PF3K9A21', 'aktiv', '2023-09-01')
  insert.run('Dell P2422H', 'Monitor', 'Raum 204', 'CN0D2X44', 'aktiv', '2022-03-15')
  insert.run('Epson EB-W49', 'Beamer', 'Raum 110', 'X4LF120093', 'defekt', '2020-10-05')
  insert.run('HP LaserJet Pro M404', 'Drucker', 'Sekretariat', 'PHBQ7K1123', 'aktiv', '2021-01-20')
  insert.run('Cisco Catalyst 2960', 'Netzwerk', 'Serverraum', 'FOC1932X0AB', 'aktiv', '2019-06-12')
  insert.run('Acer TravelMate P2', 'Laptop', 'Lager', 'NXVLFEG001', 'ausgemustert', '2017-09-01')
}

// die id als Text zurückgeben, so wie das Frontend sie erwartet
const toDevice = (row) => ({ ...row, id: String(row.id) })

// ---------- Einstellungen ----------

// Body von Anfragen als JSON lesen (req.body)
app.use(express.json())

// CORS: die Vue-App läuft auf Port 5173 und darf trotzdem auf Port 3000 zugreifen
app.use((req, res, next) => {
  res.header('Access-Control-Allow-Origin', '*')
  res.header('Access-Control-Allow-Headers', 'Content-Type')
  res.header('Access-Control-Allow-Methods', 'GET, POST, PUT, PATCH, DELETE')
  // der Browser fragt vor PUT/PATCH/DELETE kurz nach (OPTIONS), darauf nur OK schicken
  if (req.method === 'OPTIONS') {
    return res.sendStatus(204)
  }
  next()
})

// ---------- Routen (REST-API) ----------

// GET: alle Geräte
app.get('/devices', (req, res) => {
  const rows = db.prepare('SELECT * FROM devices ORDER BY id').all()
  res.json(rows.map(toDevice))
})

// GET: ein Gerät
app.get('/devices/:id', (req, res) => {
  const row = db.prepare('SELECT * FROM devices WHERE id = ?').get(req.params.id)

  if (!row) {
    return res.status(404).json({ error: 'Gerät nicht gefunden' })
  }
  res.json(toDevice(row))
})

// POST: neues Gerät anlegen
app.post('/devices', (req, res) => {
  const d = req.body
  const result = db
    .prepare(
      'INSERT INTO devices (name, category, location, serialNumber, status, purchaseDate) VALUES (?, ?, ?, ?, ?, ?)',
    )
    .run(d.name, d.category, d.location, d.serialNumber, d.status, d.purchaseDate)

  // das neue Gerät mit der neuen id zurückschicken
  const row = db.prepare('SELECT * FROM devices WHERE id = ?').get(result.lastInsertRowid)
  res.status(201).json(toDevice(row))
})

// PUT: Gerät komplett ändern
app.put('/devices/:id', (req, res) => {
  const d = req.body
  const result = db
    .prepare(
      'UPDATE devices SET name = ?, category = ?, location = ?, serialNumber = ?, status = ?, purchaseDate = ? WHERE id = ?',
    )
    .run(d.name, d.category, d.location, d.serialNumber, d.status, d.purchaseDate, req.params.id)

  // changes = Anzahl geänderter Zeilen, 0 heißt: id gibt es nicht
  if (result.changes === 0) {
    return res.status(404).json({ error: 'Gerät nicht gefunden' })
  }
  const row = db.prepare('SELECT * FROM devices WHERE id = ?').get(req.params.id)
  res.json(toDevice(row))
})

// PATCH: nur den Status ändern
app.patch('/devices/:id', (req, res) => {
  const result = db
    .prepare('UPDATE devices SET status = ? WHERE id = ?')
    .run(req.body.status, req.params.id)

  if (result.changes === 0) {
    return res.status(404).json({ error: 'Gerät nicht gefunden' })
  }
  const row = db.prepare('SELECT * FROM devices WHERE id = ?').get(req.params.id)
  res.json(toDevice(row))
})

// DELETE: Gerät löschen
app.delete('/devices/:id', (req, res) => {
  const result = db.prepare('DELETE FROM devices WHERE id = ?').run(req.params.id)

  if (result.changes === 0) {
    return res.status(404).json({ error: 'Gerät nicht gefunden' })
  }
  res.sendStatus(204)
})

// Server starten
app.listen(PORT, () => {
  console.log(`Server läuft auf http://localhost:${PORT}/devices`)
})
