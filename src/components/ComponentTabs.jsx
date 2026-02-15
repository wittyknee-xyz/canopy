export default function ComponentTabs({ tabs, onTabChange }) {
  return (
    <div className="component-tabs">
      {tabs.map((tab) => (
        <button
          key={tab.label}
          className={`comp-tab${tab.active ? ' active' : ''}`}
          onClick={() => onTabChange(tab.label)}
        >
          <span className="comp-tab-label">{tab.label}</span>
          {tab.count != null && (
            <span className={`comp-tab-count${tab.active ? ' active' : ''}`}>
              {tab.count}
            </span>
          )}
        </button>
      ))}
    </div>
  )
}
