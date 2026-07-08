import PageHeader from '../components/PageHeader.jsx'
import SectionTitle from '../components/SectionTitle.jsx'
import ImageFrame from '../components/ImageFrame.jsx'
import StatBlock from '../components/StatBlock.jsx'
import CTABand from '../components/CTABand.jsx'
import { ZaNasArt } from '../components/HeaderArt.jsx'
import { getCompany } from '../data/company.js'
import { useLang } from '../i18n.jsx'

const T = {
  mk: {
    headerTitle: 'За нас',
    headerSub: 'Од 1996 — трговија, производство и доверба.',
    storyNum: '01 / Приказна',
    storyTitle: 'Кои сме ние',
    storyLead: 'Три децении раст — од Скопје до регионот.',
    paragraphs: [
      'Почетоците на компанијата Смелт-Инг датираат уште од 1996 година. Во 2009 година настана промена на сопственоста, која донесе зголемен дух за развој, нови инвестиции, цврста структура, како и одлична тимска работа и одлична работна средина.',
      'Смелт-Инг ДОО прерасна во една од водечките компании за трговија со електро материјали во Северна Македонија. Успешно ја насочивме нашата структура кон создавање вредност за клиентите, следејќи ги се побрзите животни циклуси на производите, пократките рокови на испорака и растечкиот број варијанти на производи. Нашите резултати на пазарот се засноваат на флексибилност, пократко време на одговор, поголема ефикасност на ресурсите, повисок квалитет на производството и навремена испорака.',
      'Ги забрзавме нашите активности со отворање нов погон од 2000 m² во Велес, Северна Македонија, за склопување полиестерски дистрибутивни ормари. За да ги задоволиме барањата на пазарот и клиентите, во 2011 година започнавме со производство на делови за ормарите и оставивме значаен печат во металопреработувачката индустрија. Нашите производствени активности се во согласност со стандардите ISO 9001 за управување со квалитет и ISO 14001 за управување со животната средина.',
      'Во 2015 година Смелт-Инг ДОО постепено се прошири со нова инвестиција — отворање фабрика од 4800 m² во Владичин Хан, Србија.',
      'Во 2021 година Смелт-Инг ДОО го зголеми капацитетот на своето главно седиште во Скопје, Северна Македонија, и отвори главен магацин од 5000 m².',
      'Нашиот тим се состои од целосно обучени и сертифицирани професионалци чиј труд се вреднува и почитува. Работиме со страст која ја градиме преку безбедна и позитивна работна средина, ангажираност на вработените и тимска работа.',
    ],
    timelineNum: '02 / Развој',
    timelineTitle: 'Клучни години',
    timelineLead: 'Секоја инвестиција — чекор понапред.',
    milestones: [
      ['1996', 'Основање', 'Почетоците на Смелт-Инг во Скопје.'],
      ['2009', 'Нова сопственост', 'Нов развоен дух, инвестиции и цврста структура.'],
      ['2011', 'Производство', 'Погон од 2000 m² во Велес — полиестерски ормари и делови.'],
      ['2015', 'Србија', 'Фабрика од 4800 m² во Владичин Хан.'],
      ['2021', 'Магацин', 'Главен магацин од 5000 m² во Скопје.'],
    ],
    statsNum: '03 / Капацитети',
    statsTitle: 'Бројки што зборуваат',
    statsLead: 'Три локации. Еден стандард.',
    stats: [
      ['2000 m²', 'Погон Велес', 'Полиестерски дистрибутивни ормари'],
      ['4800 m²', 'Фабрика Владичин Хан', 'Србија, од 2015'],
      ['5000 m²', 'Магацин Скопје', 'Главно седиште, од 2021'],
      ['30', 'Години искуство', 'Без прекин од 1996'],
    ],
    ctaTitle: 'Сакате да соработуваме?',
    ctaText: 'Пратете барање. Одговараме за 48 часа.',
    imageAlt: 'Производствен погон — НН ормари',
  },
  en: {
    headerTitle: 'About us',
    headerSub: 'Since 1996 — trade, production and trust.',
    storyNum: '01 / Story',
    storyTitle: 'Who we are',
    storyLead: 'Three decades of growth — from Skopje to the region.',
    paragraphs: [
      'The beginnings of the company Smelt-Ing go way back to 1996. In 2009 there was a transfer in ownership which brought an increasing spirit for development, new investments, a solid structure, as well as great teamwork and a great working environment.',
      'Smelt-Ing LLC has grown into one of the major companies for trading electrical materials in North Macedonia. We have successfully geared our structure towards creating value for customers, keeping pace with ever quicker product lifecycles, shorter order lead times and growing product variants. Our results on the market are based on flexibility, shorter response times, greater resource efficiency, higher production quality and on-time delivery.',
      'We accelerated our activities by establishing a new 2000 m² plant in Veles, North Macedonia for assembling polyester distribution cabinets. In order to meet the demands of the market and customers, in 2011 we started with the production of cabinet parts and left a significant footprint in the metal processing industry. Our production activities are in accordance with the ISO 9001 Quality Management and ISO 14001 Environmental Management standards.',
      'In 2015 Smelt-Ing LLC gradually expanded with a new investment by opening a 4800 m² factory in Vladicin Han, Serbia.',
      'In 2021 Smelt-Ing LLC increased the capacity of its main headquarters located in Skopje, North Macedonia and opened a main warehouse of 5000 m².',
      'Our team consists of fully trained and certified professionals whose efforts are valued and honored. We operate with passion which we build through a safe and positive work environment, employee engagement and teamwork.',
    ],
    timelineNum: '02 / Growth',
    timelineTitle: 'Key years',
    timelineLead: 'Every investment — a step forward.',
    milestones: [
      ['1996', 'Founding', 'The beginnings of Smelt-Ing in Skopje.'],
      ['2009', 'New ownership', 'New spirit for development, investments and a solid structure.'],
      ['2011', 'Production', '2000 m² plant in Veles — polyester cabinets and parts.'],
      ['2015', 'Serbia', '4800 m² factory in Vladicin Han.'],
      ['2021', 'Warehouse', '5000 m² main warehouse in Skopje.'],
    ],
    statsNum: '03 / Capacities',
    statsTitle: 'Numbers that speak',
    statsLead: 'Three locations. One standard.',
    stats: [
      ['2000 m²', 'Veles plant', 'Polyester distribution cabinets'],
      ['4800 m²', 'Vladicin Han factory', 'Serbia, since 2015'],
      ['5000 m²', 'Skopje warehouse', 'Headquarters, since 2021'],
      ['30', 'Years of experience', 'Non-stop since 1996'],
    ],
    ctaTitle: 'Want to work with us?',
    ctaText: 'Send us an inquiry. We reply within 48 hours.',
    imageAlt: 'Production plant — LV cabinets',
  },
}

