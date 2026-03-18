import { useState } from 'react'
import styles from './QueueCard.module.css'

const DIFF_LABEL = { easy: 'Easy', medium: 'Medium', hard: 'Requires ID' }
const DIFF_CLS = { easy: styles.pillEasy, medium: styles.pillMed, hard: styles.pillHard }

export default function QueueCard({ broker, index, total, fill, onDone, onSkip, actionsFired, onFire }) {
  const [copied, setCopied] = useState(false)

  const emailBody = fill(broker.email.body)
  const emailSub = fill(broker.email.sub)
  const af = actionsFired || {}

  const fireOptout = () => {
    window.open(fill(broker.optout), '_blank')
    onFire('optout')
  }

  const fireSearch = () => {
    window.open(fill(broker.search), '_blank')
    onFire('search')
  }

  const fireEmail = () => {
    const txt = `Subject: ${emailSub}\n\n${emailBody}`
    navigator.clipboard.writeText(txt).catch(() => {})
    onFire('email')
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const pending = total - index

  return (
    <div className={styles.card}>
      <div className={styles.top}>
        <div className={styles.meta}>
          <span className={styles.counter}>Site {index + 1} of {total} · {pending} remaining</span>
        </div>
        <div className={styles.nameRow}>
          <h2 className={styles.name}>{broker.name}</h2>
          <div className={styles.pills}>
            <span className={`${styles.pill} ${DIFF_CLS[broker.diff]}`}>{DIFF_LABEL[broker.diff]}</span>
            <span className={`${styles.pill} ${styles.pillGray}`}>{broker.time}</span>
          </div>
        </div>

        <div className={styles.actions}>
          <ActionBtn
            fired={af.optout}
            icon={<OpenIcon />}
            color="blue"
            label={af.optout ? 'Opt-out page opened ✓' : 'Auto-open opt-out page'}
            sub={broker.optout.replace('https://', '')}
            onClick={fireOptout}
          />
          <ActionBtn
            fired={af.search}
            icon={<SearchIcon />}
            color="gray"
            label={af.search ? 'Name search opened ✓' : 'Auto-open my name search'}
            sub={`Opens ${broker.name} pre-searched for your name`}
            onClick={fireSearch}
          />
          <ActionBtn
            fired={af.email}
            icon={<EmailIcon />}
            color="green"
            label={copied ? 'Copied!' : af.email ? 'Email copied to clipboard ✓' : 'Auto-copy removal email'}
            sub={broker.emailNeeded ? 'Paste into the email field on their site' : 'Template ready if site asks for email'}
            onClick={fireEmail}
          />
        </div>
      </div>

      <div className={styles.steps}>
        <div className={styles.stepsLabel}>What to do on their site</div>
        {broker.steps.map((s, i) => (
          <div key={i} className={styles.step}>
            <div className={styles.dot}>{i + 1}</div>
            <div className={styles.stepText}>{s}</div>
          </div>
        ))}
      </div>

      <div className={styles.emailSection}>
        <div className={styles.emailLabel}>Pre-written removal email</div>
        <pre className={styles.emailPre}>{emailBody}</pre>
        {broker.tip && <div className={styles.tip}>{broker.tip}</div>}
      </div>

      <div className={styles.nav}>
        <button className={styles.skipBtn} onClick={onSkip}>Skip for now</button>
        <button className={styles.doneBtn} onClick={onDone}>Done — next site →</button>
      </div>
    </div>
  )
}

function ActionBtn({ fired, icon, color, label, sub, onClick }) {
  return (
    <button className={`${styles.actionBtn} ${fired ? styles.actionFired : ''}`} onClick={onClick}>
      <div className={`${styles.actionIcon} ${styles['icon_' + color]}`}>{icon}</div>
      <div className={styles.actionText}>
        <div className={styles.actionLabel}>{label}</div>
        <div className={styles.actionSub}>{sub}</div>
      </div>
    </button>
  )
}

function OpenIcon() {
  return <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"><path d="M6 3H3a1 1 0 00-1 1v9a1 1 0 001 1h9a1 1 0 001-1v-3M10 2h4v4M14 2L7 9"/></svg>
}
function SearchIcon() {
  return <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"><circle cx="7" cy="7" r="4"/><path d="M10.5 10.5l3 3"/></svg>
}
function EmailIcon() {
  return <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="4" width="12" height="9" rx="1"/><path d="M2 4l6 5 6-5"/></svg>
}
