import { Link } from 'react-router-dom'
import { ArrowRight, Factory, ShieldCheck, Cable, Award, Quote } from 'lucide-react'
import CornerTicks from '../components/CornerTicks.jsx'
import StatBlock from '../components/StatBlock.jsx'
import SectionTitle from '../components/SectionTitle.jsx'
import CTABand from '../components/CTABand.jsx'
import { COMPANY, SECTORS } from '../data/company.js'

const SECTOR_ICONS = { '01': Factory, '02': ShieldCheck, '03': Cable, '04': Award }

const SCOPE_ROWS = [
  { year: '1996', text: 'Основање на Смелт-Инг ДОО во Скопје — трговија со електроматеријали.' },
  { year: '2003', text: 'Отворен производствен погон во Велес — командни и дистрибутивни ормари.' },
  { year: '2010', text: 'Воведена програма за заземјување и громобранска заштита (Cadweld технологија).' },
  { year: '2017', text: 'TÜV Rheinland сертификација — интегриран систем ISO 9001 / 14001 / 45001.' },
  { year: 'Денес', text: 'Комплетен инженеринг циклус: проектирање → производство → инсталација → надзор.' },
]

export default function Pocetna() {
  return (
    <>
      {/* ─── Херој ─────────────────────────────────────────────── */}
      <section className="bp-grid relative border-b border-white/10 bg-navy-900">
        <div className="mx-auto max-w-7xl px-4 pb-16 pt-14 sm:px-6 sm:pb-24 sm:pt-20 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-[1.5fr_1fr] lg:gap-14">
            <div>
              <p className="tech-label mb-6 inline-block border border-white/15 px-3 py-1.5 text-steel">
                Основана {COMPANY.founded} <span className="mx-2 text-brand">/</span> Скопје · Велес
              </p>
              <h1 className="display-title text-5xl font-semibold text-white sm:text-6xl lg:text-7xl">
                Смелт-Инг
                <span className="mt-2 block text-2xl font-medium text-steel sm:text-3xl lg:text-4xl">
                  Проектирање и производство на електро материјали
                </span>
              </h1>

              <blockquote className="relative mt-10 max-w-2xl border-l-2 border-brand bg-navy-850/70 p-6">
                <Quote size={18} strokeWidth={2} className="mb-3 text-brand" aria-hidden="true" />
                <p className="text-base leading-relaxed text-white sm:text-lg">„{COMPANY.motto}“</p>
              </blockquote>

              <div className="mt-10 flex flex-wrap gap-4">
                <Link
                  to="/kontakt"
                  className="group inline-flex cursor-pointer items-center gap-3 border border-brand bg-brand px-7 py-4 font-display text-sm font-semibold uppercase tracking-wider text-navy-900 transition-colors duration-200 hover:bg-transparent hover:text-brand"
                >
                  Побарај понуда
                  <ArrowRight size={17} strokeWidth={2.2} className="transition-transform duration-200 group-hover:translate-x-1" />
                </Link>
                <a
                  href="#sektori"
                  className="inline-flex cursor-pointer items-center gap-3 border border-white/25 px-7 py-4 font-display text-sm font-semibold uppercase tracking-wider text-white transition-colors duration-200 hover:border-brand hover:text-brand"
                >
                  Нашите сектори
                </a>
              </div>
            </div>

            {/* Метрики */}
            <div className="relative border border-white/10 bg-navy-900/50 p-5">
              <CornerTicks />
              <p className="tech-label mb-4 text-steel-dark">Инженерски опсег / {COMPANY.founded}—денес</p>
              <div className="grid grid-cols-2 gap-3">
                <StatBlock value="30" label="Години искуство" sub="Континуирано работење од 1996" />
                <StatBlock value="03" label="ISO сертификати" sub="TÜV Rheinland верификација" />
                <StatBlock value="02" label="Локации" sub="Седиште Скопје · Погон Велес" />
                <StatBlock value="500+" label="Реализирани проекти" sub="Индустрија, енергетика, градежништво" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── Лента со дејности ─────────────────────────────────── */}
      <div aria-hidden="true" className="overflow-hidden border-b border-white/10 bg-navy-950 py-3">
        <p className="tech-label whitespace-nowrap text-center text-steel-dark">
          Проектирање <span className="mx-4 text-brand">■</span> Производство
          <span className="mx-4 text-brand">■</span> Инсталација
          <span className="mx-4 text-brand">■</span> Заземјување
          <span className="mx-4 text-brand">■</span> Громобранска заштита
          <span className="mx-4 text-brand">■</span> Трговија на големо
        </p>
      </div>

      {/* ─── Мрежа со сектори ──────────────────────────────────── */}
      <section id="sektori" className="bg-navy-900 py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionTitle
            num="Прегл. / 01–04"
            title="Сектори на работење"
            lead="Четири интегрирани сектори кои го покриваат целиот животен циклус на електро инфраструктурата — од технички нацрт до пуштање во употреба."
          />
          <div className="grid gap-px border border-white/10 bg-white/10 sm:grid-cols-2">
            {SECTORS.map((s) => {
              const Icon = SECTOR_ICONS[s.num]
              return (
                <Link
                  key={s.num}
                  to={s.to}
                  className="group relative cursor-pointer bg-navy-900 p-7 transition-colors duration-200 hover:bg-navy-850 sm:p-9"
                >
                  <div className="flex items-start justify-between">
                    <Icon size={26} strokeWidth={1.8} className="text-brand" aria-hidden="true" />
                    <span className="font-mono text-sm text-steel-dark transition-colors duration-200 group-hover:text-brand">
                      {s.num}
                    </span>
                  </div>
                  <h3 className="display-title mt-5 text-xl font-semibold text-white sm:text-2xl">{s.title}</h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-steel">{s.short}</p>
                  <ul className="mt-5 space-y-1.5 border-t border-white/10 pt-4">
                    {s.items.map((item) => (
                      <li key={item} className="flex items-center gap-2.5 text-[13px] text-steel">
                        <span aria-hidden="true" className="h-1 w-1 bg-brand" />
                        {item}
                      </li>
                    ))}
                  </ul>
                  <span className="mt-6 inline-flex items-center gap-2 font-display text-[13px] font-semibold uppercase tracking-widest text-brand">
                    Дознај повеќе
                    <ArrowRight size={14} strokeWidth={2.2} className="transition-transform duration-200 group-hover:translate-x-1" aria-hidden="true" />
                  </span>
                </Link>
              )
            })}
          </div>
        </div>
      </section>

      {/* ─── Инженерски опсег од 1996 ──────────────────────────── */}
      <section className="bp-grid-fine border-t border-white/10 bg-navy-950 py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionTitle
            num="Историјат / 1996"
            title="Три децении инженерска прецизност"
            lead="Од локален трговец со електроматеријали до интегриран производител со сопствен погон и меѓународно сертифициран систем за квалитет."
          />
          <ol className="border-l border-white/15">
            {SCOPE_ROWS.map((r) => (
              <li key={r.year} className="relative pb-8 pl-8 last:pb-0">
                <span aria-hidden="true" className="absolute -left-[5px] top-1.5 h-[9px] w-[9px] border border-brand bg-navy-950" />
                <p className="font-mono text-sm font-semibold text-brand">{r.year}</p>
                <p className="mt-1 max-w-2xl text-sm leading-relaxed text-steel sm:text-base">{r.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <CTABand />
    </>
  )
}
