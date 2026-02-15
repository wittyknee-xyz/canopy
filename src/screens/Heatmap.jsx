import { useState } from 'react'
import { categories, legend, detailData } from '../data/heatmap'
import HeatmapGrid from '../components/HeatmapGrid'
import HeatmapLegend from '../components/HeatmapLegend'
import HeatmapDetail from '../components/HeatmapDetail'
import '../styles/heatmap.css'

export default function Heatmap() {
  const [selectedCell, setSelectedCell] = useState('Button')
  const detail = detailData[selectedCell]

  return (
    <div className="heatmap">
      <div className="heatmap-header">
        <div className="heatmap-header-left">
          <h1 className="heatmap-title">Component Heatmap</h1>
          <p className="heatmap-subtitle">142 components · 12 unused · 8 rogue</p>
        </div>
        <div className="heatmap-header-right">
          <HeatmapLegend items={legend} />
        </div>
      </div>

      <div className="heatmap-body">
        <div className="heatmap-grid-area">
          {categories.map((cat) => (
            <div key={cat.label} className="heatmap-category">
              <span className="section-label">{cat.label}</span>
              <HeatmapGrid
                cells={cat.cells}
                selectedCell={selectedCell}
                onCellClick={setSelectedCell}
              />
            </div>
          ))}
        </div>
        {detail && <HeatmapDetail detail={detail} />}
      </div>
    </div>
  )
}
