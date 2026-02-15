export default function DriftComparison({ spec, production }) {
  return (
    <div className="drift-comparison">
      <div className="drift-panel spec-panel">
        <div className="drift-panel-header">
          <span className="section-label">SYSTEM SPEC</span>
          <span className="drift-version mono">{spec.version}</span>
        </div>
        <div className="drift-panel-body">
          <div
            className="spec-element"
            style={{
              padding: spec.styles.padding,
              fontSize: spec.styles.fontSize,
              fontWeight: spec.styles.fontWeight,
              background: spec.styles.background,
              color: spec.styles.color,
              borderRadius: spec.styles.borderRadius,
              fontFamily: 'var(--font-ui)',
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            {spec.label}
          </div>
          <div className="spec-meta">
            {spec.meta.map((line, i) => (
              <span key={i} className="spec-meta-line mono">{line}</span>
            ))}
          </div>
        </div>
      </div>

      <div className="drift-panel prod-panel">
        <div className="drift-panel-header">
          <span className="section-label prod-label">PRODUCTION</span>
          <span className="drift-version mono">{production.instances}</span>
        </div>
        <div className="drift-panel-body">
          <div
            className="prod-element"
            style={{
              padding: production.styles.padding,
              fontSize: production.styles.fontSize,
              fontWeight: production.styles.fontWeight,
              background: production.styles.background,
              color: production.styles.color,
              borderRadius: production.styles.borderRadius,
              fontFamily: 'var(--font-ui)',
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            {production.label}
          </div>
          <div className="annotations">
            {production.annotations.map((text, i) => (
              <div key={i} className="annotation">
                <div className="annotation-dot" />
                <span className="annotation-text mono">{text}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
