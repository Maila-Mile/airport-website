# Airport website with live flight tracking (React + Vite)

A classic airport website: home page, live flights, parking price calculator, shops and dining, getting here, and FAQs.

## Run it
```
npm install
npm run dev
```
Open the address Vite prints (usually http://localhost:5173).

## APIs used (no keys needed)
- **OpenSky Network** `GET /api/states/all` with a bounding box: live aircraft positions. Anonymous users get 400 credits a day, so the app refreshes once a minute and has a Refresh button. If the limit is hit or the request fails, it shows sample data and says so.
- **Open-Meteo** `GET /v1/forecast?current=...`: temperature, wind, visibility, pressure.

Arriving and departing are inferred from each aircraft's climb or descent, because airline schedules need a paid API.

## Structure
- `src/api.js` API calls and data mapping
- `src/hooks.js` `useAircraft` (polling) and `useWeather`
- `src/App.jsx` header, hash routing, footer
- `src/components/` Home, Flights, Radar, Parking, Shops, Info (Transport, Help), Weather

## Pages
Home (flight search, quick links, conditions), Flights (live table, filters, search, radar), Parking (working price calculator and reservation), Admin at `#admin` (demo login admin / admin123: add, edit and delete scheduled flights and public notices, saved in the browser), Shops & dining (filter and search), Getting here, Help (FAQ).
