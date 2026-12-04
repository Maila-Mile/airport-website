// Two public APIs, no key needed:
//  - OpenSky Network (live aircraft positions)  https://openskynetwork.github.io/opensky-api/rest.html
//  - Open-Meteo (airport weather)               https://open-meteo.com/en/docs
export const RADIUS_DEG = 1.2 // search box half-size, about 133 km

const KM_PER_DEG = 111
export const RADIUS_KM = Math.round(RADIUS_DEG * KM_PER_DEG)

export function distanceKm(airport, p) {
  const dx = (p.lon - airport.lon) * Math.cos((airport.lat * Math.PI) / 180) * KM_PER_DEG
  const dy = (p.lat - airport.lat) * KM_PER_DEG
  return { dx, dy, km: Math.hypot(dx, dy) }
}

export async function fetchAircraft(airport, signal) {
  const lonR = RADIUS_DEG / Math.cos((airport.lat * Math.PI) / 180)
  const q = new URLSearchParams({
    lamin: airport.lat - RADIUS_DEG, lamax: airport.lat + RADIUS_DEG,
    lomin: airport.lon - lonR, lomax: airport.lon + lonR,
  })
  const res = await fetch(`https://opensky-network.org/api/states/all?${q}`, { signal })
  if (res.status === 429) throw new Error('OpenSky daily limit reached')
  if (!res.ok) throw new Error(`OpenSky returned ${res.status}`)
  const data = await res.json()
  return (data.states || [])
    .filter((s) => s[5] != null && s[6] != null)
    .map((s) => ({
      id: s[0],
      callsign: (s[1] || '').trim() || s[0].toUpperCase(),
      country: s[2],
      lon: s[5], lat: s[6],
      altM: s[7] ?? s[13] ?? 0,
      onGround: s[8],
      speedKt: Math.round((s[9] || 0) * 1.944),
      heading: s[10] ?? 0,
      vrate: s[11] ?? 0,
    }))
}

export async function fetchWeather(airport, signal) {
  const q = new URLSearchParams({
    latitude: airport.lat, longitude: airport.lon, wind_speed_unit: 'kn',
    current: 'temperature_2m,wind_speed_10m,wind_direction_10m,weather_code,visibility,surface_pressure',
  })
  const res = await fetch(`https://api.open-meteo.com/v1/forecast?${q}`, { signal })
  if (!res.ok) throw new Error('Weather unavailable')
  return (await res.json()).current
}

// Sample data so the app still works offline or when the daily API limit is used up.
export function demoAircraft(airport) {
  const names = ['BAW214', 'UAE77', 'DLH402', 'QTR18', 'SIA321', 'RYR8841', 'THY52', 'AFR1380', 'KLM605', 'PIA203', 'ETD11', 'VIR9']
  return names.map((callsign, i) => {
    const ang = i * 2.4, r = 0.15 + ((i * 37) % 100) / 100 * 0.9
    const onGround = i === 3
    return {
      id: `demo${i}`, callsign, country: 'Demo data',
      lat: airport.lat + Math.sin(ang) * r, lon: airport.lon + (Math.cos(ang) * r) / Math.cos((airport.lat * Math.PI) / 180),
      altM: onGround ? 0 : 600 + ((i * 911) % 10000), onGround,
      speedKt: onGround ? 12 : 160 + ((i * 53) % 300), heading: (i * 47) % 360,
      vrate: i % 3 === 0 ? 7 : i % 3 === 1 ? -6 : 0,
    }
  })
}

export const WEATHER_TEXT = { 0: 'Clear', 1: 'Mostly clear', 2: 'Partly cloudy', 3: 'Overcast', 45: 'Fog', 48: 'Fog', 51: 'Light drizzle', 61: 'Light rain', 63: 'Rain', 65: 'Heavy rain', 71: 'Snow', 80: 'Showers', 95: 'Thunderstorm' }
