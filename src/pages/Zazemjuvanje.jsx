import { Flame, ArrowDownToLine, FlaskConical, Activity, Zap, ShieldCheck } from 'lucide-react'
import PageHeader from '../components/PageHeader.jsx'
import SectionTitle from '../components/SectionTitle.jsx'
import SpecTable from '../components/SpecTable.jsx'
import CornerTicks from '../components/CornerTicks.jsx'
import CTABand from '../components/CTABand.jsx'

// ─── Технички податоци — заземјување и громобранска заштита ──────────

const CADWELD = {
  intro:
    'Егзотермичкото (Cadweld) заварување создава молекуларна врска бакар-бакар или бакар-челик без надворешен извор на енергија — спој кој не старее, не се лабави и има иста спроводливост како самиот спроводник.',
  points: [
    'Графитни калапи за сите стандардни комбинации: јаже-јаже, јаже-сонда, јаже-плоснат профил',
    'Егзотермички полнења од 32 g до 250 g — избор според пресек на спроводникот',
    'Спојот издржува повторливи струи на грешка без деградација (IEEE 837 верификуван)',
    'Не бара дозвола за жежок труд како класично заварување — само стартер и кремен пиштол',
  ],
  table: {
    columns: ['Ознака на калап', 'Тип на спој', 'Спроводник A', 'Спроводник B', 'Полнење (g)'],
    rows: [
      ['GT-1616', 'Крстест спој', 'Cu јаже 16 mm²', 'Cu јаже 16 mm²', '32'],
      ['GT-5050', 'Крстест спој', 'Cu јаже 50 mm²', 'Cu јаже 50 mm²', '90'],
      ['GR-5014', 'Јаже – сонда', 'Cu јаже 50 mm²', 'Сонда Ø 14.2 mm', '115'],
      ['GL-5040', 'Јаже – плоснат Fe/Zn', 'Cu јаже 50 mm²', 'FeZn 40×4 mm', '150'],
      ['GP-9520', 'Паралелен спој', 'Cu јаже 95 mm²', 'Cu јаже 95 mm²', '200'],
    ],
  },
}

const SONDI = {
  columns: ['Тип', 'Пречник (mm)', 'Должина (mm)', 'Бакарен слој (µm)', 'Спојување', 'Стандард'],
  rows: [
    ['ПС 14', '14.2', '1500', '≥ 254', 'Навој + спојница', 'UL 467 / EN 62561-2'],
    ['ПС 17', '17.2', '1500', '≥ 254', 'Навој + спојница', 'UL 467 / EN 62561-2'],
    ['ПС 20', '20.0', '1500', '≥ 254', 'Навој + спојница', 'UL 467 / EN 62561-2'],
    ['ПС 20/3', '20.0', '3000', '≥ 254', 'Егзотермички спој', 'UL 467 / EN 62561-2'],
  ],
}

const GEM_METRICS = [
  { value: '0.12 Ω·m', label: 'Специфична отпорност', sub: 'наспроти 50–200 Ω·m кај обична почва' },
  { value: '≤ 12 kg', label: 'Потрошувачка по сонда', sub: 'вреќа од 11.3 kg (25 lb) по типичен ров' },
  { value: '100 %', label: 'Постојаност', sub: 'не се раствора, не бара довлажнување' },
  { value: 'pH 7.2', label: 'Неутрална смеса', sub: 'не кородира бакар ни челик' },
]

const BROJACI = {
  columns: ['Модел', 'Опсег на регистрација', 'Приказ', 'Монтажа', 'Стандард'],
  rows: [
    ['СБГ-01', '1.5 kA – 100 kA (8/20 µs)', 'Механички бројач 6 цифри', 'На одводен спроводник Ø 8–10 mm', 'IEC 62561-6'],
    ['СБГ-02 LCD', '1 kA – 120 kA (10/350 µs)', 'LCD + датум/време на удар', 'DIN шина / одводен спроводник', 'IEC 62561-6'],
  ],
}

