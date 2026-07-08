import { useEffect } from 'react'
import { Routes, Route, useLocation } from 'react-router-dom'
import { LangProvider } from './i18n.jsx'
import Navbar from './components/Navbar.jsx'
import Footer from './components/Footer.jsx'
import Pocetna from './pages/Pocetna.jsx'
import ZaNas from './pages/ZaNas.jsx'
import Kabli from './pages/Kabli.jsx'
import Oprema from './pages/Oprema.jsx'
import Zastita from './pages/Zastita.jsx'
import Dodatoci from './pages/Dodatoci.jsx'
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

// Истите страници се служат на / (мк) и на /en (en)
function Site({ lang }) {
  return (
    <LangProvider lang={lang}>
      <div className="flex min-h-svh flex-col bg-white">
        <ScrollToTop />
        <Navbar />
        <main className="flex-1">
          <Routes>
            <Route index element={<Pocetna />} />
            <Route path="za-nas" element={<ZaNas />} />
            <Route path="kabli" element={<Kabli />} />
            <Route path="oprema" element={<Oprema />} />
            <Route path="zastita" element={<Zastita />} />
            <Route path="dodatoci" element={<Dodatoci />} />
            <Route path="sertifikati" element={<Sertifikati />} />
            <Route path="kontakt" element={<Kontakt />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </LangProvider>
  )
}

export default function App() {
  return (
    <Routes>
      <Route path="/en/*" element={<Site lang="en" />} />
      <Route path="/*" element={<Site lang="mk" />} />
    </Routes>
  )
}
