export function getStatus(atm) {
  if (!atm.online) return 'Offline'
  if (atm.cash < 25) return 'Low cash'
  return 'Working'
}

export default function AtmRow({ atm, onRefill }) {
  const status = getStatus(atm)
  const tone = status.toLowerCase().replace(' ', '-')

  return (
    <li className={`row ${tone}`}>
      <div>
        <strong>{atm.location}</strong>
        <small>{atm.id}</small>
      </div>
      <div className="cash">
        <meter min="0" max="100" low="25" optimum="100" value={atm.cash}
          aria-label={`Cash level at ${atm.location}`} />
        <span>{atm.cash}%</span>
      </div>
      <span className="status">{status}</span>
      <button onClick={() => onRefill(atm.id)} disabled={atm.cash === 100}>Refill</button>
    </li>
  )
}
