export default function IssueRow({ severity, title, meta, actions }) {
  const severityColors = {
    orange: 'var(--accent)',
    black: 'var(--text-primary)',
    grey: 'var(--text-tertiary)',
  }

  return (
    <div className="issue-row">
      <div className="issue-left">
        <div
          className="issue-severity"
          style={{ background: severityColors[severity] || severityColors.grey }}
        />
        <div className="issue-info">
          <span className="issue-title">{title}</span>
          <span className="issue-meta">{meta}</span>
        </div>
      </div>
      <div className="issue-actions">
        {actions.map((action, i) => (
          <span
            key={i}
            className={i === 0 ? 'issue-action-primary' : 'issue-action-secondary'}
          >
            {action}
          </span>
        ))}
      </div>
    </div>
  )
}
