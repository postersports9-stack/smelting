import { Link } from 'react-router-dom'
import CornerTicks from './CornerTicks.jsx'

// Заглавие на секторска страница — темна blueprint лента
export default function PageHeader({ num, title, subtitle, meta }) {
  return (
    <section className="bp-grid relative border-b border-white/10 bg-navy-900">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <nav aria-label="Патека" className="tech-label mb-8 flex flex-wrap items-center gap-2 text-steel">
          <Link to="/" className="cursor-pointer transition-colors duration-200 hover:text-brand">
            Почетна
          </Link>
          <span aria-hidden="true" className="text-steel-dark">/</span>
          <span className="text-brand">Сектор {num}</span>
        </nav>

        <div className="relative border border-white/10 bg-navy-900/60 p-6 sm:p-10">
          <CornerTicks />
          <p className="tech-label mb-4 text-brand">Сектор {num}</p>
          <h1 className="display-title max-w-4xl text-4xl font-semibold text-white sm:text-5xl lg:text-6xl">
            {title}
          </h1>
          {subtitle && <p className="mt-5 max-w-2xl text-base leading-relaxed text-steel sm:text-lg">{subtitle}</p>}
          {meta && (
            <div className="mt-8 flex flex-wrap gap-x-8 gap-y-3 border-t border-white/10 pt-5">
              {meta.map((m) => (
                <div key={m.label} className="flex items-baseline gap-2">
                  <span className="tech-label text-steel-dark">{m.label}</span>
                  <span className="font-mono text-sm font-medium text-white">{m.value}</span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
