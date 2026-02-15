export default function MetricCard({ label, value, accent, orangeBorder }) {
  return (
    <div
      className="metric-card"
      style={orangeBorder ? { borderLeft: '3px solid var(--accent)' } : undefined}
    >
      <span className="section-label">{label}</span>
      <span className={`metric-value mono${accent ? ' accent' : ''}`}>
        {value}
      </span>
    </div>
  )
}
