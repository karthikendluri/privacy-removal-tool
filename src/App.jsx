import { useState } from 'react'
import Setup from './components/Setup'
import StatsBar from './components/StatsBar'
import QueueCard from './components/QueueCard'
import SiteList from './components/SiteList'
import { useRemoval } from './hooks/useRemoval'
import { BROKERS } from './brokers'
import styles from './App.module.css'

export default function App() {
  const { user, setUser, status, actionsFired, fill, markDone, markSkip, undoStatus, fireAction, firstPending, stats } = useRemoval()
  const [mode, setMode] = useState('queue') // 'queue' | 'list'
  const [currentIdx, setCurrentIdx] = useState(0)

  const handleLaunch = (u) => {
    setUser(u)
    setCurrentIdx(0)
    setMode('queue')
  }

  const handleDone = (i) => {
    markDone(i)
    const next = nextPending(i)
    setCurrentIdx(next)
  }

  const handleSkip = (i) => {
    markSkip(i)
    const next = nextPending(i)
    setCurrentIdx(next)
  }

  const nextPending = (from) => {
    for (let i = from + 1; i < BROKERS.length; i++) {
      if (!status[i]) return i
    }
    for (let i = 0; i < from; i++) {
      if (!status[i]) return i
    }
    return BROKERS.length
  }

  const handleJump = (i) => {
    undoStatus(i)
    setCurrentIdx(i)
    setMode('queue')
  }

  const allDone = currentIdx >= BROKERS.length || (stats.done + stats.skip >= BROKERS.length)

  if (!user) return <Setup onLaunch={handleLaunch} />

  return (
    <div className={styles.wrap}>
      <header className={styles.header}>
        <div className={styles.headerLeft}>
          <div className={styles.shield}>
            <svg width="18" height="18" viewBox="0 0 28 28" fill="none">
              <path d="M14 2L3 7v7c0 6.5 4.8 12.5 11 14 6.2-1.5 11-7.5 11-14V7L14 2z" fill="white"/>
              <path d="M9 14l3.5 3.5L19 10" stroke="#2563eb" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </div>
          <div>
            <div className={styles.headerName}>{user.fn} {user.ln}</div>
            <div className={styles.headerSub}>{user.city ? `${user.city}, ${user.state} · ` : ''}{BROKERS.length} sites</div>
          </div>
        </div>
        <button className={styles.editBtn} onClick={() => { setUser(null) }}>Edit info</button>
      </header>

      <div className={styles.inner}>
        <StatsBar stats={stats} />

        <div className={styles.tabs}>
          <button className={`${styles.tab} ${mode === 'queue' ? styles.tabOn : ''}`} onClick={() => setMode('queue')}>
            Guided queue
          </button>
          <button className={`${styles.tab} ${mode === 'list' ? styles.tabOn : ''}`} onClick={() => setMode('list')}>
            All {BROKERS.length} sites
          </button>
        </div>

        {mode === 'queue' && (
          allDone ? (
            <DoneScreen stats={stats} onReview={() => setMode('list')} onReset={() => setUser(null)} />
          ) : (
            <QueueCard
              key={currentIdx}
              broker={BROKERS[currentIdx]}
              index={currentIdx}
              total={BROKERS.length}
              fill={fill}
              onDone={() => handleDone(currentIdx)}
              onSkip={() => handleSkip(currentIdx)}
              actionsFired={actionsFired[currentIdx]}
              onFire={(action) => fireAction(currentIdx, action)}
            />
          )
        )}

        {mode === 'list' && (
          <SiteList status={status} onJump={handleJump} onUndo={undoStatus} />
        )}
      </div>
    </div>
  )
}

function DoneScreen({ stats, onReview, onReset }) {
  return (
    <div className={styles.doneScreen}>
      <div className={styles.doneIcon}>
        <svg width="32" height="32" viewBox="0 0 32 32" fill="none" stroke="#15803d" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
          <polyline points="5,16 13,24 27,8"/>
        </svg>
      </div>
      <h2 className={styles.doneTitle}>All sites processed!</h2>
      <p className={styles.doneSub}>
        You submitted opt-out requests to <strong>{stats.done}</strong> out of {stats.total} data broker sites.
        Removals complete within 24 hours to 30 days. Re-run this tool in 6 months — data can reappear.
      </p>
      <div className={styles.doneActions}>
        <button className={styles.reviewBtn} onClick={onReview}>Review all sites</button>
        <button className={styles.resetBtn} onClick={onReset}>Start over</button>
      </div>
    </div>
  )
}
