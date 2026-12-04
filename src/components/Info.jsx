const MODES = [
  ['Airport train', '11–25 min', 'From $6', 'Every 8 minutes, 04:30 to 00:30'],
  ['Airport bus', '30–50 min', 'From $3', 'Every 20 minutes, 24 hours'],
  ['Taxi or ride share', '20–40 min', 'From $25', 'Taxi rank outside door 4'],
  ['Drop-off by car', '—', 'Free 10 min', 'Terminal forecourt, then pay at the barrier'],
]

export function Transport() {
  return (
    <div className="wrap page">
      <h1>Getting here</h1>
      <div className="scroll">
        <table>
          <thead><tr><th>Option</th><th>Journey time</th><th>Cost</th><th>Details</th></tr></thead>
          <tbody>{MODES.map((m) => <tr key={m[0]}>{m.map((c, i) => <td key={i}>{i === 0 ? <b>{c}</b> : c}</td>)}</tr>)}</tbody>
        </table>
      </div>
    </div>
  )
}

const FAQ = [
  ['How early should I arrive?', 'Arrive 3 hours before an international flight and 2 hours before a domestic one.'],
  ['What can I take through security?', 'Liquids must be in containers of 100 ml or less, in one clear bag. Laptops come out of your bag.'],
  ['Where do I collect my bags?', 'Follow the baggage signs after passport control. Your belt number is shown on the arrivals screen.'],
  ['How do I get help with reduced mobility?', 'Ask your airline at least 48 hours before you fly. Staff will meet you at the entrance.'],
  ['What if I lose something?', 'Visit Lost Property in Terminal 1, open 06:00 to 22:00.'],
]

export function Help() {
  return (
    <div className="wrap page">
      <h1>Help and FAQs</h1>
      {FAQ.map(([q, a]) => <details key={q}><summary>{q}</summary><p>{a}</p></details>)}
    </div>
  )
}
