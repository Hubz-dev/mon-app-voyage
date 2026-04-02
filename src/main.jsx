import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

// StrictMode retiré car il provoque un double-montage qui casse l'init MapLibre v5
createRoot(document.getElementById('root')).render(<App />)
