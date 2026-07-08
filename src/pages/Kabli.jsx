import PageHeader from '../components/PageHeader.jsx'
import SectionTitle from '../components/SectionTitle.jsx'
import SpecTable from '../components/SpecTable.jsx'
import ImageFrame from '../components/ImageFrame.jsx'
import CTABand from '../components/CTABand.jsx'
import AskButton from '../components/AskButton.jsx'
import { KabliArt } from '../components/HeaderArt.jsx'
import { useLang } from '../i18n.jsx'

const T = {
  mk: {
    headerTitle: 'Кабли и кабелски регали',
    headerSub: 'Кабел за секој пресек. Регал за секој товар. На залиха.',
    kabliNum: '01 / Кабли',
    kabliTitle: 'Енергетски кабли',
    kabliLead: 'Европски производители. Секоја испорака со атест.',
    kabliAlt: 'Енергетски армирани кабли',
    kabliCaption: 'Енергетски кабли — типови',
    kabliColumns: ['Ознака', 'Пресек (mm²)', 'Напон (kV)', 'Изолација', 'Каде се користи'],
    kabliRows: [
      ['PP00 (NYY)', '3×1.5 – 4×240', '0.6/1', 'PVC / PVC', 'Под земја и надвор'],
      ['PP41 (NAYY)', '4×16 – 4×240', '0.6/1', 'PVC / PVC (Al)', 'Дистрибутивна мрежа'],
      ['N2XH', '3×1.5 – 4×185', '0.6/1', 'XLPE / без халогени', 'Јавни објекти'],
      ['XHE 49-A', '1×35 – 1×630', '12/20', 'XLPE / PE (Al)', 'Среднонапонски водови'],
      ['P/F (H07V-K)', '1.5 – 240', '0.45/0.75', 'PVC финожилен', 'Ожичување ормари'],
      ['FG16OR16', '3×1.5 – 5×35', '0.6/1', 'EPR / гума', 'Подвижни машини'],
    ],
    kabliNote: '* Сечење на мерка. Кабелски барабани до 2.5 t — испорака до градилиште.',
    regaliNum: '02 / Регали',
    regaliTitle: 'Кабелски регали',
    regaliLead: 'Перфорирани носачи од поцинкуван лим. Со колена, спојки и конзоли — комплетен систем.',
    regaliAlt: 'Кабелски регали — скалеста изведба',
    regaliCaption: 'Кабелски регали — димензии',
    regaliColumns: ['Тип', 'Широчина (mm)', 'Висина (mm)', 'Лим (mm)', 'Носивост (kg/m)'],
    regaliRows: [
      ['ПНК 50', '50', '50', '0.8', '35'],
      ['ПНК 100', '100', '50', '1.0', '55'],
      ['ПНК 200', '200', '60', '1.0', '75'],
      ['ПНК 300', '300', '60', '1.25', '90'],
      ['ПНК 400', '400', '110', '1.5', '120'],
      ['ПНК 500', '500', '110', '2.0', '150'],
    ],
    regaliNote: '* За надворешна монтажа: топло-цинкувана изведба. Нестандардни димензии по нацрт.',
    ctaTitle: 'Треба ви кабел утре?',
    ctaText: 'Пратете список со пресеци и должини. Резервираме залиха веднаш.',
  },
  en: {
    headerTitle: 'Cables and cable trays',
    headerSub: 'A cable for every cross-section. A tray for every load. In stock.',
    kabliNum: '01 / Cables',
    kabliTitle: 'Power cables',
    kabliLead: 'European manufacturers. Every delivery with a test certificate.',
    kabliAlt: 'Armoured power cables',
    kabliCaption: 'Power cables — types',
    kabliColumns: ['Type', 'Cross-section (mm²)', 'Voltage (kV)', 'Insulation', 'Where it is used'],
    kabliRows: [
      ['PP00 (NYY)', '3×1.5 – 4×240', '0.6/1', 'PVC / PVC', 'Underground and outdoor'],
      ['PP41 (NAYY)', '4×16 – 4×240', '0.6/1', 'PVC / PVC (Al)', 'Distribution network'],
      ['N2XH', '3×1.5 – 4×185', '0.6/1', 'XLPE / halogen-free', 'Public buildings'],
      ['XHE 49-A', '1×35 – 1×630', '12/20', 'XLPE / PE (Al)', 'Medium-voltage lines'],
      ['P/F (H07V-K)', '1.5 – 240', '0.45/0.75', 'PVC fine-stranded', 'Cabinet wiring'],
      ['FG16OR16', '3×1.5 – 5×35', '0.6/1', 'EPR / rubber', 'Mobile machinery'],
    ],
    kabliNote: '* Cut to length. Cable drums up to 2.5 t — delivery to the construction site.',
    regaliNum: '02 / Trays',
    regaliTitle: 'Cable trays',
    regaliLead: 'Perforated galvanized-sheet trays. With bends, couplers and brackets — a complete system.',
    regaliAlt: 'Cable trays — ladder type',
    regaliCaption: 'Cable trays — dimensions',
    regaliColumns: ['Type', 'Width (mm)', 'Height (mm)', 'Sheet (mm)', 'Load (kg/m)'],
    regaliRows: [
      ['PNK 50', '50', '50', '0.8', '35'],
      ['PNK 100', '100', '50', '1.0', '55'],
      ['PNK 200', '200', '60', '1.0', '75'],
      ['PNK 300', '300', '60', '1.25', '90'],
      ['PNK 400', '400', '110', '1.5', '120'],
      ['PNK 500', '500', '110', '2.0', '150'],
    ],
    regaliNote: '* For outdoor installation: hot-dip galvanized. Non-standard dimensions made to drawing.',
    ctaTitle: 'Need a cable tomorrow?',
    ctaText: 'Send a list of cross-sections and lengths. We reserve stock immediately.',
  },
}

export default function Kabli() {
  const t = T[useLang()]

  return (
    <>
      <PageHeader title={t.headerTitle} subtitle={t.headerSub} art={<KabliArt />} />

      {/* ─── Кабли ─────────────────────────────────────────────── */}
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionTitle num={t.kabliNum} title={t.kabliTitle} lead={t.kabliLead} />
          <div className="grid gap-8 lg:grid-cols-[1fr_2fr] lg:items-start">
            <ImageFrame src="/images/kabli.webp" alt={t.kabliAlt} ratio="aspect-square" />
            <SpecTable caption={t.kabliCaption} columns={t.kabliColumns} rows={t.kabliRows} />
          </div>
          <p className="mt-4 text-xs text-muted">{t.kabliNote}</p>
          <AskButton topic={t.kabliTitle} className="mt-6" />
        </div>
      </section>

      {/* ─── Регали ────────────────────────────────────────────── */}
      <section className="border-t border-line bg-surface py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionTitle num={t.regaliNum} title={t.regaliTitle} lead={t.regaliLead} />
          <div className="grid gap-8 lg:grid-cols-[2fr_1fr] lg:items-start">
            <SpecTable caption={t.regaliCaption} columns={t.regaliColumns} rows={t.regaliRows} />
            <ImageFrame src="/images/regali.jpg" alt={t.regaliAlt} ratio="aspect-square" />
          </div>
          <p className="mt-4 text-xs text-muted">{t.regaliNote}</p>
          <AskButton topic={t.regaliTitle} className="mt-6" />
        </div>
      </section>

      <CTABand title={t.ctaTitle} text={t.ctaText} />
    </>
  )
}
