import { RADIUS_KM, distanceKm } from '../api'

const C = 300, R_PX = 270, PX_KM = R_PX / RADIUS_KM

export default function Radar({ airport, aircraft, selectedId, onSelect }) {
  return (
    <svg className="radar" viewBox="0 0 600 600" role="img" aria-label={`Aircraft near ${airport.name}`}>
      {[40, 80, 120].map((km) => (
        <g key={km}>
          <circle cx={C} cy={C} r={km * PX_KM} className="ring" />
          <text x={C + 6} y={C - km * PX_KM - 5} className="ring-label">{km} km</text>
        </g>
      ))}
      <line x1={C} y1="20" x2={C} y2="580" className="ring" />
      <line x1="20" y1={C} x2="580" y2={C} className="ring" />
      <text x={C - 4} y="16" className="ring-label">N</text>
      <circle cx={C} cy={C} r="7" className="home" />
      <text x={C + 12} y={C + 16} className="home-label">{airport.iata}</text>
      {aircraft.map((p) => {
        const { dx, dy } = distanceKm(airport, p)
        const x = C + dx * PX_KM, y = C - dy * PX_KM
        const cls = p.onGround ? 'plane ground' : p.altM < 3000 ? 'plane low' : 'plane high'
        return (
          <g key={p.id} transform={`translate(${x} ${y})`} onClick={() => onSelect(p.id)} className={`${cls} ${p.id === selectedId ? 'sel' : ''}`} tabIndex="0"
             onKeyDown={(e) => e.key === 'Enter' && onSelect(p.id)} role="button" aria-label={`Aircraft ${p.callsign}`}>
            <circle r="16" fill="transparent" />
            <path d="M0 -10 L6 8 L0 4 L-6 8 Z" transform={`rotate(${p.heading})`} />
            {p.id === selectedId && <text y="-16" textAnchor="middle" className="tag">{p.callsign}</text>}
          </g>
        )
      })}
    </svg>
  )
}
