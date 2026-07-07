import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import CornerTicks from './CornerTicks.jsx'

// Завршна CTA лента — повик за Б2Б понуда
export default function CTABand({
  title = 'Подготвуваме техничка понуда за вашиот проект',
  text = 'Испратете спецификација на проектот — нашиот инженерски тим одговара во рок од 48 часа со детална понуда и техничка документација.',
}) {
  return (
    <section className="bp-grid-yellow border-t border-white/10 bg-navy-950">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="relative flex flex-col gap-8 border border-brand/40 bg-navy-900 p-8 sm:p-12 lg:flex-row lg:items-center lg:justify-between">
          <CornerTicks />
          <div className="max-w-2xl">
            <h2 className="display-title text-2xl font-semibold text-white sm:text-3xl">{title}</h2>
            <p className="mt-3 text-sm leading-relaxed text-steel sm:text-base">{text}</p>
          </div>
          <Link
            to="/kontakt"
            className="group inline-flex shrink-0 cursor-pointer items-center gap-3 border border-brand bg-brand px-7 py-4 font-display text-sm font-semibold uppercase tracking-wider text-navy-900 transition-colors duration-200 hover:bg-transparent hover:text-brand"
          >
            Побарај понуда
            <ArrowRight size={17} strokeWidth={2.2} className="transition-transform duration-200 group-hover:translate-x-1" />
          </Link>
        </div>
      </div>
    </section>
  )
}
