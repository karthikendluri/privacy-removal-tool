import styles from './StatsBar.module.css'

export default function StatsBar({ stats }) {
  return (
    <div className={styles.wrap}>
      <div className={styles.grid}>
        <div className={styles.stat}>
          <div className={styles.num} style={{ color: 'var(--green)' }}>{stats.done}</div>
          <div className={styles.label}>Done</div>
        </div>
        <div className={styles.stat}>
          <div className={styles.num} style={{ color: 'var(--text2)' }}>{stats.skip}</div>
          <div className={styles.label}>Skipped</div>
        </div>
        <div className={styles.stat}>
          <div className={styles.num} style={{ color: '#f59e0b' }}>{stats.left}</div>
          <div className={styles.label}>Remaining</div>
        </div>
        <div className={styles.stat}>
          <div className={styles.num}>{stats.pct}%</div>
          <div className={styles.label}>Complete</div>
        </div>
      </div>
      <div className={styles.progBg}>
        <div className={styles.progFill} style={{ width: `${stats.pct}%` }} />
      </div>
      <div className={styles.progRow}>
        <span>{stats.done} of {stats.total} submitted</span>
        <span>{stats.left > 0 ? `~${stats.left * 2} min remaining` : 'All done!'}</span>
      </div>
    </div>
  )
}
