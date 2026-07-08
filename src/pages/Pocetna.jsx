import { Link } from 'react-router-dom'
import { ArrowRight, ChevronDown } from 'lucide-react'
import ImageFrame from '../components/ImageFrame.jsx'
import StatBlock from '../components/StatBlock.jsx'
import SectionTitle from '../components/SectionTitle.jsx'
import CTABand from '../components/CTABand.jsx'
import { getCompany, getCategories } from '../data/company.js'
import { useLang, useLocalePath } from '../i18n.jsx'

const T = {
  mk: {
    badge: 'Од 1996 · Скопје и Велес',
    h1a: 'Се за електриката.',
    h1b: 'На едно место.',
    lead: 'Кабли, трансформатори, ормари, осветлување и додатоци. На залиха. Испорака низ цела Македонија.',
    cta: 'Побарај понуда',
    ctaProducts: 'Погледни производи',
    stats: [
      ['30', 'Години работа', 'Без прекин од 1996'],
      ['2500+', 'Артикли на залиха', 'Магацин во Велес'],
      ['48 ч', 'Одговор на барање', 'Понуда со цени и рокови'],
      ['3', 'ISO сертификати', 'TÜV Rheinland'],
    ],
    catNum: 'Производи',
    catTitle: 'Што нудиме',
    catLead: 'Четири категории. Се за вашиот проект — од кабел до громобран.',
    more: 'Види повеќе',
    mottoLabel: 'Нашето начело',
    trustNum: 'Доверба',
    trustTitle: 'Квалитет со потпис',
    trustLead:
      'ISO 9001, ISO 14001 и ISO 45001 — верификација од TÜV Rheinland. Секоја испорака со атест и мерен протокол.',
    trustCta: 'Види сертификати',
    trustAlt: 'Дистрибутивен трансформатор',
  },
  en: {
    badge: 'Since 1996 · Skopje and Veles',
    h1a: 'Everything electrical.',
    h1b: 'In one place.',
    lead: 'Cables, transformers, cabinets, lighting and accessories. In stock. Delivery across Macedonia.',
    cta: 'Request a quote',
    ctaProducts: 'View products',
    stats: [
      ['30', 'Years in business', 'Non-stop since 1996'],
      ['2500+', 'Items in stock', 'Warehouse in Veles'],
      ['48 h', 'Response time', 'Quote with prices and lead times'],
      ['3', 'ISO certificates', 'TÜV Rheinland'],
    ],
    catNum: 'Products',
    catTitle: 'What we offer',
    catLead: 'Four categories. Everything for your project — from cable to lightning rod.',
    more: 'See more',
    mottoLabel: 'Our principle',
    trustNum: 'Trust',
    trustTitle: 'Certified quality',
    trustLead:
      'ISO 9001, ISO 14001 and ISO 45001 — verified by TÜV Rheinland. Every delivery with a test certificate and measurement protocol.',
    trustCta: 'View certificates',
    trustAlt: 'Distribution transformer',
  },
}

