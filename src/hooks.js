import { useCallback, useEffect, useState } from 'react'
import { fetchAircraft, fetchWeather, demoAircraft } from './api'

const POLL_MS = 60000 // anonymous OpenSky users get 400 requests a day

export function useAircraft(airport) {
  const [state, setState] = useState({ list: [], status: 'loading', updated: null, note: '' })
  const [tick, setTick] = useState(0)
  const refresh = useCallback(() => setTick((t) => t + 1), [])

  useEffect(() => {
    const ctrl = new AbortController()
    setState((s) => ({ ...s, status: 'loading' }))
    fetchAircraft(airport, ctrl.signal)
      .then((list) => setState({ list, status: 'live', updated: new Date(), note: '' }))
      .catch((err) => {
        if (err.name === 'AbortError') return
        setState({ list: demoAircraft(airport), status: 'demo', updated: new Date(), note: err.message })
      })
    return () => ctrl.abort()
  }, [airport, tick])

  useEffect(() => {
    const t = setInterval(refresh, POLL_MS)
    return () => clearInterval(t)
  }, [refresh])

  return { ...state, refresh }
}

export function useWeather(airport) {
  const [wx, setWx] = useState(null)
  useEffect(() => {
    const ctrl = new AbortController()
    setWx(null)
    fetchWeather(airport, ctrl.signal).then(setWx).catch(() => {})
    return () => ctrl.abort()
  }, [airport])
  return wx
}
