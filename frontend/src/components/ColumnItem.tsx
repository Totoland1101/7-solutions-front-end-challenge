import { useState, useEffect } from 'react'
import type { ColumnItem } from '../types'

const DURATION_MS = 5000

interface Props {
  item: ColumnItem
  onReturn: () => void
}

export default function ColumnItemButton({ item, onReturn }: Props) {
  const [progress, setProgress] = useState(100)

  useEffect(() => {
    const id = setInterval(() => {
      const elapsed = Date.now() - item.addedAt
      setProgress(Math.max(0, 100 - (elapsed / DURATION_MS) * 100))
    }, 50)
    return () => clearInterval(id)
  }, [item.addedAt])

  return (
    <button onClick={onReturn} className={`item-btn ${item.type.toLowerCase()}`}>
      {item.name}
      <span className="progress-bar" style={{ width: `${progress}%` }} />
    </button>
  )
}
