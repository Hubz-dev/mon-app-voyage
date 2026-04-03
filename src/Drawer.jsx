function Drawer({ place, onClose }) {
  return (
    <div
      className={`drawer-backdrop${place ? ' open' : ''}`}
      onClick={onClose}
      onTouchEnd={onClose}
    >
      <div className="drawer" onClick={e => e.stopPropagation()} onTouchEnd={e => e.stopPropagation()}>
        <div className="drawer-header">
          <h2 className="drawer-title">{place?.name}</h2>
          <button className="drawer-close" onClick={onClose} aria-label="Fermer">
            ✕
          </button>
        </div>
        <p className="drawer-description">{place?.description}</p>
      </div>
    </div>
  )
}

export default Drawer
