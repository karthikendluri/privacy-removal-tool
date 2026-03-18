import styles from './SiteList.module.css'
import { BROKERS } from '../brokers'

const FILTERS = ['all', 'todo', 'done', 'skip', 'easy', 'medium', 'hard']
const FILTER_LABELS = { all: 'All', todo: 'To do', done: 'Done', skip: 'Skipped', easy: 'Easy', medium: 'Medium', hard: 'Hard' }

export default function SiteList({ status, onJump, onUndo }) {
  const [filter, setFilter] = useState('all')

  const filtered = BROKERS.filter((b, i) => {
    if (filter === 'todo') return !status[i]
    if (filter === 'done') return status[i] === 'done'
    if (filter === 'skip') return status[i] === 'skip'
    if (filter === 'easy') return b.diff === 'easy'
    if (filter === 'medium') return b.diff === 'medium'
    if (filter === 'hard') return b.diff === 'hard'
    return true
  })

  return (
    <div>
      <div className={styles.filters}>
        {FILTERS.map(f => (
          <button key={f} className={`${styles.fb} ${filter === f ? styles.fbOn : ''}`} onClick={() => setFilter(f)}>
            {FILTER_LABELS[f]}
          </button>
        ))}
      </div>
      <div className={styles.list}>
        {filtered.length === 0 && <div className={styles.empty}>No items in this category.</div>}
        {filtered.map(b => {
          const i = BROKERS.indexOf(b)
          const st = status[i]
          return (
            <div key={b.name} className={`${styles.row} ${st === 'done' ? styles.rowDone : ''}`} onClick={() => onJump(i)}>
              <div className={styles.rowLeft}>
                <div className={styles.rowName}>{b.name}</div>
                <div className={styles.rowMeta}>
                  <span className={`${styles.pill} ${b.diff === 'easy' ? styles.pe : b.diff === 'medium' ? styles.pm : styles.ph}`}>
                    {b.diff === 'easy' ? 'Easy' : b.diff === 'medium' ? 'Medium' : 'Hard'}
                  </span>
                  <span className={styles.time}>{b.time}</span>
                </div>
              </div>
              <div className={styles.rowRight}>
                <span className={`${styles.status} ${st === 'done' ? styles.sDone : st === 'skip' ? styles.sSkip : styles.sPend}`}>
                  {st === 'done' ? 'Done' : st === 'skip' ? 'Skipped' : 'Pending'}
                </span>
                {st && (
                  <button className={styles.undoBtn} onClick={e => { e.stopPropagation(); onUndo(i) }}>
                    Undo
                  </button>
                )}
                {!st && <span className={styles.jumpHint}>Click to go →</span>}
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}

import { useState } from 'react'
