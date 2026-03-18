import { useState } from 'react'
import styles from './Setup.module.css'

export default function Setup({ onLaunch }) {
  const [fn, setFn] = useState('')
  const [ln, setLn] = useState('')
  const [city, setCity] = useState('')
  const [state, setState] = useState('')
  const [email, setEmail] = useState('')
  const [age, setAge] = useState('')
  const [err, setErr] = useState(false)

  const launch = () => {
    if (!fn.trim() || !ln.trim()) { setErr(true); return }
    setErr(false)
    onLaunch({ fn: fn.trim(), ln: ln.trim(), city: city.trim(), state: state.trim().toUpperCase(), email: email.trim(), age: age.trim() })
  }

  return (
    <div className={styles.wrap}>
      <div className={styles.hero}>
        <div className={styles.shield}>
          <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
            <path d="M14 2L3 7v7c0 6.5 4.8 12.5 11 14 6.2-1.5 11-7.5 11-14V7L14 2z" fill="#2563eb"/>
            <path d="M9 14l3.5 3.5L19 10" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </div>
        <h1 className={styles.title}>Privacy Removal Tool</h1>
        <p className={styles.sub}>Semi-automatic guided removal from 25 data broker sites. Enter your details once — the tool auto-opens each opt-out page, auto-copies your personalised removal email, and walks you through every site.</p>
      </div>

      <div className={styles.features}>
        {[
          ['⚡', 'Auto-opens opt-out pages', 'One click launches each site'],
          ['📋', 'Auto-copies your email', 'Just paste and send'],
          ['🗺️', 'Step-by-step guidance', 'Know exactly what to do'],
          ['✅', 'Tracks your progress', 'Never lose your place'],
        ].map(([icon, title, sub]) => (
          <div key={title} className={styles.feat}>
            <div className={styles.featIcon}>{icon}</div>
            <div>
              <div className={styles.featTitle}>{title}</div>
              <div className={styles.featSub}>{sub}</div>
            </div>
          </div>
        ))}
      </div>

      <div className={styles.form}>
        <div className={styles.formTitle}>Your details</div>
        <div className={styles.row}>
          <input type="text" placeholder="First name *" value={fn} onChange={e => setFn(e.target.value)} onKeyDown={e => e.key === 'Enter' && launch()} />
          <input type="text" placeholder="Last name *" value={ln} onChange={e => setLn(e.target.value)} onKeyDown={e => e.key === 'Enter' && launch()} />
        </div>
        <div className={styles.row}>
          <input type="text" placeholder="City" value={city} onChange={e => setCity(e.target.value)} />
          <input type="text" placeholder="State (e.g. TX)" value={state} onChange={e => setState(e.target.value)} style={{ maxWidth: 120 }} />
        </div>
        <input type="email" placeholder="Your email (used in removal templates)" value={email} onChange={e => setEmail(e.target.value)} />
        <input type="number" placeholder="Age (optional)" value={age} onChange={e => setAge(e.target.value)} />
        {err && <div className={styles.err}>Please enter your first and last name.</div>}
        <button className={styles.launchBtn} onClick={launch}>
          Launch removal queue →
        </button>
        <p className={styles.privacy}>Your data never leaves your browser. Nothing is stored or transmitted to any server.</p>
      </div>
    </div>
  )
}
