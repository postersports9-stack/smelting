import { Cable, CircuitBoard, Boxes, Truck } from 'lucide-react'
import PageHeader from '../components/PageHeader.jsx'
import SectionTitle from '../components/SectionTitle.jsx'
import SpecTable from '../components/SpecTable.jsx'
import CornerTicks from '../components/CornerTicks.jsx'
import CTABand from '../components/CTABand.jsx'

// ─── Трговска програма — суровини и материјали ───────────────────────

const BAKAR = {
  columns: ['Профил', 'Димензии (mm)', 'Пресек (mm²)', 'Тежина (kg/m)', 'Квалитет', 'Испорака'],
  rows: [
    ['Плоснат', '20 × 5', '100', '0.89', 'Cu-ETP ≥ 99.90 %', 'Шипки 4 m'],
    ['Плоснат', '30 × 5', '150', '1.33', 'Cu-ETP ≥ 99.90 %', 'Шипки 4 m'],
    ['Плоснат', '40 × 10', '400', '3.56', 'Cu-ETP ≥ 99.90 %', 'Шипки 4 m'],
    ['Плоснат', '60 × 10', '600', '5.34', 'Cu-ETP ≥ 99.90 %', 'Шипки 4 m'],
    ['Плоснат', '80 × 10', '800', '7.12', 'Cu-ETP ≥ 99.90 %', 'Шипки 4 m'],
    ['Плоснат', '100 × 10', '1000', '8.90', 'Cu-ETP ≥ 99.90 %', 'Шипки 4 m'],
    ['Кружен', 'Ø 8', '50.3', '0.45', 'Cu-ETP ≥ 99.90 %', 'Котур 80 m'],
    ['Јаже', '1 × 50', '50', '0.45', 'Cu класа 2 (EN 60228)', 'Котур 100 m'],
    ['Јаже', '1 × 95', '95', '0.85', 'Cu класа 2 (EN 60228)', 'Котур 100 m'],
  ],
}

const KABLI = {
  columns: ['Ознака', 'Пресек (mm²)', 'Напон (kV)', 'Изолација', 'Примена'],
  rows: [
    ['PP00 (NYY)', '3×1.5 – 4×240', '0.6/1', 'PVC / PVC', 'Подземна и надворешна инсталација'],
    ['PP41 (NAYY)', '4×16 – 4×240', '0.6/1', 'PVC / PVC (Al спроводник)', 'Дистрибутивна мрежа'],
    ['N2XH', '3×1.5 – 4×185', '0.6/1', 'XLPE / LSZH безхалогена', 'Јавни објекти, евакуациски патишта'],
    ['XHE 49-A', '1×35 – 1×630', '12/20', 'XLPE / PE (Al)', 'Среднонапонски подземни водови'],
    ['P/F (H07V-K)', '1.5 – 240', '0.45/0.75', 'PVC финожилен', 'Ожичување на ормари'],
    ['FG16OR16', '3×1.5 – 5×35', '0.6/1', 'EPR / гума', 'Подвижни машински приклучоци'],
  ],
}

const DODATOCI = [
  { group: 'Кабелски завршници', items: 'Термо-собирачки за 1 kV – 24 kV · внатрешни и надворешни' },
  { group: 'Кабелски папучи и чаури', items: 'Cu / Al / биметал, пресеци 6 – 630 mm², DIN 46235' },
  { group: 'Обујмици и носачи', items: 'За цевки и кабли Ø 12 – 160 mm, поцинкувани' },
  { group: 'Изолир и означување', items: 'Термоотпорни ленти, кабелски маркери, натписни плочки' },
  { group: 'Приборен ситен материјал', items: 'Типлови, шелни, ПВЦ канали, вез-врски UV стабилни' },
  { group: 'Ситна автоматика', items: 'Контактори, релиња, гребенасти прекинувачи, сигнални лампи' },
]

