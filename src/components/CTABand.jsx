import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import CornerTicks from './CornerTicks.jsx'
import { useLang, useLocalePath } from '../i18n.jsx'

const DEFAULTS = {
  mk: {
    title: 'Ви треба понуда?',
    text: 'Пратете список или нацрт. Одговараме за 48 часа.',
    button: 'Побарај понуда',
  },
  en: {
    title: 'Need a quote?',
    text: 'Send us a list or a drawing. We reply within 48 hours.',
    button: 'Request a quote',
  },
}

// Завршна CTA лента — темнозелена
export default function CTABand({ title, text }) {
  const lang = useLang()
  const lp = useLocalePath()
  const d = DEFAULTS[lang]

  return (
    <section className="grid-dark border-t border-white/10 bg-green-950">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="relative flex flex-col gap-8 border border-white/15 p-8 sm:p-12 lg:flex-row lg:items-center lg:justify-between">
          <CornerTicks color="border-green-500" />
          <div className="max-w-2xl">
            <h2 className="display-title text-2xl font-semibold text-white sm:text-3xl">{title ?? d.title}</h2>
            <p className="mt-3 text-sm leading-relaxed text-green-100/80 sm:text-base">{text ?? d.text}</p>
          </div>
          <Link
            to={lp('/kontakt')}
            className="group inline-flex shrink-0 cursor-pointer items-center gap-3 border border-white bg-white px-7 py-4 font-display text-sm font-semibold uppercase tracking-wider text-green-950 transition-colors duration-200 hover:bg-transparent hover:text-white"
          >
            {d.button}
            <ArrowRight size={17} strokeWidth={2.2} className="transition-transform duration-200 group-hover:translate-x-1" />
          </Link>
        </div>
      </div>
    </section>
  )
}
