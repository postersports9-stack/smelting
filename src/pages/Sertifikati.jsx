import { BadgeCheck, Leaf, HardHat, FileCheck2 } from 'lucide-react'
import PageHeader from '../components/PageHeader.jsx'
import SectionTitle from '../components/SectionTitle.jsx'
import CornerTicks from '../components/CornerTicks.jsx'
import CTABand from '../components/CTABand.jsx'
import { COMPANY } from '../data/company.js'

// ─── TÜV Rheinland сертификациска рамка ───────────────────────────────

const CERTS = [
  {
    icon: BadgeCheck,
    standard: 'ISO 9001:2015',
    area: 'Квалитет',
    title: 'Систем за менаџмент со квалитет',
    scope:
      'Проектирање, производство и инсталација на електро опрема; трговија на големо со електроматеријали.',
    certNo: 'TÜV 01 100 96XXXX',
    valid: 'Важи до: 12.2027',
  },
  {
    icon: Leaf,
    standard: 'ISO 14001:2015',
    area: 'Животна средина',
    title: 'Систем за менаџмент со животна средина',
    scope:
      'Контролирано управување со отпад од лим, бакар и амбалажа; енергетска ефикасност на производните процеси.',
    certNo: 'TÜV 01 104 96XXXX',
    valid: 'Важи до: 12.2027',
  },
  {
    icon: HardHat,
    standard: 'ISO 45001:2018',
    area: 'Заштита и безбедност при работа',
    title: 'Систем за безбедност и здравје при работа',
    scope:
      'Проценка на ризик за секое работно место; нула повреди со изгубени денови во последните 5 години.',
    certNo: 'TÜV 01 113 96XXXX',
    valid: 'Важи до: 12.2027',
  },
]

const POLICY = [
  'Секој производ напушта погон со потпишан контролен лист и мерен протокол.',
  'Влезна контрола на секоја шаржа суровина — лим, бакар, изолациски материјали.',
  'Годишни надзорни аудити од TÜV Rheinland без прекин од првата сертификација.',
  'Обука и лиценцирање на монтажните екипи за работа под напон (обучен персонал).',
  'Следливост: секој ормар носи сериски број поврзан со целата производна документација.',
]

export default function Sertifikati() {
  return (
    <>
      <PageHeader
        num="04"
        title="Сертификати и безбедност"
        subtitle="Интегриран систем за менаџмент верификуван од TÜV Rheinland — доказ дека квалитетот кај нас е процес, не декларација."
        meta={[
          { label: 'Сертификациско тело', value: 'TÜV Rheinland' },
          { label: 'Систем', value: 'Интегриран IMS' },
          { label: 'Прв сертификат', value: '2017' },
        ]}
      />

      {/* ─── Сертификати ───────────────────────────────────────── */}
      <section className="bg-navy-900 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionTitle
            num="01 / IMS"
            title="Меѓународни верификации"
            lead="Три столба на интегрираниот систем за менаџмент — квалитет, животна средина и безбедност при работа."
          />
          <div className="grid gap-6 lg:grid-cols-3">
            {CERTS.map((c) => (
              <article key={c.standard} className="relative flex flex-col border border-white/10 bg-navy-850 p-7">
                <CornerTicks />
                <div className="flex items-start justify-between">
                  <c.icon size={28} strokeWidth={1.6} className="text-brand" aria-hidden="true" />
                  <span className="tech-label border border-brand/40 px-2 py-1 text-brand">{c.area}</span>
                </div>
                <p className="display-title mt-6 text-2xl font-semibold text-white">{c.standard}</p>
                <h3 className="mt-1 text-sm font-medium text-steel">{c.title}</h3>
                <p className="mt-4 flex-1 text-[13px] leading-relaxed text-steel">{c.scope}</p>
                <dl className="mt-6 space-y-1.5 border-t border-white/10 pt-4">
                  <div className="flex justify-between gap-4">
                    <dt className="tech-label text-steel-dark">Сертификат бр.</dt>
                    <dd className="font-mono text-xs text-white">{c.certNo}</dd>
                  </div>
                  <div className="flex justify-between gap-4">
                    <dt className="tech-label text-steel-dark">Статус</dt>
                    <dd className="font-mono text-xs text-brand">{c.valid}</dd>
                  </div>
                </dl>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Политика за квалитет ──────────────────────────────── */}
      <section className="bp-grid-fine border-t border-white/10 bg-navy-950 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionTitle
            num="02 / Политика"
            title="Како го одржуваме системот"
            lead="Пет оперативни правила кои важат во секоја смена, на секоја локација."
          />
          <ol className="grid gap-px border border-white/10 bg-white/10 md:grid-cols-2 lg:grid-cols-3">
            {POLICY.map((p, i) => (
              <li key={p} className="flex gap-4 bg-navy-950 p-6">
                <span className="font-mono text-sm font-semibold text-brand">{String(i + 1).padStart(2, '0')}</span>
                <p className="text-[13px] leading-relaxed text-steel">{p}</p>
              </li>
            ))}
            <li className="flex items-center gap-4 bg-navy-900 p-6">
              <FileCheck2 size={22} strokeWidth={1.8} className="shrink-0 text-brand" aria-hidden="true" />
              <p className="text-[13px] leading-relaxed text-white">
                Копии од важечките сертификати доставуваме со секоја тендерска документација.
              </p>
            </li>
          </ol>
        </div>
      </section>

      {/* ─── Мото ──────────────────────────────────────────────── */}
      <section className="border-t border-white/10 bg-navy-900 py-16 sm:py-20">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <p className="tech-label mb-6 text-steel-dark">Нашето работно начело</p>
          <blockquote className="display-title border-y border-brand/40 py-10 text-2xl font-medium leading-snug text-white sm:text-3xl">
            „{COMPANY.motto}“
          </blockquote>
        </div>
      </section>

      <CTABand
        title="Потребна ви е тендерска документација?"
        text="Испраќаме заверени копии од сертификатите, референтна листа и техничките атести — во електронска или печатена форма."
      />
    </>
  )
}
