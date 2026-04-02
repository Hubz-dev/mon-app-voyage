import { useState } from 'react'

const NAV_ITEMS = [
  { icon: '👤', label: 'Profil' },
  { icon: '⚙️', label: 'Paramètres' },
  { icon: '❓', label: 'Aide' },
]

function Sidebar() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <>
      <button
        className={`hamburger${isOpen ? ' active' : ''}`}
        onClick={() => setIsOpen(o => !o)}
        aria-label="Ouvrir le menu"
      >
        <span />
        <span />
        <span />
      </button>

      <div
        className={`sidebar-backdrop${isOpen ? ' open' : ''}`}
        onClick={() => setIsOpen(false)}
      />

      <aside className={`sidebar${isOpen ? ' open' : ''}`}>
        <div className="sidebar-header">
          <span className="sidebar-logo">✈ Mon Voyage</span>
          <button
            className="sidebar-close"
            onClick={() => setIsOpen(false)}
            aria-label="Fermer le menu"
          >
            ✕
          </button>
        </div>

        <nav className="sidebar-nav">
          {NAV_ITEMS.map(({ icon, label }) => (
            <button key={label} className="sidebar-item">
              <span className="sidebar-icon">{icon}</span>
              {label}
            </button>
          ))}
        </nav>

        <div className="sidebar-footer">
          <p>v1.0.0</p>
        </div>
      </aside>
    </>
  )
}

export default Sidebar
