import PageHeader from '../components/PageHeader.jsx'
import SectionTitle from '../components/SectionTitle.jsx'
import SpecTable from '../components/SpecTable.jsx'
import ImageFrame from '../components/ImageFrame.jsx'
import StatBlock from '../components/StatBlock.jsx'
import CTABand from '../components/CTABand.jsx'
import AskButton from '../components/AskButton.jsx'
import { ZastitaArt } from '../components/HeaderArt.jsx'
import { useLang } from '../i18n.jsx'

const T = {
  mk: {
    headerTitle: 'Осветлување и заштита',
    headerSub: 'Светло каде што треба. Заштита од гром — до земја.',
    svetloNum: '01 / Осветлување',
    svetloTitle: 'Осветлување',
    svetloLead: 'LED програма за хали, улици и објекти.',
    svetloAlt: 'Индустриско LED осветлување',
    svetloLista: [
      { group: 'Индустриски светилки', items: 'LED хали, водоотпорни IP65, високи тавани' },
      { group: 'Улично осветлување', items: 'LED улични тела, столбови, конзоли' },
      { group: 'Рефлектори', items: 'LED рефлектори 10 – 1000 W, сензори' },
      { group: 'Противпанично', items: 'Антипаник светилки, насочувачки ознаки' },
    ],
    gromNum: '02 / Громобран',
    gromTitle: 'Громобранска заштита',
    gromLead: 'Комплетна инсталација — од фаќач до мерна спојка.',
    gromAlt: 'Громобранска заштита на објект',
    gromCaption: 'Громобранска програма',
    gromColumns: ['Производ', 'Опис', 'Стандард'],
    gromRows: [
      ['Фаќачи и шипки', 'Al / FeZn фаќачи, кровни носачи', 'EN 62305'],
      ['Одводни спроводници', 'Al Ø 8 mm, FeZn 25×4 траки', 'EN 62561'],
      ['Бројачи на удари', 'Регистрација на секое празнење', 'IEC 62561-6'],
      ['Мерни спојки', 'За периодично мерење на отпорност', 'EN 62561-1'],
    ],
    zazNum: '03 / Заземјување',
    zazTitle: 'Заземјување',
    zazLead: 'Спој што трае колку објектот. Cadweld технологија.',
    zazAlt: 'Опрема за заземјување',
    zazCaption: 'Програма за заземјување',
    zazColumns: ['Производ', 'Опис', 'Стандард'],
    zazRows: [
      ['Побакарени сонди', 'Ø 14.2 – 20 mm, слој ≥ 254 µm', 'EN 62561-2'],
      ['Cadweld заварување', 'Егзотермички спој — не старее, не се лабави', 'IEEE 837'],
      ['GEM смеса', 'Ја намалува отпорноста во карпест терен', '—'],
      ['Cu јаже и траки', 'Пресеци 16 – 95 mm²', 'EN 60228'],
    ],
    zazStats: [
      ['40+', 'Години век', 'Побакарена сонда'],
      ['254 µm', 'Бакарен слој', 'Минимум, електролитски'],
      ['0.12 Ω·m', 'GEM отпорност', 'Наспроти 50+ кај почва'],
    ],
    ctaTitle: 'Проектирате громобран?',
    ctaText: 'Пратете пресметка на ризик. Враќаме листа на материјали.',
  },
  en: {
    headerTitle: 'Lighting and protection',
    headerSub: 'Light where you need it. Lightning protection — down to earth.',
    svetloNum: '01 / Lighting',
    svetloTitle: 'Lighting',
    svetloLead: 'LED range for halls, streets and buildings.',
    svetloAlt: 'Industrial LED lighting',
    svetloLista: [
      { group: 'Industrial luminaires', items: 'LED high-bay, waterproof IP65, high ceilings' },
      { group: 'Street lighting', items: 'LED street luminaires, poles, brackets' },
      { group: 'Floodlights', items: 'LED floodlights 10 – 1000 W, sensors' },
      { group: 'Emergency lighting', items: 'Anti-panic luminaires, exit signs' },
    ],
    gromNum: '02 / Lightning',
    gromTitle: 'Lightning protection',
    gromLead: 'Complete installation — from air terminal to test clamp.',
    gromAlt: 'Lightning protection on a building',
    gromCaption: 'Lightning protection range',
    gromColumns: ['Product', 'Description', 'Standard'],
    gromRows: [
      ['Air terminals and rods', 'Al / FeZn terminals, roof holders', 'EN 62305'],
      ['Down conductors', 'Al Ø 8 mm, FeZn 25×4 strips', 'EN 62561'],
      ['Lightning strike counters', 'Registration of every discharge', 'IEC 62561-6'],
      ['Test clamps', 'For periodic resistance measurement', 'EN 62561-1'],
    ],
    zazNum: '03 / Earthing',
    zazTitle: 'Earthing',
    zazLead: 'A joint that lasts as long as the building. Cadweld technology.',
    zazAlt: 'Earthing equipment',
    zazCaption: 'Earthing range',
    zazColumns: ['Product', 'Description', 'Standard'],
    zazRows: [
      ['Copper-bonded rods', 'Ø 14.2 – 20 mm, layer ≥ 254 µm', 'EN 62561-2'],
      ['Cadweld welding', 'Exothermic joint — does not age or loosen', 'IEEE 837'],
      ['GEM compound', 'Lowers resistance in rocky terrain', '—'],
      ['Cu rope and strips', 'Cross-sections 16 – 95 mm²', 'EN 60228'],
    ],
    zazStats: [
      ['40+', 'Years of service life', 'Copper-bonded rod'],
      ['254 µm', 'Copper layer', 'Minimum, electrolytic'],
      ['0.12 Ω·m', 'GEM resistivity', 'Versus 50+ for soil'],
    ],
    ctaTitle: 'Designing lightning protection?',
    ctaText: 'Send a risk assessment. We return a bill of materials.',
  },
}

