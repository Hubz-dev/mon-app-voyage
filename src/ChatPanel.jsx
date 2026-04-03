import { useState, useRef, useEffect } from 'react'

const INITIAL_MESSAGES = [
  { role: 'ai', text: 'Bonjour ! Je suis votre assistant voyage. Comment puis-je vous aider ?' },
]

// Seuils de snap en fraction de la hauteur de l'écran
const SNAP_CLOSE = 0.2
const SNAP_EXPANDED = 0.72

function ChatPanel({ isOpen, setIsOpen }) {
  const [isExpanded, setIsExpanded] = useState(false)
  const [messages, setMessages] = useState(INITIAL_MESSAGES)
  const [input, setInput] = useState('')
  const messagesEndRef = useRef(null)
  const panelRef = useRef(null)
  const dragRef = useRef({ dragging: false, startY: 0, startHeight: 0 })

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages])

  function sendMessage() {
    const text = input.trim()
    if (!text) return
    setMessages(prev => [...prev, { role: 'user', text }])
    setInput('')
    setTimeout(() => {
      setMessages(prev => [
        ...prev,
        { role: 'ai', text: 'Je suis votre assistant voyage, comment puis-je vous aider ?' },
      ])
    }, 600)
  }

  function handleKeyDown(e) {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      sendMessage()
    }
  }

  // Écoute le clavier virtuel via visualViewport (iOS + Android)
  useEffect(() => {
    const vv = window.visualViewport
    if (!vv || !isOpen) return

    function onViewportResize() {
      if (!panelRef.current) return
      const available = vv.height
      const current = panelRef.current.offsetHeight
      if (current > available * 0.95) {
        panelRef.current.style.height = `${available * 0.95}px`
      }
    }

    vv.addEventListener('resize', onViewportResize)
    return () => vv.removeEventListener('resize', onViewportResize)
  }, [isOpen])

  useEffect(() => {
    if (panelRef.current) panelRef.current.style.height = ''
    if (!isOpen) setIsExpanded(false)
  }, [isOpen])

  function handleClose() {
    setIsOpen(false)
  }

  function onDragStart(e) {
    if (!isOpen) return
    const clientY = e.touches ? e.touches[0].clientY : e.clientY
    dragRef.current = {
      dragging: true,
      startY: clientY,
      startHeight: panelRef.current.offsetHeight,
    }
    // Désactive la transition pendant le drag
    panelRef.current.style.transition = 'none'

    const move = (e) => {
      if (!dragRef.current.dragging) return
      e.preventDefault()
      const y = e.touches ? e.touches[0].clientY : e.clientY
      const delta = dragRef.current.startY - y
      const newHeight = Math.max(60, dragRef.current.startHeight + delta)
      panelRef.current.style.height = `${newHeight}px`
    }

    const end = () => {
      if (!dragRef.current.dragging) return
      dragRef.current.dragging = false
      document.removeEventListener('mousemove', move)
      document.removeEventListener('mouseup', end)
      document.removeEventListener('touchmove', move)
      document.removeEventListener('touchend', end)

      const ratio = panelRef.current.offsetHeight / window.innerHeight
      // Réactive la transition avant le snap
      panelRef.current.style.transition = ''
      panelRef.current.style.height = ''

      if (ratio < SNAP_CLOSE) {
        handleClose()
      } else if (ratio < SNAP_EXPANDED) {
        setIsOpen(true)
        setIsExpanded(false)
      } else {
        setIsOpen(true)
        setIsExpanded(true)
      }
    }

    if (e.touches) {
      document.addEventListener('touchmove', move, { passive: false })
      document.addEventListener('touchend', end)
    } else {
      document.addEventListener('mousemove', move)
      document.addEventListener('mouseup', end)
    }
  }

  return (
    <div
      ref={panelRef}
        className={`chat-panel${isOpen ? ' open' : ''}${isExpanded ? ' expanded' : ''}`}
      >
        <div
          className="chat-header"
          onMouseDown={onDragStart}
          onTouchStart={onDragStart}
        >
          <div className="chat-handle" aria-hidden="true" />
          <div className="chat-header-row">
            <div className="chat-header-actions">
              <button
                className="chat-action-btn"
                onClick={() => setIsExpanded(e => !e)}
                aria-label={isExpanded ? 'Réduire' : 'Agrandir'}
                title={isExpanded ? 'Réduire' : 'Agrandir'}
              >
                {isExpanded ? '↓' : '↑'}
              </button>
              <button
                className="chat-action-btn"
                onClick={handleClose}
                aria-label="Fermer"
              >
                ✕
              </button>
            </div>
          </div>
        </div>

        <div className="chat-messages">
          {messages.map((msg, i) => (
            <div key={i} className={`chat-bubble chat-bubble--${msg.role}`}>
              {msg.text}
            </div>
          ))}
          <div ref={messagesEndRef} />
        </div>

        <div className="chat-input-row">
          <input
            className="chat-input"
            value={input}
            onChange={e => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Posez votre question…"
            aria-label="Message"
          />
          <button
            className="chat-send-btn"
            onClick={sendMessage}
            aria-label="Envoyer"
            disabled={!input.trim()}
          >
            ↑
          </button>
        </div>
      </div>
  )
}

export default ChatPanel
