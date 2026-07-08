import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { Menu, X, Phone } from 'lucide-react'
import { getCompany, getNavLinks } from '../data/company.js'
import { useLang, useLocalePath } from '../i18n.jsx'

function FlagMK(props) {
  return (
    <svg viewBox="0 0 28 20" aria-hidden="true" {...props}>
      <rect width="28" height="20" fill="#ce2028" />
      <g fill="#f9d616">
        <polygon points="12.2,0 15.8,0 14,10" />
        <polygon points="12.2,20 15.8,20 14,10" />
        <polygon points="0,8.4 0,11.6 14,10" />
        <polygon points="28,8.4 28,11.6 14,10" />
        <polygon points="0,0 4.4,0 14,10 0,3.1" />
        <polygon points="28,0 23.6,0 14,10 28,3.1" />
        <polygon points="0,20 4.4,20 14,10 0,16.9" />
        <polygon points="28,20 23.6,20 14,10 28,16.9" />
      </g>
      <circle cx="14" cy="10" r="4.9" fill="#ce2028" />
      <circle cx="14" cy="10" r="3.9" fill="#f9d616" />
    </svg>
  )
}

function FlagUK(props) {
  return (
    <svg viewBox="0 0 28 20" aria-hidden="true" {...props}>
      <rect width="28" height="20" fill="#012169" />
      <path d="M0,0 L28,20 M28,0 L0,20" stroke="#ffffff" strokeWidth="4" />
      <path d="M0,0 L28,20 M28,0 L0,20" stroke="#c8102e" strokeWidth="1.8" />
      <path d="M14,0 V20 M0,10 H28" stroke="#ffffff" strokeWidth="6.5" />
      <path d="M14,0 V20 M0,10 H28" stroke="#c8102e" strokeWidth="4" />
    </svg>
  )
}

