import { Scan } from 'lucide-react'
import { metrics, issues, healthTrend, categories } from '../data/dashboard'
import MetricCard from '../components/MetricCard'
import IssueRow from '../components/IssueRow'
import HealthChart from '../components/HealthChart'
import '../styles/dashboard.css'

export default function Dashboard() {
  return (
    <div className="dashboard">
      <div className="dash-header">
        <div className="dash-header-left">
          <h1 className="dash-title">Health Dashboard</h1>
          <p className="dash-subtitle">Last scan: 2 hours ago · Next: in 4 hours</p>
        </div>
        <div className="dash-header-right">
          <button className="btn-primary">
            <Scan size={14} />
            <span>Run Scan</span>
          </button>
          <button className="btn-ghost">
            <span>Export</span>
          </button>
        </div>
      </div>

      <div className="metrics-row">
        {metrics.map((m, i) => (
          <MetricCard key={i} {...m} />
        ))}
      </div>

      <div className="issues-section">
        <div className="issues-header">
          <span className="section-label">NEEDS ATTENTION</span>
          <span className="issues-link">View all →</span>
        </div>
        {issues.map((issue) => (
          <IssueRow key={issue.id} {...issue} />
        ))}
      </div>

      <div className="bottom-row">
        <div className="health-trend">
          <span className="section-label">HEALTH TREND</span>
          <HealthChart bars={healthTrend} />
        </div>
        <div className="categories-panel">
          <span className="section-label">CATEGORIES</span>
          {categories.map((cat, i) => (
            <div key={i} className="category-row">
              <span className="category-label">{cat.label}</span>
              <span className={`category-value mono${cat.accent ? ' accent' : ''}`}>
                {cat.value}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
