export default function FixBar({ severity, description }) {
  return (
    <div className="fix-bar">
      <div className="fix-bar-left">
        <span className="fix-severity">{severity}</span>
        <span className="fix-description">{description}</span>
      </div>
      <div className="fix-bar-right">
        <button className="fix-btn-ghost">Ignore</button>
        <button className="fix-btn-ghost">View Code Diff</button>
        <button className="fix-btn-primary">Apply Fix →</button>
      </div>
    </div>
  )
}