export default function Trgovija() {
  return (
    <>
      <PageHeader
        num="03"
        title="Трговија и електроматеријали"
        subtitle="Големопродажна дистрибуција на суровини и електроинсталациски материјали — директни увозни канали и постојана магацинска залиха во Скопје."
        meta={[
          { label: 'Програма', value: '2 500+ артикли' },
          { label: 'Испорака', value: '24 – 72 ч. низ РСМ' },
          { label: 'Купувачи', value: 'Б2Б / инсталатери / мрежни оператори' },
        ]}
      />

      {/* ─── Бакар ─────────────────────────────────────────────── */}
      <section className="bg-navy-900 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionTitle
            num="01 / Бакар"
            title="Профилен електролитски бакар"
            lead="Cu-ETP електролитски бакар со чистота ≥ 99.90 % за собирници (шини) во разводни постројки — со атест за секоја шаржа."
          />
          <div className="mb-6 flex items-center gap-3">
            <CircuitBoard size={18} strokeWidth={2} className="text-brand" aria-hidden="true" />
            <p className="tech-label text-steel">Магацинска програма — стандардни профили</p>
          </div>
          <SpecTable caption="Профилен електролитски бакар — димензии и тежини" columns={BAKAR.columns} rows={BAKAR.rows} />
          <p className="mt-4 font-mono text-xs text-steel-dark">
            * Тежините се пресметани при густина 8.90 g/cm³. Сечење на мерка и обработка (дупчење, свиткување, калаисување) — по нарачка.
          </p>
        </div>
      </section>

      {/* ─── Кабли ─────────────────────────────────────────────── */}
      <section className="bp-grid-fine border-t border-white/10 bg-navy-950 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionTitle
            num="02 / Кабли"
            title="Енергетски кабли и жици"
            lead="Премиум програма од европски производители — секоја испорака со декларација за сообразност и извештај од типско испитување."
          />
          <div className="mb-6 flex items-center gap-3">
            <Cable size={18} strokeWidth={2} className="text-brand" aria-hidden="true" />
            <p className="tech-label text-steel">Основна каталошка програма</p>
          </div>
          <SpecTable caption="Енергетски кабли — типови и примена" columns={KABLI.columns} rows={KABLI.rows} />
        </div>
      </section>

      {/* ─── Додатоци ──────────────────────────────────────────── */}
      <section className="bg-navy-900 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionTitle
            num="03 / Прибор"
            title="Додатоци за монтирање"
            lead="Комплетен монтажен прибор — сè што е потребно за изведба на инсталација од еден магацин, со една испратница."
          />
          <div className="grid gap-px border border-white/10 bg-white/10 sm:grid-cols-2 lg:grid-cols-3">
            {DODATOCI.map((d, i) => (
              <div key={d.group} className="bg-navy-900 p-6">
                <div className="flex items-center justify-between">
                  <Boxes size={20} strokeWidth={1.8} className="text-brand" aria-hidden="true" />
                  <span className="font-mono text-xs text-steel-dark">{String(i + 1).padStart(2, '0')}</span>
                </div>
                <h3 className="display-title mt-4 text-lg font-semibold text-white">{d.group}</h3>
                <p className="mt-1.5 text-[13px] leading-relaxed text-steel">{d.items}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Логистика ─────────────────────────────────────────── */}
      <section className="bp-grid border-t border-white/10 bg-navy-950 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="relative grid gap-8 border border-white/10 bg-navy-900 p-8 sm:p-10 lg:grid-cols-[auto_1fr] lg:items-center">
            <CornerTicks />
            <Truck size={40} strokeWidth={1.5} className="text-brand" aria-hidden="true" />
            <div>
              <h2 className="display-title text-2xl font-semibold text-white">Логистика за градилишта</h2>
              <p className="mt-3 max-w-3xl text-sm leading-relaxed text-steel sm:text-base">
                Сопствен возен парк за директна испорака на градилиште — вклучително шипки од 4 m и кабелски барабани до 2.5 t. За рамковни купувачи: резервирана залиха и одложено плаќање по договор.
              </p>
            </div>
          </div>
        </div>
      </section>

      <CTABand
        title="Побарајте големопродажен ценовник"
        text="За инсталатерски фирми и мрежни оператори нудиме рамковни договори со фиксни рабати и приоритетна испорака."
      />
    </>
  )
}
