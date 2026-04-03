import { useState, useRef, useEffect } from 'react'

const SIZE = 130

function defaultPos() {
  return {
    x: window.innerWidth - SIZE - 24,
    y: window.innerHeight - SIZE - 24,
  }
}

function chatPos() {
  return {
    x: 16,
    y: window.innerHeight - window.innerHeight * 0.5 - SIZE / 2,
  }
}

function drawerPos() {
  const drawerWidth = Math.min(600, window.innerWidth)
  const drawerLeft = (window.innerWidth - drawerWidth) / 2
  return {
    x: drawerLeft + 12,
    y: window.innerHeight - 220 - SIZE / 2,
  }
}

function Montgolfiere({ chatOpen, setChatOpen, drawerOpen }) {
  const [pos, setPos] = useState(defaultPos)
  const [dragging, setDragging] = useState(false)
  const dragRef = useRef({ startX: 0, startY: 0, originX: 0, originY: 0, moved: false })
  const touchActive = useRef(false)

  // Repositionnement automatique selon le contexte
  useEffect(() => {
    if (drawerOpen) setPos(drawerPos())
    else if (chatOpen) setPos(chatPos())
    else setPos(defaultPos())
  }, [chatOpen, drawerOpen])

  function onDragStart(e) {
    if (e.touches) {
      touchActive.current = true
    } else {
      // Ignorer le mousedown synthétique généré après un touch
      if (touchActive.current) return
    }
    e.preventDefault()
    const clientX = e.touches ? e.touches[0].clientX : e.clientX
    const clientY = e.touches ? e.touches[0].clientY : e.clientY
    dragRef.current = { startX: clientX, startY: clientY, originX: pos.x, originY: pos.y, moved: false }
    setDragging(true)

    function onMove(e) {
      const cx = e.touches ? e.touches[0].clientX : e.clientX
      const cy = e.touches ? e.touches[0].clientY : e.clientY
      const dx = cx - dragRef.current.startX
      const dy = cy - dragRef.current.startY
      if (Math.abs(dx) > 4 || Math.abs(dy) > 4) dragRef.current.moved = true
      setPos({ x: dragRef.current.originX + dx, y: dragRef.current.originY + dy })
    }

    function onEnd() {
      setDragging(false)
      // Délai pour bloquer le mousedown synthétique que le navigateur génère après touchend
      setTimeout(() => { touchActive.current = false }, 300)
      // Si pas de déplacement significatif → c'est un clic
      if (!dragRef.current.moved) {
        setChatOpen(o => !o)
      }
      document.removeEventListener('mousemove', onMove)
      document.removeEventListener('mouseup', onEnd)
      document.removeEventListener('touchmove', onMove)
      document.removeEventListener('touchend', onEnd)
    }

    document.addEventListener('mousemove', onMove)
    document.addEventListener('mouseup', onEnd)
    document.addEventListener('touchmove', onMove, { passive: false })
    document.addEventListener('touchend', onEnd)
  }

  return (
    <button
      className={`montgolfiere${dragging ? ' dragging' : ''}`}
      style={{ left: pos.x, top: pos.y }}
      onMouseDown={onDragStart}
      onTouchStart={onDragStart}
      aria-label={chatOpen ? 'Fermer le chat' : 'Ouvrir le chat'}
    >
      <img src="/src/assets/logo1.png" alt="Montgolfière" draggable={false} />
    </button>
  )
}

export default Montgolfiere
