export const feet = (m) => Math.round(m * 3.281).toLocaleString()
// Derived from the live data: schedules need a paid API, so movement is inferred from vertical rate.
export function movement(p) {
  if (p.onGround) return 'On ground'
  if (p.vrate < -2) return 'Arriving'
  if (p.vrate > 2) return 'Departing'
  return 'Overhead'
}
