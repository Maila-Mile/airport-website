import { useState } from 'react'
import { useStore, STATUSES, SEED_FLIGHTS, SEED_NOTICES } from '../store'

// Demo login only. Anything in a browser app can be read by visitors, so this is not real security.
const USER = 'admin', PASS = 'admin123'

export default function Admin({ airport }) {
  const [authed, setAuthed] = useState(() => sessionStorage.getItem('admin') === '1')
  if (!authed) return <Login onOk={() => { sessionStorage.setItem('admin', '1'); setAuthed(true) }} />
  return <Panel airport={airport} onOut={() => { sessionStorage.removeItem('admin'); setAuthed(false) }} />
}

function Login({ onOk }) {
  const [u, setU] = useState('')
  const [p, setP] = useState('')
  const [err, setErr] = useState('')
  const submit = (e) => { e.preventDefault(); u === USER && p === PASS ? onOk() : setErr('Wrong username or password.') }
  return (
    <div className="wrap page">
      <form className="panel login" onSubmit={submit}>
        <h1>Staff login</h1>
        <label className="field">Username<input value={u} onChange={(e) => setU(e.target.value)} autoComplete="username" /></label>
        <label className="field">Password<input type="password" value={p} onChange={(e) => setP(e.target.value)} autoComplete="current-password" /></label>
        {err && <p className="err" role="alert">{err}</p>}
        <button className="btn" type="submit">Log in</button>
        <p className="muted small">Demo account: admin / admin123</p>
      </form>
    </div>
  )
}

const pill = (s) => `pill ${s.replace(' ', '')}`

function Panel({ airport, onOut }) {
  const [tab, setTab] = useState('dash')
  const [flights, setFlights] = useStore('flights', SEED_FLIGHTS)
  const [notices, setNotices] = useStore('notices', SEED_NOTICES)
  const mine = flights.filter((f) => f.iata === airport.iata).sort((a, b) => a.time.localeCompare(b.time))

  return (
    <div className="wrap page">
      <div className="admin-bar">
        <h1>Admin: {airport.name}</h1>
        <button className="btn ghost" onClick={onOut}>Log out</button>
      </div>
      <div className="tabs" role="tablist">
        {[['dash', 'Dashboard'], ['flights', 'Flights'], ['notices', 'Notices']].map(([id, l]) => (
          <button key={id} role="tab" aria-selected={tab === id} onClick={() => setTab(id)}>{l}</button>
        ))}
      </div>
      <div className="admin-body">
        {tab === 'dash' && <Dash mine={mine} notices={notices} />}
        {tab === 'flights' && <FlightsAdmin airport={airport} mine={mine} flights={flights} setFlights={setFlights} />}
        {tab === 'notices' && <NoticesAdmin notices={notices} setNotices={setNotices} />}
      </div>
    </div>
  )
}

function Dash({ mine, notices }) {
  const count = (s) => mine.filter((f) => f.status === s).length
  return (
    <div className="stat-grid">
      <div className="panel"><b className="big">{mine.length}</b>Scheduled flights</div>
      <div className="panel"><b className="big">{count('Delayed')}</b>Delayed</div>
      <div className="panel"><b className="big">{count('Cancelled')}</b>Cancelled</div>
      <div className="panel"><b className="big">{notices.length}</b>Public notices</div>
    </div>
  )
}

const EMPTY = { flight: '', city: '', type: 'Departure', time: '', gate: '', status: 'On time' }

function FlightsAdmin({ airport, mine, flights, setFlights }) {
  const [form, setForm] = useState(EMPTY)
  const [editId, setEditId] = useState(null)
  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value })

  const save = (e) => {
    e.preventDefault()
    setFlights(editId
      ? flights.map((f) => (f.id === editId ? { ...f, ...form } : f))
      : [...flights, { ...form, id: Date.now(), iata: airport.iata }])
    setForm(EMPTY); setEditId(null)
  }
  const edit = (f) => { setEditId(f.id); setForm({ flight: f.flight, city: f.city, type: f.type, time: f.time, gate: f.gate, status: f.status }) }
  const del = (f) => window.confirm(`Delete ${f.flight}?`) && setFlights(flights.filter((x) => x.id !== f.id))

  return (
    <>
      <form className="panel aform" onSubmit={save}>
        <h2>{editId ? 'Edit flight' : 'Add a flight'}</h2>
        <div className="aform-grid">
          <label className="field">Flight<input required value={form.flight} onChange={set('flight')} placeholder="KB 214" /></label>
          <label className="field">City<input required value={form.city} onChange={set('city')} placeholder="Lisbon" /></label>
          <label className="field">Type<select value={form.type} onChange={set('type')}><option>Departure</option><option>Arrival</option></select></label>
          <label className="field">Time<input required type="time" value={form.time} onChange={set('time')} /></label>
          <label className="field">Gate<input required value={form.gate} onChange={set('gate')} placeholder="B12" /></label>
          <label className="field">Status<select value={form.status} onChange={set('status')}>{STATUSES.map((s) => <option key={s}>{s}</option>)}</select></label>
        </div>
        <button className="btn" type="submit">{editId ? 'Save changes' : 'Add flight'}</button>
        {editId && <button type="button" className="btn ghost" onClick={() => { setEditId(null); setForm(EMPTY) }}>Cancel</button>}
      </form>

      <div className="scroll">
        <table>
          <thead><tr><th>Time</th><th>Flight</th><th>City</th><th>Type</th><th>Gate</th><th>Status</th><th>Actions</th></tr></thead>
          <tbody>
            {mine.length === 0 && <tr><td colSpan="7" className="none">No flights for {airport.iata} yet. Add one above.</td></tr>}
            {mine.map((f) => (
              <tr key={f.id}>
                <td>{f.time}</td><td><b>{f.flight}</b></td><td>{f.city}</td><td>{f.type}</td><td>{f.gate}</td>
                <td><span className={pill(f.status)}>{f.status}</span></td>
                <td className="acts"><button className="link" onClick={() => edit(f)}>Edit</button><button className="link danger" onClick={() => del(f)}>Delete</button></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  )
}

function NoticesAdmin({ notices, setNotices }) {
  const [title, setTitle] = useState('')
  const [text, setText] = useState('')
  const add = (e) => { e.preventDefault(); setNotices([...notices, { id: Date.now(), title, text }]); setTitle(''); setText('') }
  return (
    <>
      <form className="panel aform" onSubmit={add}>
        <h2>Add a public notice</h2>
        <label className="field">Title<input required value={title} onChange={(e) => setTitle(e.target.value)} /></label>
        <label className="field wide">Message<input required value={text} onChange={(e) => setText(e.target.value)} /></label>
        <button className="btn" type="submit">Publish notice</button>
      </form>
      {notices.length === 0 && <p className="none">No notices. Visitors will see none on the home page.</p>}
      {notices.map((n) => (
        <div key={n.id} className="panel notice-row">
          <div><b>{n.title}</b><p className="muted">{n.text}</p></div>
          <button className="link danger" onClick={() => setNotices(notices.filter((x) => x.id !== n.id))}>Delete</button>
        </div>
      ))}
    </>
  )
}