// Преклопник на јазик — знамиња. Ја чува тековната страница при промена.
function LangSwitch({ className = '', light = false }) {
  const lang = useLang()
  const { pathname } = useLocation()
  const base = pathname.replace(/^\/en(?=\/|$)/, '') || '/'
  const enPath = base === '/' ? '/en' : `/en${base}`

  const flagCls = (active) =>
    `block cursor-pointer border p-0.5 transition-all duration-200 ${
      active
        ? `${light ? 'border-white/70' : 'border-green-600'} opacity-100`
        : 'border-transparent opacity-50 hover:opacity-100'
    }`

  return (
    <div role="group" aria-label={lang === 'en' ? 'Language' : 'Јазик'} className={`flex items-center gap-1.5 ${className}`}>
      <Link to={base} aria-label="Македонски" aria-current={lang === 'mk' ? 'true' : undefined} className={flagCls(lang === 'mk')}>
        <FlagMK className="h-4 w-6" />
      </Link>
      <Link to={enPath} aria-label="English" aria-current={lang === 'en' ? 'true' : undefined} className={flagCls(lang === 'en')}>
        <FlagUK className="h-4 w-6" />
      </Link>
    </div>
  )
}

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const lang = useLang()
  const lp = useLocalePath()
  const COMPANY = getCompany(lang)
  const NAV_LINKS = getNavLinks(lang)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Проѕирна на врв — цврста при скрол или отворено мени
  const solid = scrolled || open

  const linkClass = ({ isActive }) =>
    `relative cursor-pointer px-3 py-2 font-display text-[13px] font-medium uppercase tracking-widest transition-colors duration-200 ${
      isActive
        ? solid
          ? 'text-green-700'
          : 'text-white'
        : solid
          ? 'text-ink hover:text-green-700'
          : 'text-white/80 hover:text-white'
    }`

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 border-b transition-colors duration-300 ${
        solid ? 'border-line bg-white/95 backdrop-blur-sm' : 'border-transparent bg-transparent'
      }`}
    >
      {/* Сервисна лента */}
      <div className={`hidden border-b transition-colors duration-300 md:block ${solid ? 'border-line bg-surface' : 'border-white/15 bg-transparent'}`}>
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-1.5 sm:px-6 lg:px-8">
          <p className={`tech-label transition-colors duration-300 ${solid ? 'text-muted' : 'text-white/70'}`}>
            {lang === 'en' ? 'Electrical equipment and materials' : 'Електро опрема и материјали'}{' '}
            <span className={`mx-2 ${solid ? 'text-green-600' : 'text-green-100'}`}>/</span>{' '}
            {lang === 'en' ? `since ${COMPANY.founded}` : `од ${COMPANY.founded}`}
          </p>
          <div className="flex items-center gap-6">
            <a
              href={`tel:${COMPANY.hq.phone.replace(/\s/g, '')}`}
              className={`tech-label inline-flex cursor-pointer items-center gap-2 transition-colors duration-200 ${
                solid ? 'text-muted hover:text-green-700' : 'text-white/70 hover:text-white'
              }`}
            >
              <Phone size={12} strokeWidth={2} aria-hidden="true" />
              {COMPANY.hq.phone}
            </a>
            <LangSwitch light={!solid} />
          </div>
        </div>
      </div>

      {/* Главна навигација */}
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        <Link to={lp('/')} className="flex cursor-pointer items-center gap-3" aria-label={lang === 'en' ? 'Smelt-Ing — home' : 'Смелт-Инг — почетна'}>
          <img src="/images/logo.jpg" alt="" width="46" height="46" className="h-11 w-11 object-contain" />
          <span className="leading-tight">
            <span className={`display-title block text-lg font-semibold transition-colors duration-300 ${solid ? 'text-green-950' : 'text-white'}`}>
              {lang === 'en' ? 'Smelt-Ing' : 'Смелт-Инг'}
            </span>
            <span className={`tech-label block text-[10px] transition-colors duration-300 ${solid ? 'text-muted' : 'text-white/70'}`}>
              {lang === 'en' ? 'LLC Skopje' : 'ДОО Скопје'}
            </span>
          </span>
        </Link>

        <nav aria-label={lang === 'en' ? 'Main navigation' : 'Главна навигација'} className="hidden items-center gap-0.5 lg:flex">
          {NAV_LINKS.map((l) => (
            <NavLink key={l.to} to={lp(l.to)} className={linkClass}>
              {({ isActive }) => (
                <>
                  {l.label}
                  {isActive && <span aria-hidden="true" className={`absolute inset-x-3 -bottom-px h-0.5 ${solid ? 'bg-green-600' : 'bg-white'}`} />}
                </>
              )}
            </NavLink>
          ))}
          <Link
            to={lp('/kontakt')}
            className={`ml-3 cursor-pointer border border-green-700 bg-green-700 px-5 py-2.5 font-display text-[13px] font-semibold uppercase tracking-widest text-white transition-colors duration-200 ${
              solid ? 'hover:bg-transparent hover:text-green-700' : 'hover:bg-green-800'
            }`}
          >
            {lang === 'en' ? 'Request a quote' : 'Побарај понуда'}
          </Link>
        </nav>

        <div className="flex items-center gap-4 lg:hidden">
          <LangSwitch className="md:hidden" light={!solid} />
          <button
            type="button"
            onClick={() => setOpen(!open)}
            aria-expanded={open}
            aria-label={open ? (lang === 'en' ? 'Close menu' : 'Затвори мени') : lang === 'en' ? 'Open menu' : 'Отвори мени'}
            className={`cursor-pointer border p-2.5 transition-colors duration-200 ${
              solid
                ? 'border-line text-green-950 hover:border-green-600 hover:text-green-700'
                : 'border-white/40 text-white hover:border-white'
            }`}
          >
            {open ? <X size={20} strokeWidth={2} /> : <Menu size={20} strokeWidth={2} />}
          </button>
        </div>
      </div>

      {/* Мобилно мени */}
      {open && (
        <nav aria-label={lang === 'en' ? 'Mobile navigation' : 'Мобилна навигација'} className="border-t border-line bg-white lg:hidden">
          <ul>
            {NAV_LINKS.map((l) => (
              <li key={l.to} className="border-b border-line">
                <NavLink
                  to={lp(l.to)}
                  onClick={() => setOpen(false)}
                  className={({ isActive }) =>
                    `block cursor-pointer px-6 py-4 font-display text-base font-medium uppercase tracking-widest transition-colors duration-200 ${
                      isActive ? 'border-l-2 border-green-600 bg-surface text-green-700' : 'text-ink hover:text-green-700'
                    }`
                  }
                >
                  {l.label}
                </NavLink>
              </li>
            ))}
            <li className="p-4">
              <Link
                to={lp('/kontakt')}
                onClick={() => setOpen(false)}
                className="block cursor-pointer border border-green-700 bg-green-700 px-5 py-3.5 text-center font-display text-sm font-semibold uppercase tracking-widest text-white"
              >
                {lang === 'en' ? 'Request a quote' : 'Побарај понуда'}
              </Link>
            </li>
          </ul>
        </nav>
      )}
    </header>
  )
}
