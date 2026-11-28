import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
// Selectable design styles, each scoped to <html data-skin="…"> (see src/themes/index.js).
import './themes/synthwave.css'
import './themes/hud.css'
import './themes/nes.css'
import './themes/deepsea.css'
import './themes/arcade.css'
import './themes/bento.css'
import './themes/brutalist.css'
import './themes/swiss.css'
import './themes/glass.css'
import './themes/y2k.css'
import './themes/sketch.css'
import './themes/terminal.css'
import './themes/mono.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
