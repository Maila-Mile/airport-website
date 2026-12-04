import Weather from './Weather'
import { useStore, SEED_NOTICES } from '../store'

const TILES = [
  ['flights', 'Flights', 'Live arrivals, departures and radar'],
  ['parking', 'Parking', 'Compare car parks and price your stay'],
  ['shops', 'Shops & dining', 'Find food, shops and services'],
  ['transport', 'Getting here', 'Train, bus, taxi and drop-off'],
  ['help', 'Help & FAQs', 'Security, baggage and assistance'],
]

export default function Home({ airport, count, airborne, status, wx, query, setQuery }) {
  const [notices] = useStore('notices', SEED_NOTICES)
  const go = (e) => { e.preventDefault(); location.hash = 'flights' }
  return (
    <>
      <section className="hero">
        <div className="wrap hero-in">
          <div>
            <h1>Welcome to {airport.name} Airport</h1>
            <p>{airport.city} · {airport.iata}. Check flights, plan your journey and find what you need before you travel.</p>
          </div>
          <form className="finder" onSubmit={go}>
            <h2>Find a flight</h2>
            <label htmlFor="fq">Callsign or country</label>
            <input id="fq" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="For example BAW214" />
            <button className="btn" type="submit">Search flights</button>
          </form>
        </div>
      </section>

      <div className="wrap">
        <section className="tiles" aria-label="Quick links">
          {TILES.map(([id, t, d]) => (
            <a key={id} href={`#${id}`} className="tile"><b>{t}</b><span>{d}</span></a>
          ))}
        </section>

        <section className="panel">
          <h2>Airport conditions now</h2>
          <p className="muted">
            {status === 'loading' ? 'Updating traffic…' : `${count} aircraft within 130 km, ${airborne} in the air.`}
          </p>
          <Weather wx={wx} />
        </section>

        <section className="notices">
          <h2>Travel notices</h2>
          <ul>
            {notices.map((n) => <li key={n.id}><b>{n.title}.</b> {n.text}</li>)}
          </ul>
        </section>
      </div>
    </>
  )
}