export default function Pocetna() {
  const lang = useLang()
  const lp = useLocalePath()
  const t = T[lang]
  const COMPANY = getCompany(lang)
  const CATEGORIES = getCategories(lang)

  return (
    <>
      {/* ─── Херој — фотографија на цел екран ──────────────────── */}
      <section className="photo-section hero-full under-nav flex flex-col">
        <span aria-hidden="true" className="photo-bg" style={{ backgroundImage: 'url(/images/hero.webp)' }} />
        <span aria-hidden="true" className="hero-overlay" />
        <div className="mx-auto flex w-full max-w-7xl flex-1 flex-col justify-end px-4 pb-16 pt-20 sm:px-6 sm:pb-20 lg:px-8">
          <p className="tech-label mb-5 inline-block w-fit border border-white/30 bg-white/10 px-3 py-1.5 text-white backdrop-blur-sm">
            {t.badge}
          </p>
          <h1 className="display-title max-w-3xl text-5xl font-semibold text-white sm:text-7xl">
            {t.h1a}
            <span className="block text-green-100">{t.h1b}</span>
          </h1>
          <p className="mt-6 max-w-lg text-lg text-white/85">{t.lead}</p>
          <div className="mt-9 flex flex-wrap gap-4">
            <Link
              to={lp('/kontakt')}
              className="group inline-flex cursor-pointer items-center gap-3 border border-green-600 bg-green-700 px-7 py-4 font-display text-sm font-semibold uppercase tracking-wider text-white transition-colors duration-200 hover:bg-green-800"
            >
              {t.cta}
              <ArrowRight size={17} strokeWidth={2.2} className="transition-transform duration-200 group-hover:translate-x-1" />
            </Link>
            <a
              href="#kategorii"
              className="inline-flex cursor-pointer items-center gap-3 border border-white/50 px-7 py-4 font-display text-sm font-semibold uppercase tracking-wider text-white transition-colors duration-200 hover:border-white hover:bg-white/10"
            >
              {t.ctaProducts}
              <ChevronDown size={17} strokeWidth={2.2} aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>

      {/* ─── Бројки — светла лента ─────────────────────────────── */}
      <section className="border-b border-line bg-white">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-3 px-4 py-10 sm:px-6 lg:grid-cols-4 lg:px-8">
          {t.stats.map(([value, label, sub]) => (
            <StatBlock key={label} value={value} label={label} sub={sub} />
          ))}
        </div>
      </section>

      {/* ─── Категории — сива подлога ──────────────────────────── */}
      <section id="kategorii" className="grid-light bg-surface py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionTitle num={t.catNum} title={t.catTitle} lead={t.catLead} />
          <div className="grid gap-6 sm:grid-cols-2">
            {CATEGORIES.map((c) => (
              <article
                key={c.num}
                className="group relative border border-line bg-white transition-colors duration-200 hover:border-green-600"
              >
                {/* Сликата е над линкот (z-10) — клик отвора лајтбокс, не навигација */}
                <ImageFrame src={c.image} alt={c.title} label={c.imageLabel} ratio="aspect-[4/3]" className="relative z-10 border-0 border-b border-line" />
                <div className="p-6 sm:p-7">
                  <div className="flex items-baseline justify-between">
                    <h3 className="display-title text-xl font-semibold text-green-950 sm:text-2xl">
                      <Link to={lp(c.to)} className="cursor-pointer after:absolute after:inset-0 after:content-['']">
                        {c.title}
                      </Link>
                    </h3>
                    <span className="tech-label num text-muted transition-colors duration-200 group-hover:text-green-700">
                      {c.num}
                    </span>
                  </div>
                  <p className="mt-2 text-sm text-muted">{c.short}</p>
                  <ul className="mt-4 flex flex-wrap gap-2">
                    {c.items.map((item) => (
                      <li key={item} className="tech-label border border-line bg-surface px-2.5 py-1 text-green-700">
                        {item}
                      </li>
                    ))}
                  </ul>
                  <span className="mt-5 inline-flex items-center gap-2 font-display text-[13px] font-semibold uppercase tracking-widest text-green-700">
                    {t.more}
                    <ArrowRight size={14} strokeWidth={2.2} className="transition-transform duration-200 group-hover:translate-x-1" aria-hidden="true" />
                  </span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Мото — темна лента со фотографија ─────────────────── */}
      <section className="photo-section py-20 sm:py-28">
        <span aria-hidden="true" className="photo-bg" style={{ backgroundImage: 'url(/images/nn-ormari.jpg)' }} />
        <span aria-hidden="true" className="photo-scrim" />
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <p className="tech-label mb-6 text-green-100/70">{t.mottoLabel}</p>
          <blockquote className="display-title border-y border-green-500/40 py-10 text-2xl font-medium leading-snug text-white sm:text-4xl">
            „{COMPANY.motto}“
          </blockquote>
        </div>
      </section>

      {/* ─── Доверба — светла лента ────────────────────────────── */}
      <section className="border-t border-line bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-[1.2fr_1fr] lg:items-center">
            <div>
              <SectionTitle num={t.trustNum} title={t.trustTitle} lead={t.trustLead} />
              <Link
                to={lp('/sertifikati')}
                className="group inline-flex cursor-pointer items-center gap-3 border border-green-700 px-6 py-3.5 font-display text-[13px] font-semibold uppercase tracking-widest text-green-700 transition-colors duration-200 hover:bg-green-700 hover:text-white"
              >
                {t.trustCta}
                <ArrowRight size={15} strokeWidth={2.2} className="transition-transform duration-200 group-hover:translate-x-1" aria-hidden="true" />
              </Link>
            </div>
            <ImageFrame src="/images/transformatori.webp" alt={t.trustAlt} ratio="aspect-[4/3]" />
          </div>
        </div>
      </section>

      <CTABand />
    </>
  )
}