export default function Zazemjuvanje() {
  return (
    <>
      <PageHeader
        num="02"
        title="Заземјување и громобранска заштита"
        subtitle="Високо-спецификациска опрема за заштита на електроенергетска инфраструктура — Cadweld егзотермичко заварување, побакарени сонди и GEM спроводна смеса."
        meta={[
          { label: 'Програма', value: 'ERICO / nVent' },
          { label: 'Стандарди', value: 'EN 62561 · IEEE 837' },
          { label: 'Примена', value: 'ТС, далноводи, индустрија' },
        ]}
      />

      {/* ─── Cadweld ───────────────────────────────────────────── */}
      <section className="bg-navy-900 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionTitle
            num="01 / Cadweld"
            title="Уреди за егзотермичко заварување"
            lead={CADWELD.intro}
          />
          <div className="grid gap-6 lg:grid-cols-[1fr_1.4fr]">
            <div className="relative border border-white/10 bg-navy-850 p-6 sm:p-8">
              <CornerTicks />
              <Flame size={24} strokeWidth={1.8} className="text-brand" aria-hidden="true" />
              <h3 className="display-title mt-4 text-xl font-semibold text-white">Зошто егзотермички спој</h3>
              <ul className="mt-5 space-y-3">
                {CADWELD.points.map((p) => (
                  <li key={p} className="flex gap-3 text-sm leading-relaxed text-steel">
                    <span aria-hidden="true" className="mt-2 h-1 w-1 shrink-0 bg-brand" />
                    {p}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className="tech-label mb-3 text-steel">Избор на графитни калапи и полнења</p>
              <SpecTable
                caption="Графитни калапи за егзотермичко заварување"
                columns={CADWELD.table.columns}
                rows={CADWELD.table.rows}
              />
            </div>
          </div>
        </div>
      </section>

      {/* ─── Побакарени сонди ──────────────────────────────────── */}
      <section className="bp-grid-fine border-t border-white/10 bg-navy-950 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionTitle
            num="02 / Сонди"
            title="Побакарени сонди за заземјување"
            lead="Челично јадро со електролитски нанесен бакарен слој од минимум 254 µm — механичка цврстина за набивање во тврда почва, со корозивен век над 40 години."
          />
          <div className="mb-6 flex items-center gap-3">
            <ArrowDownToLine size={18} strokeWidth={2} className="text-brand" aria-hidden="true" />
            <p className="tech-label text-steel">Програма на сонди со прибор (спојници, врвови, глави за набивање)</p>
          </div>
          <SpecTable caption="Побакарени сонди — димензии" columns={SONDI.columns} rows={SONDI.rows} />
        </div>
      </section>

      {/* ─── GEM смеса ─────────────────────────────────────────── */}
      <section className="bg-navy-900 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionTitle
            num="03 / GEM"
            title="GEM — смеса за намалување на отпорноста на распростирање"
            lead="Спроводен јаглероден агрегат кој се вградува околу заземјувачот во карпести и песочни терени каде класичното заземјување не постигнува проектирана отпорност."
          />
          <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
            {GEM_METRICS.map((m) => (
              <div key={m.label} className="relative border border-white/10 bg-navy-850 p-5">
                <span aria-hidden="true" className="absolute left-0 top-0 h-0.5 w-10 bg-brand" />
                <FlaskConical size={18} strokeWidth={1.8} className="mb-3 text-brand" aria-hidden="true" />
                <p className="font-mono text-2xl font-semibold text-white">{m.value}</p>
                <p className="tech-label mt-2 text-brand">{m.label}</p>
                <p className="mt-1 text-xs leading-relaxed text-steel">{m.sub}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Бројачи на удари ──────────────────────────────────── */}
      <section className="bp-grid border-t border-white/10 bg-navy-950 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionTitle
            num="04 / Мониторинг"
            title="Бројачи на удари на гром"
            lead="Регистрација на секое празнење низ громобранската инсталација — задолжителен елемент за периодичен преглед според МКС EN 62305."
          />
          <div className="grid gap-6 lg:grid-cols-[1fr_1.6fr]">
            <div className="relative flex flex-col justify-between border border-white/10 bg-navy-900 p-6 sm:p-8">
              <CornerTicks />
              <div>
                <div className="flex items-center gap-3">
                  <Activity size={22} strokeWidth={1.8} className="text-brand" aria-hidden="true" />
                  <Zap size={22} strokeWidth={1.8} className="text-brand" aria-hidden="true" />
                </div>
                <h3 className="display-title mt-4 text-xl font-semibold text-white">Зошто бројач</h3>
                <p className="mt-3 text-sm leading-relaxed text-steel">
                  По секој регистриран удар, инсталацијата подлежи на вонреден преглед на спојевите и мерење на отпорност. Бројачот е доказен инструмент за осигурителни постапки и технички приемни комисии.
                </p>
              </div>
              <p className="tech-label mt-6 flex items-center gap-2 border-t border-white/10 pt-4 text-steel-dark">
                <ShieldCheck size={14} strokeWidth={2} className="text-brand" aria-hidden="true" />
                Класа на испитување N според IEC 62561-6
              </p>
            </div>
            <div>
              <p className="tech-label mb-3 text-steel">Технички метрики</p>
              <SpecTable caption="Бројачи на удари на гром" columns={BROJACI.columns} rows={BROJACI.rows} />
            </div>
          </div>
        </div>
      </section>

      <CTABand
        title="Проектирате громобранска инсталација?"
        text="Доставете пресметка на ризик според EN 62305-2 — предлагаме комплетна спецификација на материјали со мерни протоколи."
      />
    </>
  )
}
