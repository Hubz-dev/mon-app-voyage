import { useState, useRef, useEffect } from 'react'

const INITIAL_MESSAGES = [
  { role: 'ai', text: 'Bonjour ! Je suis votre assistant voyage. Comment puis-je vous aider ?' },
]

// Seuils de snap en fraction de la hauteur de l'écran
const SNAP_CLOSE = 0.2
const SNAP_EXPANDED = 0.72

function ChatPanel() {
  const [isOpen, setIsOpen] = useState(false)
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

  function handleOpen() {
    setIsOpen(true)
    setIsExpanded(false)
    panelRef.current.style.height = ''
  }

  function handleClose() {
    setIsOpen(false)
    setIsExpanded(false)
    panelRef.current.style.height = ''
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
    <>
      <button
        className={`chat-fab${isOpen ? ' chat-fab--active' : ''}`}
        onClick={isOpen ? handleClose : handleOpen}
        aria-label={isOpen ? 'Fermer le chat' : 'Ouvrir le chat'}
      >
        {isOpen ? '✕' : '💬'}
      </button>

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
            <div className="chat-header-info">
              <span className="chat-header-icon">✈</span>
              <span className="chat-header-title">Assistant Voyage</span>
            </div>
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
    </>
  )
}

export default ChatPanel
