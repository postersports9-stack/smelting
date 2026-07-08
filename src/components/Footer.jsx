import { Link } from 'react-router-dom'
import { MapPin, Phone, Mail } from 'lucide-react'
import { getCompany, getNavLinks } from '../data/company.js'
import { useLang, useLocalePath } from '../i18n.jsx'

export default function Footer() {
  const lang = useLang()
  const lp = useLocalePath()
  const COMPANY = getCompany(lang)
  const NAV_LINKS = getNavLinks(lang)

  return (
    <footer className="grid-dark bg-green-950 text-green-100">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-2 lg:grid-cols-4 lg:px-8">
        {/* Бренд */}
        <div>
          <div className="flex items-center gap-3">
            <img src="/images/logo.jpg" alt="" width="42" height="42" className="h-10 w-10 border border-white/20 object-contain" />
            <span className="display-title text-lg font-semibold text-white">{COMPANY.name}</span>
          </div>
          <p className="mt-4 text-sm leading-relaxed text-green-100/80">{COMPANY.tagline}</p>
          <p className="tech-label mt-5 border-l-2 border-green-500 pl-3 text-green-100/60">
            ISO 9001 · ISO 14001 · ISO 45001
          </p>
        </div>

        {/* Страници */}
        <nav aria-label={lang === 'en' ? 'Pages — footer' : 'Страници — футер'}>
          <h2 className="tech-label mb-4 text-green-100/60">{lang === 'en' ? 'Pages' : 'Страници'}</h2>
          <ul className="space-y-2.5">
            {NAV_LINKS.map((l) => (
              <li key={l.to}>
                <Link to={lp(l.to)} className="cursor-pointer text-sm text-green-100/80 transition-colors duration-200 hover:text-white">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        {/* Локации */}
        {[COMPANY.hq, COMPANY.factory].map((loc) => (
          <div key={loc.label}>
            <h2 className="tech-label mb-4 text-green-100/60">{loc.label}</h2>
            <ul className="space-y-3 text-sm text-green-100/80">
              <li className="flex gap-2.5">
                <MapPin size={15} strokeWidth={2} className="mt-0.5 shrink-0 text-green-500" aria-hidden="true" />
                <span>
                  {loc.address}
                  <br />
                  {loc.city}
                </span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone size={15} strokeWidth={2} className="shrink-0 text-green-500" aria-hidden="true" />
                <a href={`tel:${loc.phone.replace(/\s/g, '')}`} className="cursor-pointer num text-[13px] hover:text-white">
                  {loc.phone}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail size={15} strokeWidth={2} className="shrink-0 text-green-500" aria-hidden="true" />
                <a href={`mailto:${loc.email}`} className="cursor-pointer num text-[13px] hover:text-white">
                  {loc.email}
                </a>
              </li>
            </ul>
          </div>
        ))}
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-4 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
          <p className="tech-label text-green-100/50">
            © {new Date().getFullYear()} {COMPANY.name} — {lang === 'en' ? 'All rights reserved' : 'Сите права задржани'}
          </p>
          <p className="tech-label text-green-100/50">{COMPANY.workHours}</p>
        </div>
      </div>
    </footer>
  )
}
