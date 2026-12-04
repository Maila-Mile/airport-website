import { WEATHER_TEXT } from '../api'

export default function Weather({ wx }) {
  if (!wx) return <p className="muted">Loading weather…</p>
  return (
    <ul className="wx">
      <li><b>{Math.round(wx.temperature_2m)}°C</b><span>{WEATHER_TEXT[wx.weather_code] || 'Mixed conditions'}</span></li>
      <li><b>{Math.round(wx.wind_speed_10m)} kt</b><span>Wind from {Math.round(wx.wind_direction_10m)}°</span></li>
      <li><b>{(wx.visibility / 1000).toFixed(0)} km</b><span>Visibility</span></li>
      <li><b>{Math.round(wx.surface_pressure)} hPa</b><span>Pressure</span></li>
    </ul>
  )
}
