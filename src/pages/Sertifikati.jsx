import { BadgeCheck, Leaf, HardHat } from 'lucide-react'
import PageHeader from '../components/PageHeader.jsx'
import { SertifikatiArt } from '../components/HeaderArt.jsx'
import SectionTitle from '../components/SectionTitle.jsx'
import CornerTicks from '../components/CornerTicks.jsx'
import CTABand from '../components/CTABand.jsx'
import { useLang } from '../i18n.jsx'

const T = {
  mk: {
    headerTitle: 'Сертификати и безбедност',
    headerSub: 'TÜV Rheinland верификација. Квалитетот е процес, не декларација.',
    secNum: '01 / TÜV',
    secTitle: 'Три сертификати',
    secLead: 'Квалитет. Средина. Безбедност. Од 2017, без прекин.',
    certs: [
      {
        icon: BadgeCheck,
        standard: 'ISO 9001:2015',
        area: 'Квалитет',
        text: 'Секој производ излегува со контролен лист и мерен протокол.',
        certNo: 'TÜV 01 100 96XXXX',
      },
      {
        icon: Leaf,
        standard: 'ISO 14001:2015',
        area: 'Животна средина',
        text: 'Контролиран отпад. Ефикасни процеси.',
        certNo: 'TÜV 01 104 96XXXX',
      },
      {
        icon: HardHat,
        standard: 'ISO 45001:2018',
        area: 'Безбедност при работа',
        text: 'Нула повреди со изгубени денови — 5 години по ред.',
        certNo: 'TÜV 01 113 96XXXX',
      },
    ],
    note: 'Заверени копии од сертификатите испраќаме со секоја тендерска документација.',
    ctaTitle: 'Тендер?',
    ctaText: 'Сертификати, референтна листа и атести — истиот ден.',
  },
  en: {
    headerTitle: 'Certificates and safety',
    headerSub: 'TÜV Rheinland verification. Quality is a process, not a declaration.',
    secNum: '01 / TÜV',
    secTitle: 'Three certificates',
    secLead: 'Quality. Environment. Safety. Since 2017, without interruption.',
    certs: [
      {
        icon: BadgeCheck,
        standard: 'ISO 9001:2015',
        area: 'Quality',
        text: 'Every product leaves with a control sheet and a measurement protocol.',
        certNo: 'TÜV 01 100 96XXXX',
      },
      {
        icon: Leaf,
        standard: 'ISO 14001:2015',
        area: 'Environment',
        text: 'Controlled waste. Efficient processes.',
        certNo: 'TÜV 01 104 96XXXX',
      },
      {
        icon: HardHat,
        standard: 'ISO 45001:2018',
        area: 'Occupational safety',
        text: 'Zero lost-time injuries — 5 years in a row.',
        certNo: 'TÜV 01 113 96XXXX',
      },
    ],
    note: 'We send certified copies of the certificates with every tender documentation.',
    ctaTitle: 'A tender?',
    ctaText: 'Certificates, reference list and test reports — the same day.',
  },
}

export default function Sertifikati() {
  const t = T[useLang()]

  return (
    <>
      <PageHeader title={t.headerTitle} subtitle={t.headerSub} art={<SertifikatiArt />} />

      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionTitle num={t.secNum} title={t.secTitle} lead={t.secLead} />
          <div className="grid gap-6 lg:grid-cols-3">
            {t.certs.map((c) => (
              <article key={c.standard} className="relative flex flex-col border border-line bg-white p-7">
                <CornerTicks />
                <div className="flex items-start justify-between">
                  <c.icon size={28} strokeWidth={1.6} className="text-green-600" aria-hidden="true" />
                  <span className="tech-label border border-green-600/40 bg-green-50 px-2 py-1 text-green-700">{c.area}</span>
                </div>
                <p className="display-title mt-6 text-2xl font-semibold text-green-950">{c.standard}</p>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-muted">{c.text}</p>
                <p className="mt-6 border-t border-line pt-4 text-xs tracking-wide text-muted">{c.certNo}</p>
              </article>
            ))}
          </div>
          <p className="mt-8 border-l-2 border-green-600 bg-surface p-5 text-sm text-muted">{t.note}</p>
        </div>
      </section>

      <CTABand title={t.ctaTitle} text={t.ctaText} />
    </>
  )
}
