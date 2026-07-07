import { PanelsTopLeft, Layers, Scissors, Wrench, Flame, SprayCan, ClipboardCheck, DraftingCompass } from 'lucide-react'
import PageHeader from '../components/PageHeader.jsx'
import SectionTitle from '../components/SectionTitle.jsx'
import SpecTable from '../components/SpecTable.jsx'
import StatBlock from '../components/StatBlock.jsx'
import CornerTicks from '../components/CornerTicks.jsx'
import CTABand from '../components/CTABand.jsx'

// ─── Технички податоци — погон Велес ─────────────────────────────────

const ORMARI_NN = {
  title: 'Нисконапонски командни ормари',
  desc: 'Слободностоечки и ѕидни командни ормари за индустриска автоматика, изработени според IEC 61439-1/2 со целосна фабричка типска верификација.',
  specs: [
    ['Номинален напон (Un)', 'до 1000 V AC / 1500 V DC'],
    ['Номинална струја (InA)', 'до 4000 A'],
    ['Струја на краток спој (Icw)', 'до 85 kA / 1 s'],
    ['Степен на заштита', 'IP 30 – IP 66 (според EN 60529)'],
    ['Материјал', 'Декапиран лим 1.5 – 3.0 mm / INOX AISI 304'],
    ['Заштитна обработка', 'Електростатска пластификација RAL 7035'],
    ['Стандард', 'МКС EN IEC 61439-1/2'],
  ],
}

const ORMARI_SN = {
  title: 'Дистрибутивни ормари',
  desc: 'Дистрибутивни и мерно-разводни ормари за градежни објекти, трафостаници и јавна инфраструктура — по нарачка или типски изведби.',
  specs: [
    ['Номинален напон (Un)', '400 / 690 V AC'],
    ['Номинална струја (InA)', '63 – 2500 A'],
    ['Изведба', 'Ѕидна · слободностоечка · вградна'],
    ['Степен на заштита', 'IP 44 – IP 65'],
    ['Број на изводи', 'до 96 осигурувачки места'],
    ['Мерна опрема', 'Подготовка за ЕВН приклучно-мерно место'],
    ['Стандард', 'МКС EN 61439-3 (DBO)'],
  ],
}

const KANALI_COLUMNS = ['Тип', 'Широчина (mm)', 'Висина (mm)', 'Лим (mm)', 'Должина (m)', 'Носивост (kg/m)']
const KANALI_ROWS = [
  ['ПНК 50', '50', '50', '0.8', '2.0', '35'],
  ['ПНК 100', '100', '50', '1.0', '2.0', '55'],
  ['ПНК 200', '200', '60', '1.0', '2.0', '75'],
  ['ПНК 300', '300', '60', '1.25', '2.0', '90'],
  ['ПНК 400', '400', '110', '1.5', '2.0', '120'],
  ['ПНК 500', '500', '110', '2.0', '2.0', '150'],
]

const PROCESS = [
  { icon: DraftingCompass, label: 'Проектирање', desc: 'CAD/CAM техничка разработка' },
  { icon: Scissors, label: 'CNC сечење', desc: 'Ласерско и абкант сечење на лим' },
  { icon: Wrench, label: 'Виткање', desc: 'CNC абкант преса до 3 m' },
  { icon: Flame, label: 'Заварување', desc: 'MIG/MAG и точкесто заварување' },
  { icon: SprayCan, label: 'Пластификација', desc: 'Електростатска прашкаста боја' },
  { icon: ClipboardCheck, label: 'Контрола', desc: 'Типско испитување IEC 61439' },
]

