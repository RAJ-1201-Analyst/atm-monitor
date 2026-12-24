import { useEffect, useState } from 'react'
import { initialAtms } from './data.js'
import AtmRow, { getStatus } from './AtmRow.jsx'

const KEY = 'atm-monitor'
const FILTERS = ['All', 'Working', 'Low cash', 'Offline']

function loadAtms() {
  try {
    return JSON.parse(localStorage.getItem(KEY)) || initialAtms
  } catch {
    return initialAtms
  }
}

export default function App() {
  const [atms, setAtms] = useState(loadAtms)
  const [search, setSearch] = useState('')
  const [filter, setFilter] = useState('All')

  // Save whenever the ATM list changes
  useEffect(() => {
    localStorage.setItem(KEY, JSON.stringify(atms))
  }, [atms])

  const refill = (id) =>
    setAtms(atms.map((a) => (a.id === id ? { ...a, cash: 100 } : a)))

  const count = (name) =>
    name === 'All' ? atms.length : atms.filter((a) => getStatus(a) === name).length

  const query = search.trim().toLowerCase()
  const visible = atms.filter(
    (a) =>
      (filter === 'All' || getStatus(a) === filter) &&
      `${a.id} ${a.location}`.toLowerCase().includes(query)
  )

  return (
    <main>
      <h1>ATM Monitor</h1>
      <p>{count('Low cash') + count('Offline')} of {atms.length} machines need attention.</p>

      <div className="filters">
        {FILTERS.map((name) => (
          <button key={name} aria-pressed={filter === name} onClick={() => setFilter(name)}>
            {name} ({count(name)})
          </button>
        ))}
      </div>

      <input type="search" placeholder="Search by location or ID" aria-label="Search ATMs"
        value={search} onChange={(e) => setSearch(e.target.value)} />

      {visible.length === 0 ? (
        <p>No ATMs match. Clear the search or choose All.</p>
      ) : (
        <ul>
          {visible.map((atm) => <AtmRow key={atm.id} atm={atm} onRefill={refill} />)}
        </ul>
      )}
    </main>
  )
}
