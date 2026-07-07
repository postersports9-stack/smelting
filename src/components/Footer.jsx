import { Link } from 'react-router-dom'
import { MapPin, Phone, Mail } from 'lucide-react'
import LogoMark from './LogoMark.jsx'
import { COMPANY, NAV_LINKS } from '../data/company.js'

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-navy-950">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-2 lg:grid-cols-4 lg:px-8">
        {/* Бренд */}
        <div>
          <div className="flex items-center gap-3 text-white">
            <LogoMark size={38} />
            <span className="display-title text-lg font-semibold">Смелт-Инг ДОО</span>
          </div>
          <p className="mt-4 text-sm leading-relaxed text-steel">
            Проектирање, производство и инсталација на електро материјали од {COMPANY.founded} година.
          </p>
          <p className="tech-label mt-5 border-l-2 border-brand pl-3 text-steel-dark">
            ISO 9001 · ISO 14001 · ISO 45001
          </p>
        </div>

        {/* Сектори */}
        <nav aria-label="Сектори — футер">
          <h2 className="tech-label mb-4 text-brand">Сектори</h2>
          <ul className="space-y-2.5">
            {NAV_LINKS.filter((l) => l.to !== '/').map((l) => (
              <li key={l.to}>
                <Link
                  to={l.to}
                  className="cursor-pointer text-sm text-steel transition-colors duration-200 hover:text-brand"
                >
                  <span className="mr-2 font-mono text-[11px] text-steel-dark">{l.num}</span>
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        {/* Скопје */}
        <div>
          <h2 className="tech-label mb-4 text-brand">{COMPANY.hq.label}</h2>
          <ul className="space-y-3 text-sm text-steel">
            <li className="flex gap-2.5">
              <MapPin size={15} strokeWidth={2} className="mt-0.5 shrink-0 text-brand" aria-hidden="true" />
              <span>
                {COMPANY.hq.address}
                <br />
                {COMPANY.hq.city}
              </span>
            </li>
            <li className="flex items-center gap-2.5">
              <Phone size={15} strokeWidth={2} className="shrink-0 text-brand" aria-hidden="true" />
              <a href={`tel:${COMPANY.hq.phone.replace(/\s/g, '')}`} className="cursor-pointer font-mono text-[13px] hover:text-brand">
                {COMPANY.hq.phone}
              </a>
            </li>
            <li className="flex items-center gap-2.5">
              <Mail size={15} strokeWidth={2} className="shrink-0 text-brand" aria-hidden="true" />
              <a href={`mailto:${COMPANY.hq.email}`} className="cursor-pointer font-mono text-[13px] hover:text-brand">
                {COMPANY.hq.email}
              </a>
            </li>
          </ul>
        </div>

        {/* Велес */}
        <div>
          <h2 className="tech-label mb-4 text-brand">{COMPANY.factory.label}</h2>
          <ul className="space-y-3 text-sm text-steel">
            <li className="flex gap-2.5">
              <MapPin size={15} strokeWidth={2} className="mt-0.5 shrink-0 text-brand" aria-hidden="true" />
              <span>
                {COMPANY.factory.address}
                <br />
                {COMPANY.factory.city}
              </span>
            </li>
            <li className="flex items-center gap-2.5">
              <Phone size={15} strokeWidth={2} className="shrink-0 text-brand" aria-hidden="true" />
              <a href={`tel:${COMPANY.factory.phone.replace(/\s/g, '')}`} className="cursor-pointer font-mono text-[13px] hover:text-brand">
                {COMPANY.factory.phone}
              </a>
            </li>
            <li className="border-t border-white/10 pt-3">
              <span className="tech-label text-steel-dark">Работно време</span>
              <br />
              <span className="font-mono text-[13px]">{COMPANY.workHours}</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-4 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
          <p className="tech-label text-steel-dark">
            © {new Date().getFullYear()} {COMPANY.name} — Сите права задржани
          </p>
          <p className="tech-label text-steel-dark">
            41°59′N 21°26′E <span className="mx-2 text-brand">/</span> Скопје · Велес
          </p>
        </div>
      </div>
    </footer>
  )
}
