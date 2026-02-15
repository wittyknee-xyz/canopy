export default function HeatmapGrid({ cells, selectedCell, onCellClick }) {
  return (
    <div className="hm-grid">
      {cells.map((cell) => (
        <button
          key={cell.name}
          className={`hm-cell${selectedCell === cell.name ? ' selected' : ''}`}
          style={{ background: cell.fill }}
          onClick={() => onCellClick(cell.name)}
        >
          <span className="hm-cell-name" style={{ color: cell.textColor }}>
            {cell.name}
          </span>
          <span className="hm-cell-count mono" style={{ color: cell.textColor }}>
            {cell.count}{cell.warning ? ' ⚠' : ''}
          </span>
        </button>
      ))}
    </div>
  )
}
