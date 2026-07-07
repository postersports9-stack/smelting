import { useEffect } from 'react'
import { Routes, Route, useLocation } from 'react-router-dom'
import Navbar from './components/Navbar.jsx'
import Footer from './components/Footer.jsx'
import Pocetna from './pages/Pocetna.jsx'
import Proizvodstvo from './pages/Proizvodstvo.jsx'
import Zazemjuvanje from './pages/Zazemjuvanje.jsx'
import Trgovija from './pages/Trgovija.jsx'
import Sertifikati from './pages/Sertifikati.jsx'
import Kontakt from './pages/Kontakt.jsx'

// Ресетирање на скролот при промена на рута
function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])
  return null
}

export default function App() {
  return (
    <div className="flex min-h-dvh flex-col bg-navy-900">
      <ScrollToTop />
      <Navbar />
      <main className="flex-1">
        <Routes>
          <Route path="/" element={<Pocetna />} />
          <Route path="/proizvodstvo" element={<Proizvodstvo />} />
          <Route path="/zazemjuvanje" element={<Zazemjuvanje />} />
          <Route path="/trgovija" element={<Trgovija />} />
          <Route path="/sertifikati" element={<Sertifikati />} />
          <Route path="/kontakt" element={<Kontakt />} />
        </Routes>
      </main>
      <Footer />
    </div>
  )
}
