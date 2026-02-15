export default function HeatmapDetail({ detail }) {
  return (
    <div className="hm-detail">
      <div className="hm-detail-header">
        <div className="hm-detail-header-left">
          <span className="hm-detail-name">{detail.name}</span>
          <span className="hm-detail-instances mono">{detail.instances}</span>
        </div>
        <div className="hm-detail-badge" style={{ background: detail.badgeBg }}>
          <span>{detail.badge}</span>
        </div>
      </div>

      <div className="hm-detail-section hm-detail-usage">
        <span className="section-label">USAGE BY PAGE</span>
        {detail.usage.map((item, i) => (
          <div key={i} className={`hm-usage-row${item.dimmed ? ' dimmed' : ''}`}>
            <span className="hm-usage-page">{item.page}</span>
            <span className="hm-usage-count mono">{item.count}</span>
          </div>
        ))}
      </div>

      <div className="hm-detail-section hm-detail-rogues">
        <div className="hm-rogue-header">
          <span className="hm-rogue-label">ROGUE INSTANCES</span>
          <span className="hm-rogue-count mono">{detail.rogues.count}</span>
        </div>
        {detail.rogues.items.map((item, i) => (
          <div
            key={i}
            className={`hm-rogue-item${item.accent ? ' accent' : ''}`}
          >
            <span className="hm-rogue-name">{item.name}</span>
            <span className="hm-rogue-path mono">{item.path}</span>
          </div>
        ))}
      </div>
    </div>
  )
}
