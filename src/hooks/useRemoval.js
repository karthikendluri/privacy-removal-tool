import { useState, useCallback } from 'react'
import { BROKERS } from '../brokers'

export function useRemoval() {
  const [user, setUser] = useState(null)
  const [status, setStatus] = useState({}) // index -> 'done' | 'skip'
  const [actionsFired, setActionsFired] = useState({}) // index -> {optout, search, email}

  const fill = useCallback((tpl, u = user) => {
    if (!u) return tpl
    const full = `${u.fn} ${u.ln}`
    const loc = u.city ? `${u.city}, ${u.state}` : u.state || 'N/A'
    return tpl
      .replace(/{{FNE}}/g, encodeURIComponent(u.fn))
      .replace(/{{LNE}}/g, encodeURIComponent(u.ln))
      .replace(/{{FULL_ENC}}/g, encodeURIComponent(full))
      .replace(/{{FULL}}/g, full)
      .replace(/{{LOC}}/g, loc)
      .replace(/{{EMAIL}}/g, u.email || 'your-email@example.com')
  }, [user])

  const markDone = useCallback((i) => {
    setStatus(s => ({ ...s, [i]: 'done' }))
  }, [])

  const markSkip = useCallback((i) => {
    setStatus(s => ({ ...s, [i]: 'skip' }))
  }, [])

  const undoStatus = useCallback((i) => {
    setStatus(s => { const n = { ...s }; delete n[i]; return n })
  }, [])

  const fireAction = useCallback((i, action) => {
    setActionsFired(a => ({ ...a, [i]: { ...(a[i] || {}), [action]: true } }))
  }, [])

  const firstPending = useCallback(() => {
    for (let i = 0; i < BROKERS.length; i++) {
      if (!status[i]) return i
    }
    return BROKERS.length
  }, [status])

  const stats = {
    done: Object.values(status).filter(s => s === 'done').length,
    skip: Object.values(status).filter(s => s === 'skip').length,
    total: BROKERS.length,
    get left() { return this.total - this.done - this.skip },
    get pct() { return Math.round((this.done / this.total) * 100) }
  }

  return { user, setUser, status, actionsFired, fill, markDone, markSkip, undoStatus, fireAction, firstPending, stats }
}
