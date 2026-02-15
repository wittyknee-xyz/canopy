export default function HealthChart({ bars }) {
  return (
    <div className="health-chart">
      {bars.map((bar, i) => (
        <div
          key={i}
          className="health-bar"
          style={{
            height: bar.height,
            background: bar.fill,
          }}
        />
      ))}
    </div>
  )
}
