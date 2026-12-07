const express = require('express')
const cors = require('cors')
const crypto = require('crypto')
const fs = require('fs')
const path = require('path')

const clubs = require('./data/clubs')
const seedEvents = require('./data/events')
const outreach = require('./data/outreach')
const seedRegs = require('./data/registrations')

const PORT = process.env.PORT || 5000
const SECRET = process.env.SECRET || 'dev-secret-change-me'
const FILE = path.join(__dirname, 'data', 'store.json')

/* ── tiny JSON-file store (users + registrations) ── */
let db = { users: [], registrations: [...seedRegs] }
try { db = { ...db, ...JSON.parse(fs.readFileSync(FILE, 'utf8')) } } catch { /* first run */ }
const save = () => fs.writeFileSync(FILE, JSON.stringify(db, null, 2))

/* ── helpers ── */
const hash = (pw, salt = crypto.randomBytes(16).toString('hex')) => salt + ':' + crypto.scryptSync(pw, salt, 64).toString('hex')
const verify = (pw, stored) => {
  const [salt, h] = stored.split(':')
  return crypto.timingSafeEqual(Buffer.from(h, 'hex'), crypto.scryptSync(pw, salt, 64))
}
const sign = id => {
  const body = Buffer.from(JSON.stringify({ id, exp: Date.now() + 7 * 864e5 })).toString('base64url')
  return body + '.' + crypto.createHmac('sha256', SECRET).update(body).digest('base64url')
}
const readToken = t => {
  const [body, sig] = (t || '').split('.')
  if (!body || !sig) return null
  const ok = crypto.createHmac('sha256', SECRET).update(body).digest('base64url')
  if (sig.length !== ok.length || !crypto.timingSafeEqual(Buffer.from(sig), Buffer.from(ok))) return null
  const p = JSON.parse(Buffer.from(body, 'base64url').toString())
  return p.exp > Date.now() ? p.id : null
}
const pub = ({ password, ...u }) => u
const events = () => seedEvents.map(e => ({ ...e, currentRegistrations: e.currentRegistrations + db.registrations.filter(r => r.eventId === e.id).length }))

const auth = (req, res, next) => {
  const id = readToken((req.headers.authorization || '').replace('Bearer ', ''))
  const user = db.users.find(u => u.id === id)
  if (!user) return res.status(401).json({ error: 'Please sign in again' })
  req.user = user; next()
}

/* ── app ── */
const app = express()
app.use(cors())
app.use(express.json())

app.post('/api/auth/signup', (req, res) => {
  const { fn, ln = '', reg, ph, em, pass } = req.body || {}
  if (!fn || !reg || !ph || !em || !pass) return res.status(400).json({ error: 'Please fill in all fields' })
  if (!/^\d{10}$/.test(ph)) return res.status(400).json({ error: 'Enter a valid 10-digit phone number' })
  if (!/\S+@\S+\.\S+/.test(em)) return res.status(400).json({ error: 'Enter a valid email address' })
  if (pass.length < 6) return res.status(400).json({ error: 'Password must be at least 6 characters long' })
  if (db.users.some(u => u.regNo.toLowerCase() === reg.toLowerCase())) return res.status(409).json({ error: 'That registration number already has an account' })
  const user = { id: crypto.randomUUID(), name: fn + (ln ? ' ' + ln : ''), firstName: fn, regNo: reg, phone: ph, email: em, password: hash(pass) }
  db.users.push(user); save()
  res.status(201).json({ token: sign(user.id), user: pub(user) })
})

app.post('/api/auth/login', (req, res) => {
  const { reg, pass } = req.body || {}
  const user = db.users.find(u => u.regNo.toLowerCase() === String(reg || '').toLowerCase())
  if (!user || !verify(String(pass || ''), user.password)) return res.status(401).json({ error: "Credentials don't match — please sign up first" })
  res.json({ token: sign(user.id), user: pub(user) })
})

app.get('/api/auth/me', auth, (req, res) => res.json(pub(req.user)))

app.get('/api/clubs', (_req, res) => res.json(clubs.filter(c => c.isActive)))
app.get('/api/events', (_req, res) => res.json(events()))
app.get('/api/outhouse', (_req, res) => res.json(outreach))

app.get('/api/registrations', auth, (req, res) => res.json(db.registrations.filter(r => r.userId === req.user.id)))

app.post('/api/registrations', auth, (req, res) => {
  const ev = events().find(e => e.id === (req.body || {}).eventId)
  if (!ev) return res.status(404).json({ error: 'Event not found' })
  if (ev.status !== 'approved') return res.status(400).json({ error: 'This event is not open for registration' })
  if (db.registrations.some(r => r.userId === req.user.id && r.eventId === ev.id)) return res.status(409).json({ error: 'Already registered!' })
  if (ev.currentRegistrations >= ev.registrationLimit) return res.status(400).json({ error: 'This event is full' })
  db.registrations.push({ userId: req.user.id, eventId: ev.id, at: new Date().toISOString() }); save()
  res.status(201).json(events().find(e => e.id === ev.id))
})

app.listen(PORT, () => console.log(`CampusConnect API running on http://localhost:${PORT}`))