export default function Proizvodstvo() {
  return (
    <>
      <PageHeader
        num="01"
        title="Производство на електро опрема"
        subtitle="Сопствен производствен погон во Велес со комплетна линија за обработка на лим — од CNC сечење до финална типска верификација."
        meta={[
          { label: 'Локација', value: 'Велес / И.З. Речани' },
          { label: 'Површина', value: '2 400 m²' },
          { label: 'Стандард', value: 'IEC 61439' },
        ]}
      />

      {/* ─── Капацитети на погонот ─────────────────────────────── */}
      <section className="bg-navy-900 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionTitle
            num="01 / Погон"
            title="Капацитети — погон Велес"
            lead="Вертикално интегрирано производство: целата обработка на лимот се одвива внатре во погонот, без надворешни кооперанти — гаранција за рокови и квалитет."
          />
          <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
            <StatBlock value="2 400" label="m² производствен простор" sub="Хала + магацин + испитна станица" />
            <StatBlock value="1 200" label="Ормари годишно" sub="Командни и дистрибутивни изведби" />
            <StatBlock value="45 000" label="m кабли-канали годишно" sub="Поцинкувани и пластифицирани" />
            <StatBlock value="18" label="Вработени инженери и техничари" sub="Машински и електро профил" />
          </div>
        </div>
      </section>

      {/* ─── Ормари — спецификации ─────────────────────────────── */}
      <section className="bp-grid-fine border-t border-white/10 bg-navy-950 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionTitle
            num="02 / Ормари"
            title="Командни и дистрибутивни ормари"
            lead="Структурирани спецификации според МКС EN IEC 61439 — секој ормар се испорачува со протокол од фабричко испитување и еднополна шема."
          />
          <div className="grid gap-6 lg:grid-cols-2">
            {[ORMARI_NN, ORMARI_SN].map((o) => (
              <article key={o.title} className="relative border border-white/10 bg-navy-900 p-6 sm:p-8">
                <CornerTicks />
                <div className="flex items-start gap-4">
                  <PanelsTopLeft size={24} strokeWidth={1.8} className="mt-1 shrink-0 text-brand" aria-hidden="true" />
                  <div>
                    <h3 className="display-title text-xl font-semibold text-white sm:text-2xl">{o.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-steel">{o.desc}</p>
                  </div>
                </div>
                <dl className="mt-6 border-t border-white/10">
                  {o.specs.map(([k, v]) => (
                    <div key={k} className="flex flex-col gap-0.5 border-b border-white/5 py-2.5 sm:flex-row sm:justify-between sm:gap-4">
                      <dt className="text-[13px] text-steel">{k}</dt>
                      <dd className="font-mono text-[13px] font-medium text-white sm:text-right">{v}</dd>
                    </div>
                  ))}
                </dl>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Кабли-канали — каталог ────────────────────────────── */}
      <section className="bg-navy-900 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionTitle
            num="03 / Каталог"
            title="Метални кабли-канали"
            lead="Перфорирани носачи на кабли (ПНК) од Sendzimir поцинкуван лим, со комплетен систем на колена, спојки, конзоли и висилки. Испорака по попречен пресек:"
          />
          <div className="mb-6 flex items-center gap-3">
            <Layers size={18} strokeWidth={2} className="text-brand" aria-hidden="true" />
            <p className="tech-label text-steel">Структурна табела на попречни пресеци</p>
          </div>
          <SpecTable
            caption="Технички пресеци на метални кабли-канали"
            columns={KANALI_COLUMNS}
            rows={KANALI_ROWS}
          />
          <p className="mt-4 font-mono text-xs text-steel-dark">
            * Сите типови достапни и во топло-цинкувана изведба (EN ISO 1461) за надворешна монтажа. Нестандардни димензии — по технички нацрт на нарачателот.
          </p>
        </div>
      </section>

      {/* ─── Производствен процес ──────────────────────────────── */}
      <section className="bp-grid border-t border-white/10 bg-navy-950 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionTitle
            num="04 / Процес"
            title="Производствен циклус"
            lead="Шест контролирани фази — секоја со внатрешен контролен лист според ISO 9001 процедурите."
          />
          <ol className="grid gap-px border border-white/10 bg-white/10 sm:grid-cols-2 lg:grid-cols-3">
            {PROCESS.map((p, i) => (
              <li key={p.label} className="bg-navy-950 p-6">
                <div className="flex items-center justify-between">
                  <p.icon size={22} strokeWidth={1.8} className="text-brand" aria-hidden="true" />
                  <span className="font-mono text-xs text-steel-dark">Фаза {String(i + 1).padStart(2, '0')}</span>
                </div>
                <h3 className="display-title mt-4 text-lg font-semibold text-white">{p.label}</h3>
                <p className="mt-1 text-[13px] text-steel">{p.desc}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <CTABand
        title="Ви треба ормар по мерка или нестандарден кабли-канал?"
        text="Прикачете еднополна шема или технички нацрт — изработуваме понуда со работилничка документација во рок од 48 часа."
      />
    </>
  )
}
