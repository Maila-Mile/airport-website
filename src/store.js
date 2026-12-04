import { useEffect, useState } from 'react'

// Saves data in the browser (localStorage). A real site would use a server and database.
export function useStore(key, seed) {
  const [value, setValue] = useState(() => {
    try { const s = localStorage.getItem(key); return s ? JSON.parse(s) : seed } catch { return seed }
  })
  useEffect(() => { try { localStorage.setItem(key, JSON.stringify(value)) } catch { /* storage blocked */ } }, [key, value])
  return [value, setValue]
}

export const STATUSES = ['On time', 'Boarding', 'Delayed', 'Cancelled', 'Landed']

export const SEED_FLIGHTS = [
  { id: 1, iata: 'LHR', flight: 'KB 214', city: 'Lisbon', type: 'Departure', time: '09:40', gate: 'B12', status: 'Boarding' },
  { id: 2, iata: 'LHR', flight: 'NV 88', city: 'Singapore', type: 'Departure', time: '10:05', gate: 'A3', status: 'On time' },
  { id: 3, iata: 'LHR', flight: 'TS 502', city: 'Istanbul', type: 'Departure', time: '10:30', gate: 'B7', status: 'Delayed' },
  { id: 4, iata: 'LHR', flight: 'KB 118', city: 'Edinburgh', type: 'Arrival', time: '09:55', gate: 'B4', status: 'Landed' },
  { id: 5, iata: 'LHR', flight: 'TS 77', city: 'Dubai', type: 'Arrival', time: '10:20', gate: 'A1', status: 'On time' },
]

export const SEED_NOTICES = [
  { id: 1, title: 'Arrive early', text: 'Allow 3 hours for international flights and 2 hours for domestic flights.' },
  { id: 2, title: 'Liquids', text: 'Containers over 100 ml must be packed in your checked bag.' },
  { id: 3, title: 'Assistance', text: 'Book help with reduced mobility at least 48 hours before you fly.' },
]
