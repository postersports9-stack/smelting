import PageHeader from '../components/PageHeader.jsx'
import SectionTitle from '../components/SectionTitle.jsx'
import SpecTable from '../components/SpecTable.jsx'
import ImageFrame from '../components/ImageFrame.jsx'
import CTABand from '../components/CTABand.jsx'
import AskButton from '../components/AskButton.jsx'
import { OpremaArt } from '../components/HeaderArt.jsx'
import { useLang } from '../i18n.jsx'

const T = {
  mk: {
    headerTitle: 'НН и СН опрема',
    headerSub: 'Трансформатори, ормари и опрема. Спремни за монтажа.',
    trafoNum: '01 / Трансформатори',
    trafoTitle: 'Трансформатори',
    trafoLead: 'Дистрибутивни и суви трансформатори. Со испитен протокол.',
    trafoAlt: 'Дистрибутивен трансформатор',
    trafoCaption: 'Трансформатори — програма',
    trafoColumns: ['Тип', 'Моќност (kVA)', 'Напон', 'Ладење', 'Изведба'],
    trafoRows: [
      ['Дистрибутивен, маслен', '50 – 2500', '10(20)/0.4 kV', 'ONAN', 'Столбен / кабински'],
      ['Сув, епоксиден', '100 – 3150', '10(20)/0.4 kV', 'AN / AF', 'За внатрешна монтажа'],
    ],
    ormariNum: '02 / Ормари',
    ormariTitle: 'НН ормари',
    ormariLead: 'Мерни, разводни и командни. Типски или по ваш нацрт.',
    ormariAlt: 'НН мерни и разводни ормари',
    ormariSpecs: [
      ['Напон', 'до 1000 V'],
      ['Струја', 'до 4000 A'],
      ['Заштита', 'IP 30 – IP 66'],
      ['Материјал', 'Лим 1.5 – 3 mm / INOX / полиестер'],
      ['Стандард', 'IEC 61439'],
      ['Мерни места', 'Подготовка за ЕВН приклучок'],
    ],
    opremaNum: '03 / Опрема',
    opremaTitle: 'НН и СН електро опрема',
    opremaLead: 'Од прекинувач до собирница. Едно барање — цела листа.',
    opremaLista: [
      { group: 'НН опрема', items: 'Прекинувачи, осигурувачи, контактори, заштитни релиња' },
      { group: 'СН опрема', items: 'Разединувачи, вакуумски прекинувачи, мерни трансформатори' },
      { group: 'Собирници', items: 'Профилен електролитски бакар Cu-ETP, изолатори' },
      { group: 'Компензација', items: 'Кондензаторски батерии, регулатори на фактор на моќност' },
    ],
    ctaTitle: 'Градите трафостаница?',
    ctaText: 'Пратете еднополна шема. Нудиме комплетна опрема — со атести.',
  },
  en: {
    headerTitle: 'LV & MV equipment',
    headerSub: 'Transformers, cabinets and equipment. Ready for installation.',
    trafoNum: '01 / Transformers',
    trafoTitle: 'Transformers',
    trafoLead: 'Distribution and dry-type transformers. With a test protocol.',
    trafoAlt: 'Distribution transformer',
    trafoCaption: 'Transformers — range',
    trafoColumns: ['Type', 'Power (kVA)', 'Voltage', 'Cooling', 'Design'],
    trafoRows: [
      ['Distribution, oil-immersed', '50 – 2500', '10(20)/0.4 kV', 'ONAN', 'Pole-mounted / substation'],
      ['Dry-type, epoxy', '100 – 3150', '10(20)/0.4 kV', 'AN / AF', 'For indoor installation'],
    ],
    ormariNum: '02 / Cabinets',
    ormariTitle: 'LV cabinets',
    ormariLead: 'Metering, distribution and control. Standard or made to your drawing.',
    ormariAlt: 'LV metering and distribution cabinets',
    ormariSpecs: [
      ['Voltage', 'up to 1000 V'],
      ['Current', 'up to 4000 A'],
      ['Protection', 'IP 30 – IP 66'],
      ['Material', 'Sheet 1.5 – 3 mm / INOX / polyester'],
      ['Standard', 'IEC 61439'],
      ['Metering', 'Prepared for EVN connection'],
    ],
    opremaNum: '03 / Equipment',
    opremaTitle: 'LV & MV electrical equipment',
    opremaLead: 'From circuit breaker to busbar. One inquiry — the whole list.',
    opremaLista: [
      { group: 'LV equipment', items: 'Circuit breakers, fuses, contactors, protection relays' },
      { group: 'MV equipment', items: 'Disconnectors, vacuum circuit breakers, instrument transformers' },
      { group: 'Busbars', items: 'Cu-ETP electrolytic copper profiles, insulators' },
      { group: 'Compensation', items: 'Capacitor banks, power factor controllers' },
    ],
    ctaTitle: 'Building a substation?',
    ctaText: 'Send a single-line diagram. We supply complete equipment — with certificates.',
  },
}

export default function Oprema() {
  const t = T[useLang()]

  return (
    <>
      <PageHeader title={t.headerTitle} subtitle={t.headerSub} art={<OpremaArt />} />

      {/* ─── Трансформатори ────────────────────────────────────── */}
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionTitle num={t.trafoNum} title={t.trafoTitle} lead={t.trafoLead} />
          <div className="grid gap-8 lg:grid-cols-[1fr_2fr] lg:items-start">
            <ImageFrame src="/images/transformatori.webp" alt={t.trafoAlt} ratio="aspect-square" />
            <SpecTable caption={t.trafoCaption} columns={t.trafoColumns} rows={t.trafoRows} />
          </div>
          <AskButton topic={t.trafoTitle} className="mt-8" />
        </div>
      </section>

      {/* ─── НН ормари ─────────────────────────────────────────── */}
      <section className="border-t border-line bg-surface py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionTitle num={t.ormariNum} title={t.ormariTitle} lead={t.ormariLead} />
          <div className="grid gap-8 lg:grid-cols-2 lg:items-start">
            <ImageFrame src="/images/nn-ormari.jpg" alt={t.ormariAlt} ratio="aspect-[4/3]" />
            <dl className="border border-line bg-white">
              {t.ormariSpecs.map(([k, v]) => (
                <div key={k} className="flex justify-between gap-4 border-b border-line px-5 py-3.5 last:border-b-0">
                  <dt className="text-sm text-muted">{k}</dt>
                  <dd className="num text-[13px] font-medium text-green-950">{v}</dd>
                </div>
              ))}
            </dl>
          </div>
          <AskButton topic={t.ormariTitle} className="mt-8" />
        </div>
      </section>

      {/* ─── НН и СН опрема — темна лента ──────────────────────── */}
      <section className="grid-dark bg-green-950 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionTitle num={t.opremaNum} title={t.opremaTitle} lead={t.opremaLead} dark />
          <div className="grid gap-px border border-white/15 bg-white/15 sm:grid-cols-2">
            {t.opremaLista.map((o, i) => (
              <div key={o.group} className="bg-green-950 p-6">
                <div className="flex items-baseline justify-between">
                  <h3 className="display-title text-lg font-semibold text-white">{o.group}</h3>
                  <span className="tech-label num text-green-100/60">{String(i + 1).padStart(2, '0')}</span>
                </div>
                <p className="mt-1.5 text-[13px] leading-relaxed text-green-100/75">{o.items}</p>
              </div>
            ))}
          </div>
          <AskButton topic={t.opremaTitle} dark className="mt-8" />
        </div>
      </section>

      <CTABand title={t.ctaTitle} text={t.ctaText} />
    </>
  )
}
