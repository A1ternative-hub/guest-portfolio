import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '@fontsource-variable/geist'
import '@fontsource-variable/geist-mono'
import '@fontsource/instrument-serif/latin-400.css'
import '@fontsource/instrument-serif/latin-400-italic.css'
import './styles/tokens.css'
import './styles/base.css'
import './styles/hero.css'
import './styles/sections.css'
import './styles/modal.css'
import './styles/responsive.css'
import { initPerformanceMode, watchFrameHealth } from './hooks/useMediaQuery'
import App from './App'

initPerformanceMode()
createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
watchFrameHealth()