export default function Zastita() {
  const t = T[useLang()]

  return (
    <>
      <PageHeader title={t.headerTitle} subtitle={t.headerSub} art={<ZastitaArt />} />

      {/* ─── Осветлување ───────────────────────────────────────── */}
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionTitle num={t.svetloNum} title={t.svetloTitle} lead={t.svetloLead} />
          <div className="grid gap-8 lg:grid-cols-[1fr_2fr] lg:items-start">
            <ImageFrame src="/images/osvetluvanje.webp" alt={t.svetloAlt} ratio="aspect-square" />
            <div className="grid gap-px border border-line bg-line sm:grid-cols-2">
              {t.svetloLista.map((o, i) => (
                <div key={o.group} className="bg-white p-6">
                  <div className="flex items-baseline justify-between">
                    <h3 className="display-title text-lg font-semibold text-green-950">{o.group}</h3>
                    <span className="tech-label num text-muted">{String(i + 1).padStart(2, '0')}</span>
                  </div>
                  <p className="mt-1.5 text-[13px] leading-relaxed text-muted">{o.items}</p>
                </div>
              ))}
            </div>
          </div>
          <AskButton topic={t.svetloTitle} className="mt-8" />
        </div>
      </section>

      {/* ─── Громобранска заштита ──────────────────────────────── */}
      <section className="border-t border-line bg-surface py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionTitle num={t.gromNum} title={t.gromTitle} lead={t.gromLead} />
          <div className="grid gap-8 lg:grid-cols-[2fr_1fr] lg:items-start">
            <SpecTable caption={t.gromCaption} columns={t.gromColumns} rows={t.gromRows} />
            <ImageFrame src="/images/gromobran.webp" alt={t.gromAlt} ratio="aspect-square" />
          </div>
          <AskButton topic={t.gromTitle} className="mt-8" />
        </div>
      </section>

      {/* ─── Заземјување ───────────────────────────────────────── */}
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionTitle num={t.zazNum} title={t.zazTitle} lead={t.zazLead} />
          <div className="grid gap-8 lg:grid-cols-[1fr_2fr] lg:items-start">
            <ImageFrame src="/images/zazemjuvanje.png" alt={t.zazAlt} ratio="aspect-square" />
            <div>
              <SpecTable caption={t.zazCaption} columns={t.zazColumns} rows={t.zazRows} />
              <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3">
                {t.zazStats.map(([value, label, sub]) => (
                  <StatBlock key={label} value={value} label={label} sub={sub} />
                ))}
              </div>
            </div>
          </div>
          <AskButton topic={t.zazTitle} className="mt-8" />
        </div>
      </section>

      <CTABand title={t.ctaTitle} text={t.ctaText} />
    </>
  )
}
