import { useEffect, useState } from 'react'
import { formatStatus } from './format'

export default function App() {
  const [health, setHealth] = useState('unknown')
  const [items, setItems] = useState([])

  useEffect(() => {
    fetch('/api/health')
      .then((res) => res.json())
      .then((data) => setHealth(data.status))
      .catch(() => setHealth('offline'))
    fetch('/api/items')
      .then((res) => res.json())
      .then((data) => setItems(data.items || []))
      .catch(() => setItems([]))
  }, [])

  return (
    <main className="page">
      <h1>test_cicd</h1>
      <p>
        Backend status: <strong>{formatStatus(health)}</strong>
      </p>
      <ul>
        {items.map((item) => (
          <li key={item.id}>{item.name}</li>
        ))}
      </ul>
    </main>
  )
}
