function MapControls({ mapRef, bearing = 0 }) {

  function zoomIn() { mapRef.current?.zoomIn() }
  function zoomOut() { mapRef.current?.zoomOut() }
  function resetNorth() { mapRef.current?.resetNorth({ duration: 500 }) }

  return (
    <div className="map-controls">
      {/* Zoom +/- */}
      <div className="map-ctrl-group">
        <button className="map-ctrl-btn" onClick={zoomIn} aria-label="Zoom avant">
          <svg width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M5.5 6.50001H1.90735e-06V5.5H5.5V0H6.50001V5.5H12V6.50001H6.50001V12H5.5V6.50001V6.50001" fill="#004370" />
          </svg>
        </button>
        <div className="map-ctrl-divider" />
        <button className="map-ctrl-btn" onClick={zoomOut} aria-label="Zoom arrière">
          <svg width="12" height="1" viewBox="0 0 12 1" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M1.90735e-06 1.00001V0H12V1.00001H1.90735e-06V1.00001" fill="#004370" />
          </svg>
        </button>
      </div>

      {/* Boussole dynamique */}
      <button className="map-ctrl-compass" onClick={resetNorth} aria-label="Orienter au nord">
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"
          style={{ transform: `rotate(${-bearing}deg)`, transition: 'transform 0.1s linear' }}>
          {/* Flèche Nord (rouge) */}
          <path d="M12 3L14.5 12H12H9.5L12 3Z" fill="#e74c3c" />
          {/* Flèche Sud (blanche avec contour) */}
          <path d="M12 21L9.5 12H12H14.5L12 21Z" fill="white" stroke="#004370" strokeWidth="0.5" />
          {/* Point central */}
          <circle cx="12" cy="12" r="2" fill="#004370" />
        </svg>
      </button>
    </div>
  )
}

export default MapControls
