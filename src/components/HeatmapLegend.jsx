export default function HeatmapLegend({ items }) {
  return (
    <div className="hm-legend">
      {items.map((item) => (
        <div key={item.label} className="hm-legend-item">
          <div className="hm-legend-dot" style={{ background: item.color }} />
          <span className="hm-legend-label">{item.label}</span>
        </div>
      ))}
    </div>
  )
}