export default function ZaNas() {
  const lang = useLang()
  const t = T[lang]
  const COMPANY = getCompany(lang)

  return (
    <>
      <PageHeader title={t.headerTitle} subtitle={t.headerSub} art={<ZaNasArt />} />

      {/* ─── Приказна — бела лента ─────────────────────────────── */}
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionTitle num={t.storyNum} title={t.storyTitle} lead={t.storyLead} />
          <div className="grid gap-10 lg:grid-cols-[1.4fr_1fr] lg:items-start">
            <div className="space-y-5 text-base leading-relaxed text-muted">
              {t.paragraphs.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>
            <div className="space-y-6">
              <ImageFrame src="/images/nn-ormari.jpg" alt={t.imageAlt} ratio="aspect-[4/3]" />
              <blockquote className="border-l-2 border-green-600 bg-surface p-5 text-sm italic leading-relaxed text-muted">
                „{COMPANY.motto}“
              </blockquote>
            </div>
          </div>
        </div>
      </section>

      {/* ─── Клучни години — сива подлога ──────────────────────── */}
      <section className="grid-light border-t border-line bg-surface py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionTitle num={t.timelineNum} title={t.timelineTitle} lead={t.timelineLead} />
          <ol className="grid gap-px border border-line bg-line sm:grid-cols-2 lg:grid-cols-5">
            {t.milestones.map(([year, title, desc]) => (
              <li key={year} className="bg-white p-6">
                <p className="display-title num text-2xl font-semibold text-green-700">{year}</p>
                <p className="tech-label mt-2 text-green-950">{title}</p>
                <p className="mt-1.5 text-[13px] leading-relaxed text-muted">{desc}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ─── Капацитети — темна лента ──────────────────────────── */}
      <section className="grid-dark bg-green-950 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionTitle num={t.statsNum} title={t.statsTitle} lead={t.statsLead} dark />
          <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
            {t.stats.map(([value, label, sub]) => (
              <StatBlock key={label} value={value} label={label} sub={sub} dark />
            ))}
          </div>
        </div>
      </section>

      <CTABand title={t.ctaTitle} text={t.ctaText} />
    </>
  )
}
