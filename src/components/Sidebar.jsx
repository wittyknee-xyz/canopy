import { NavLink, useLocation } from 'react-router-dom'
import { useSidebar } from '../SidebarContext'
import {
  LayoutDashboard,
  GitCompare,
  Grid3x3,
  Palette,
  Sparkles,
  ShieldCheck,
  Activity,
  Users,
  Settings,
  Search,
  PanelLeftClose,
  PanelLeftOpen,
} from 'lucide-react'
import '../styles/sidebar.css'

const navSections = [
  {
    label: 'OVERVIEW',
    items: [
      { icon: LayoutDashboard, label: 'Dashboard', to: '/dashboard', dimmed: false },
    ],
  },
  {
    label: 'DETECT',
    items: [
      { icon: GitCompare, label: 'Drift Detection', to: '/drift', badge: '12', badgeType: 'accent', dimmed: false },
      { icon: Grid3x3, label: 'Component Heatmap', to: '/heatmap', dimmed: false },
      { icon: Palette, label: 'Token Audit', to: null, badge: '18', badgeType: 'muted', dimmed: true },
    ],
  },
  {
    label: 'RESOLVE',
    items: [
      { icon: Sparkles, label: 'AI Recommendations', to: null, badge: '7', badgeType: 'accent', dimmed: true },
      { icon: ShieldCheck, label: 'Exceptions', to: null, badge: '3', badgeType: 'accent', dimmed: true },
    ],
  },
  {
    label: 'MANAGE',
    items: [
      { icon: Activity, label: 'Timeline', to: null, dimmed: true },
      { icon: Users, label: 'Teams', to: null, dimmed: true },
    ],
  },
]

const collapsedIcons = [
  { icon: LayoutDashboard, to: '/dashboard' },
  { icon: GitCompare, to: '/drift' },
  { icon: Grid3x3, to: '/heatmap' },
  { icon: Palette, to: null },
  { icon: Sparkles, to: null },
  { icon: Activity, to: null },
]

export default function Sidebar() {
  const { collapsed, toggle } = useSidebar()
  const location = useLocation()

  if (collapsed) {
    return (
      <nav className="sidebar collapsed">
        <div className="collapsed-nav">
          <button className="logo-box logo-collapsed" onClick={toggle} title="Expand sidebar">
            <span>C</span>
          </button>
          <div className="collapsed-nav-separator" />
          {collapsedIcons.map(({ icon: Icon, to }, i) => {
            if (to) {
              return (
                <NavLink
                  key={i}
                  to={to}
                  className={({ isActive }) =>
                    `collapsed-nav-item${isActive ? ' active' : ''}`
                  }
                >
                  <Icon />
                </NavLink>
              )
            }
            return (
              <div key={i} className="collapsed-nav-item" style={{ opacity: 0.5 }}>
                <Icon />
              </div>
            )
          })}
        </div>
        <div className="collapsed-bottom">
          <div className="collapsed-bottom-item">
            <Settings />
          </div>
          <div className="user-avatar collapsed-avatar">
            <span>WS</span>
          </div>
        </div>
      </nav>
    )
  }

  return (
    <nav className="sidebar expanded">
      <div className="sb-top">
        <div className="logo-row">
          <div className="logo-left">
            <div className="logo-box">
              <span>C</span>
            </div>
            <span className="logo-text">Canopy</span>
          </div>
          <button className="collapse-btn" onClick={toggle} title="Collapse sidebar">
            <PanelLeftClose size={18} />
          </button>
        </div>

        <div className="search-bar">
          <div className="search-left">
            <Search size={14} />
            <span>Search...</span>
          </div>
          <div className="search-kbd">
            <span>⌘K</span>
          </div>
        </div>

        <div className="nav-sections">
          {navSections.map((section) => (
            <div key={section.label} className="nav-section">
              <div className="nav-section-label">{section.label}</div>
              {section.items.map((item) => {
                const Icon = item.icon
                if (item.to) {
                  return (
                    <NavLink
                      key={item.label}
                      to={item.to}
                      className={({ isActive }) =>
                        `nav-item${isActive ? ' active' : ''}${item.dimmed ? ' dimmed' : ''}`
                      }
                    >
                      <div className="nav-item-left">
                        <Icon />
                        <span className="nav-item-label">{item.label}</span>
                      </div>
                      {item.badge && (
                        <span className={`nav-badge ${item.badgeType}`}>
                          {item.badge}
                        </span>
                      )}
                    </NavLink>
                  )
                }
                return (
                  <div
                    key={item.label}
                    className={`nav-item${item.dimmed ? ' dimmed' : ''}`}
                  >
                    <div className="nav-item-left">
                      <Icon />
                      <span className="nav-item-label">{item.label}</span>
                    </div>
                    {item.badge && (
                      <span className={`nav-badge ${item.badgeType}`}>
                        {item.badge}
                      </span>
                    )}
                  </div>
                )
              })}
            </div>
          ))}
        </div>
      </div>

      <div className="sb-bottom">
        <div className="sb-divider" />
        <div className="sb-bottom-row">
          <Settings size={16} />
          <span>Settings</span>
        </div>
        <div className="sb-bottom-row">
          <div className="user-avatar">
            <span>WS</span>
          </div>
          <div className="user-info">
            <span className="name">Whitney S.</span>
            <span className="role">Design Ops</span>
          </div>
        </div>
      </div>
    </nav>
  )
}
