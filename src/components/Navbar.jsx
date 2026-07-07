import { useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { Menu, X, Phone } from 'lucide-react'
import LogoMark from './LogoMark.jsx'
import { COMPANY, NAV_LINKS } from '../data/company.js'

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const location = useLocation()

  const linkClass = ({ isActive }) =>
    `relative cursor-pointer px-3 py-2 font-display text-[13px] font-medium uppercase tracking-widest transition-colors duration-200 ${
      isActive ? 'text-brand' : 'text-steel hover:text-white'
    }`

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-navy-950/95 backdrop-blur-sm">
      {/* Сервисна лента */}
      <div className="hidden border-b border-white/10 md:block">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-1.5 sm:px-6 lg:px-8">
          <p className="tech-label text-steel-dark">
            Електро инженеринг и производство <span className="mx-2 text-brand">/</span> од {COMPANY.founded} год.
          </p>
          <a
            href={`tel:${COMPANY.hq.phone.replace(/\s/g, '')}`}
            className="tech-label inline-flex cursor-pointer items-center gap-2 text-steel transition-colors duration-200 hover:text-brand"
          >
            <Phone size={12} strokeWidth={2} aria-hidden="true" />
            {COMPANY.hq.phone}
          </a>
        </div>
      </div>

      {/* Главна навигација */}
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        <Link to="/" className="group flex cursor-pointer items-center gap-3" aria-label="Смелт-Инг — почетна">
          <span className="text-white transition-colors duration-200 group-hover:text-brand">
            <LogoMark size={42} />
          </span>
          <span className="leading-tight">
            <span className="display-title block text-lg font-semibold text-white">Смелт-Инг</span>
            <span className="tech-label block text-[10px] text-steel-dark">Electric materials · ДОО Скопје</span>
          </span>
        </Link>

        <nav aria-label="Главна навигација" className="hidden items-center gap-1 lg:flex">
          {NAV_LINKS.map((l) => (
            <NavLink key={l.to} to={l.to} end={l.to === '/'} className={linkClass}>
              {({ isActive }) => (
                <>
                  {l.label}
                  {isActive && <span aria-hidden="true" className="absolute inset-x-3 -bottom-px h-0.5 bg-brand" />}
                </>
              )}
            </NavLink>
          ))}
          <Link
            to="/kontakt"
            className="ml-4 cursor-pointer border border-brand bg-brand px-5 py-2.5 font-display text-[13px] font-semibold uppercase tracking-widest text-navy-900 transition-colors duration-200 hover:bg-transparent hover:text-brand"
          >
            Побарај понуда
          </Link>
        </nav>

        <button
          type="button"
          onClick={() => setOpen(!open)}
          aria-expanded={open}
          aria-label={open ? 'Затвори мени' : 'Отвори мени'}
          className="cursor-pointer border border-white/15 p-2.5 text-white transition-colors duration-200 hover:border-brand hover:text-brand lg:hidden"
        >
          {open ? <X size={20} strokeWidth={2} /> : <Menu size={20} strokeWidth={2} />}
        </button>
      </div>

      {/* Мобилно мени */}
      {open && (
        <nav aria-label="Мобилна навигација" className="bp-grid-fine border-t border-white/10 bg-navy-950 lg:hidden">
          <ul>
            {NAV_LINKS.map((l) => (
              <li key={l.to} className="border-b border-white/5">
                <NavLink
                  to={l.to}
                  end={l.to === '/'}
                  onClick={() => setOpen(false)}
                  className={({ isActive }) =>
                    `flex cursor-pointer items-baseline gap-4 px-6 py-4 font-display text-base font-medium uppercase tracking-widest transition-colors duration-200 ${
                      isActive ? 'border-l-2 border-brand bg-white/[0.03] text-brand' : 'text-steel hover:text-white'
                    }`
                  }
                >
                  <span className="font-mono text-[11px] text-steel-dark">{l.num}</span>
                  {l.label}
                </NavLink>
              </li>
            ))}
            <li className="p-4">
              <Link
                to="/kontakt"
                onClick={() => setOpen(false)}
                className="block cursor-pointer border border-brand bg-brand px-5 py-3.5 text-center font-display text-sm font-semibold uppercase tracking-widest text-navy-900"
              >
                Побарај понуда
              </Link>
            </li>
          </ul>
        </nav>
      )}
    </header>
  )
}
