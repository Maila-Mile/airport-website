import { useMemo, useState } from 'react'
import Radar from './Radar'
import { distanceKm } from '../api'
import { feet, movement } from '../utils'
import { useStore, SEED_FLIGHTS } from '../store'

const TABS = [['all', 'All traffic'], ['Arriving', 'Arriving'], ['Departing', 'Departing']]

export default function Flights({ airport, list, status, note, updated, refresh, query, setQuery }) {
  const [tab, setTab] = useState('all')
  const [selId, setSelId] = useState(null)
  const [sched] = useStore('flights', SEED_FLIGHTS)
  const mine = sched.filter((f) => f.iata === airport.iata).sort((a, b) => a.time.localeCompare(b.time))

  const rows = useMemo(() => {
    const t = query.trim().toLowerCase()
    return list
      .map((p) => ({ ...p, km: Math.round(distanceKm(airport, p).km), move: movement(p) }))
      .filter((p) => (tab === 'all' || p.move === tab) && (!t || p.callsign.toLowerCase().includes(t) || p.country.toLowerCase().includes(t)))
      .sort((a, b) => a.km - b.km)
  }, [list, airport, tab, query])
  const sel = rows.find((p) => p.id === selId) || list.find((p) => p.id === selId)

  return (
    <div className="wrap page">
      <h1>Flights at {airport.name}</h1>
      <p className="status">
        {status === 'live' && <b className="ok">Live data</b>}
        {status === 'loading' && <b>Updating…</b>}
        {status === 'demo' && <b className="warn">Sample data: {note}</b>}
        {updated && <span> Last updated {updated.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}. </span>}
        <button className="link" onClick={refresh}>Refresh now</button>
      </p>

      <h2>Scheduled flights</h2>
      <div className="scroll">
        <table>
          <thead><tr><th>Time</th><th>Flight</th><th>City</th><th>Type</th><th>Gate</th><th>Status</th></tr></thead>
          <tbody>
            {mine.length === 0 && <tr><td colSpan="6" className="none">No scheduled flights for {airport.iata} yet.</td></tr>}
            {mine.map((f) => (
              <tr key={f.id}><td><b>{f.time}</b></td><td>{f.flight}</td><td>{f.city}</td><td>{f.type}</td><td>{f.gate}</td><td><span className={`pill ${f.status.replace(' ', '')}`}>{f.status}</span></td></tr>
            ))}
          </tbody>
        </table>
      </div>

      <h2 className="sec">Live traffic nearby</h2>
      <div className="tools">
        <div className="tabs" role="tablist">
          {TABS.map(([id, label]) => (
            <button key={id} role="tab" aria-selected={tab === id} onClick={() => setTab(id)}>{label}</button>
          ))}
        </div>
        <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search callsign or country" aria-label="Search flights" />
      </div>

      <div className="scroll">
        <table>
          <thead><tr><th>Callsign</th><th>Country</th><th>Status</th><th>Altitude</th><th>Speed</th><th>Distance</th></tr></thead>
          <tbody>
            {rows.length === 0 && <tr><td colSpan="6" className="none">No flights match. Clear the search or choose All traffic.</td></tr>}
            {rows.map((p) => (
              <tr key={p.id} className={p.id === selId ? 'on' : ''} onClick={() => setSelId(p.id)} tabIndex="0" onKeyDown={(e) => e.key === 'Enter' && setSelId(p.id)}>
                <td><b>{p.callsign}</b></td><td>{p.country}</td><td><span className={`pill ${p.move.replace(' ', '')}`}>{p.move}</span></td>
                <td>{p.onGround ? '—' : `${feet(p.altM)} ft`}</td><td>{p.speedKt} kt</td><td>{p.km} km</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="muted small">Arriving and departing are worked out from each aircraft’s climb or descent, not from airline schedules.</p>

      <h2 className="sec">Live radar</h2>
      <div className="radar-grid">
        <div className="panel"><Radar airport={airport} aircraft={list} selectedId={selId} onSelect={setSelId} /></div>
        <div className="panel">
          {sel ? (
            <>
              <h3>{sel.callsign}</h3>
              <p className="muted">{sel.country}</p>
              <dl>
                <div><dt>Status</dt><dd>{movement(sel)}</dd></div>
                <div><dt>Altitude</dt><dd>{feet(sel.altM)} ft</dd></div>
                <div><dt>Speed</dt><dd>{sel.speedKt} kt</dd></div>
                <div><dt>Heading</dt><dd>{Math.round(sel.heading)}°</dd></div>
              </dl>
            </>
          ) : <p className="muted">Select a flight in the table or on the radar to see its details.</p>}
          <p className="legend"><i className="d low" />Below 3,000 m <i className="d high" />Above 3,000 m <i className="d ground" />On ground</p>
        </div>
      </div>
    </div>
  )
}
