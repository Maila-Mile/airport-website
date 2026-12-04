import { useState } from 'react'

const VENUES = [
  { name: 'Terminal Roast', cat: 'Food', term: 1, hours: '05:00–22:00' },
  { name: 'Runway Kitchen', cat: 'Food', term: 2, hours: '06:00–23:00' },
  { name: 'Gate Grill', cat: 'Food', term: 3, hours: '24 hours' },
  { name: 'Duty Free World', cat: 'Shops', term: 1, hours: '06:00–23:00' },
  { name: 'Travel Essentials', cat: 'Shops', term: 2, hours: '05:00–22:00' },
  { name: 'Book & Bag', cat: 'Shops', term: 3, hours: '07:00–21:00' },
  { name: 'Currency Exchange', cat: 'Services', term: 1, hours: '06:00–22:00' },
  { name: 'Pharmacy', cat: 'Services', term: 2, hours: '07:00–21:00' },
  { name: 'Quiet Room', cat: 'Services', term: 2, hours: '24 hours' },
  { name: 'Lost Property', cat: 'Services', term: 1, hours: '06:00–22:00' },
]

export default function Shops() {
  const [cat, setCat] = useState('All')
  const [q, setQ] = useState('')
  const rows = VENUES.filter((v) => (cat === 'All' || v.cat === cat) && v.name.toLowerCase().includes(q.trim().toLowerCase()))
  return (
    <div className="wrap page">
      <h1>Shops, dining and services</h1>
      <div className="tools">
        <div className="tabs">
          {['All', 'Food', 'Shops', 'Services'].map((c) => <button key={c} aria-selected={cat === c} onClick={() => setCat(c)}>{c}</button>)}
        </div>
        <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search by name" aria-label="Search venues" />
      </div>
      <div className="cards">
        {rows.length === 0 && <p className="none">Nothing matches that search.</p>}
        {rows.map((v) => (
          <div key={v.name} className="panel"><h3>{v.name}</h3><p className="muted">{v.cat} · Terminal {v.term}</p><p>Open {v.hours}</p></div>
        ))}
      </div>
    </div>
  )
}
