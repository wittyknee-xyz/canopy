import { useState } from 'react'
import { tabs, comparisons } from '../data/drift'
import ComponentTabs from '../components/ComponentTabs'
import DriftComparison from '../components/DriftComparison'
import FixBar from '../components/FixBar'
import '../styles/drift.css'

export default function DriftDetection() {
  const [activeTab, setActiveTab] = useState('Button')
  const tabsWithActive = tabs.map(t => ({ ...t, active: t.label === activeTab }))
  const comparison = comparisons[activeTab]

  return (
    <div className="drift">
      <div className="drift-header">
        <div className="drift-header-left">
          <h1 className="drift-title">Drift Detection</h1>
          <p className="drift-subtitle">23 drifts detected across 8 components</p>
        </div>
        <div className="drift-header-right">
          <button className="btn-primary">
            <span>Fix All Auto-fixable</span>
          </button>
          <button className="btn-outlined">
            <span>Export Report</span>
          </button>
        </div>
      </div>

      <ComponentTabs tabs={tabsWithActive} onTabChange={setActiveTab} />

      {comparison && (
        <>
          <DriftComparison
            spec={comparison.spec}
            production={comparison.production}
          />
          <FixBar {...comparison.fixBar} />
        </>
      )}
    </div>
  )
}
