import { useEffect, useState } from 'react'
import { AIRPORTS } from './airports'
import { useAircraft, useWeather } from './hooks'
import Home from './components/Home'
import Flights from './components/Flights'
import Parking from './components/Parking'
import Shops from './components/Shops'
import Admin from './components/Admin'
import { Transport, Help } from './components/Info'

const PAGES = [['home', 'Home'], ['flights', 'Flights'], ['parking', 'Parking'], ['shops', 'Shops & dining'], ['transport', 'Getting here'], ['help', 'Help']]

function usePage() {
  const get = () => location.hash.slice(1) || 'home'
  const [page, setPage] = useState(get)
  useEffect(() => {
    const h = () => { setPage(get()); window.scrollTo(0, 0) }
    window.addEventListener('hashchange', h)
    return () => window.removeEventListener('hashchange', h)
  }, [])
  return page
}

export default function App() {
  const page = usePage()
  const [airport, setAirport] = useState(AIRPORTS[0])
  const [query, setQuery] = useState('')
  const air = useAircraft(airport)
  const wx = useWeather(airport)
  const airborne = air.list.filter((p) => !p.onGround).length

  return (
    <>
      <div className="util">
        <div className="wrap util-in">
          <label>Airport
            <select value={airport.iata} onChange={(e) => setAirport(AIRPORTS.find((a) => a.iata === e.target.value))}>
              {AIRPORTS.map((a) => <option key={a.iata} value={a.iata}>{a.city} ({a.iata})</option>)}
            </select>
          </label>
          <a href="#help">Contact and help</a>
        </div>
      </div>
      <header className="site">
        <div className="wrap site-in">
          <a href="#home" className="logo"><i>{airport.iata}</i><span>{airport.name}<small>Airport</small></span></a>
          <nav aria-label="Main">
            {PAGES.map(([id, label]) => <a key={id} href={`#${id}`} aria-current={page === id ? 'page' : undefined}>{label}</a>)}
          </nav>
        </div>
      </header>

      <main>
        {page === 'home' && <Home airport={airport} count={air.list.length} airborne={airborne} status={air.status} wx={wx} query={query} setQuery={setQuery} />}
        {page === 'flights' && <Flights airport={airport} {...air} query={query} setQuery={setQuery} />}
        {page === 'parking' && <Parking />}
        {page === 'shops' && <Shops />}
        {page === 'transport' && <Transport />}
        {page === 'help' && <Help />}
        {page === 'admin' && <Admin airport={airport} />}
      </main>

      <footer className="foot">
        <div className="wrap foot-in">
          <div><b>{airport.name} Airport</b><p>Student project. Aircraft data from the OpenSky Network, weather from Open-Meteo. Not for navigation.</p></div>
          <div><b>Travellers</b><a href="#flights">Flights</a><a href="#parking">Parking</a><a href="#transport">Getting here</a></div>
          <div><b>Airport</b><a href="#shops">Shops & dining</a><a href="#help">Help & FAQs</a><a href="#admin">Staff login</a></div>
        </div>
      </footer>
    </>
  )
}
