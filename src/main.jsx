import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import './index.css'
import App from './App.jsx'

// Заклучена висина на екранот (--vh) — мобилните прелистувачи ја менуваат
// висината на viewport-от кога лентата се крие/појавува при скрол, што ја
// растегнува херој-сликата. Мериме еднаш и ажурираме само при промена на
// ширина (ротација), никогаш при промена само на висина (лента на прелистувач).
function setVh() {
  document.documentElement.style.setProperty('--vh', `${window.innerHeight * 0.01}px`)
}
setVh()
let lastVw = window.innerWidth
window.addEventListener('resize', () => {
  if (window.innerWidth !== lastVw) {
    lastVw = window.innerWidth
    setVh()
  }
})

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>,
)
