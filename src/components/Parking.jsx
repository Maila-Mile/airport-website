import { useState } from 'react'

const LOTS = [
  { id: 'short', name: 'Short stay', rate: 14, note: '3 minute walk to the terminal' },
  { id: 'long', name: 'Long stay', rate: 9, note: '8 minute walk or free shuttle' },
  { id: 'econ', name: 'Economy', rate: 5, note: 'Shuttle bus every 10 minutes' },
  { id: 'valet', name: 'Meet and greet', rate: 28, note: 'Hand over your keys at the terminal' },
]

export default function Parking() {
  const [lot, setLot] = useState('long')
  const [days, setDays] = useState(7)
  const [book, setBook] = useState(true)
  const [done, setDone] = useState(false)
  const l = LOTS.find((x) => x.id === lot)
  const d = Math.min(60, Math.max(1, Number(days) || 1))
  const total = l.rate * d * (book ? 0.8 : 1)

  return (
    <div className="wrap page">
      <h1>Parking</h1>
      <p className="muted">Pick a car park and see the price for your trip. Booking online saves 20%.</p>
      <div className="park">
        <form className="panel" onSubmit={(e) => { e.preventDefault(); setDone(true) }}>
          <fieldset>
            <legend>Car park</legend>
            {LOTS.map((x) => (
              <label key={x.id} className={`opt ${lot === x.id ? 'on' : ''}`}>
                <input type="radio" name="lot" checked={lot === x.id} onChange={() => { setLot(x.id); setDone(false) }} />
                <span><b>{x.name}</b> <em>${x.rate} a day</em><small>{x.note}</small></span>
              </label>
            ))}
          </fieldset>
          <label className="field">Number of days
            <input type="number" min="1" max="60" value={days} onChange={(e) => { setDays(e.target.value); setDone(false) }} />
          </label>
          <label className="check"><input type="checkbox" checked={book} onChange={(e) => { setBook(e.target.checked); setDone(false) }} /> Book online in advance</label>
          <button className="btn" type="submit">Reserve a space</button>
          {done && <p className="ok-box">Reserved: {l.name} for {d} {d === 1 ? 'day' : 'days'}. This is a demo, so no payment was taken.</p>}
        </form>
        <aside className="panel quote">
          <p className="muted">Your price</p>
          <div className="price">${total.toFixed(2)}</div>
          <p>{l.name}, {d} {d === 1 ? 'day' : 'days'}{book ? ', 20% online discount applied' : ''}.</p>
        </aside>
      </div>
    </div>
  )
}
