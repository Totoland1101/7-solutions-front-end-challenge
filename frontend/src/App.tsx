import { useState, useRef, useCallback } from 'react'
import type { Item, ItemType, ColumnItem } from './types'
import { ITEMS } from './data'
import ColumnItemButton from './components/ColumnItem'
import './App.css'

const AUTO_RETURN_MS = 5000

export default function App() {
  const [mainList, setMainList] = useState<Item[]>(ITEMS)
  const [columns, setColumns] = useState<Record<ItemType, ColumnItem[]>>({
    Fruit: [],
    Vegetable: [],
  })
  const timers = useRef(new Map<string, ReturnType<typeof setTimeout>>())

  const returnToMain = useCallback((item: Item) => {
    clearTimeout(timers.current.get(item.name))
    timers.current.delete(item.name)
    setColumns(prev => ({
      ...prev,
      [item.type]: prev[item.type].filter(i => i.name !== item.name),
    }))
    setMainList(prev => [...prev, item])
  }, [])

  const moveToColumn = useCallback(
    (item: Item) => {
      setMainList(prev => prev.filter(i => i.name !== item.name))
      setColumns(prev => ({
        ...prev,
        [item.type]: [...prev[item.type], { ...item, addedAt: Date.now() }],
      }))
      const timer = setTimeout(() => returnToMain(item), AUTO_RETURN_MS)
      timers.current.set(item.name, timer)
    },
    [returnToMain],
  )

  return (
    <div className="app">
      <h1>Todo List</h1>
      <div className="layout">
        <div className="panel">
          <h2>List</h2>
          <div className="item-list">
            {mainList.map(item => (
              <button
                key={item.name}
                className={`item-btn ${item.type.toLowerCase()}`}
                onClick={() => moveToColumn(item)}
              >
                {item.name}
              </button>
            ))}
          </div>
        </div>

        {(['Fruit', 'Vegetable'] as ItemType[]).map(type => (
          <div key={type} className="panel">
            <h2>{type}</h2>
            <div className="item-list">
              {columns[type].map(item => (
                <ColumnItemButton
                  key={item.name}
                  item={item}
                  onReturn={() => returnToMain(item)}
                />
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
