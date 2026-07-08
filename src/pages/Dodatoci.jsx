import PageHeader from '../components/PageHeader.jsx'
import SectionTitle from '../components/SectionTitle.jsx'
import ImageFrame from '../components/ImageFrame.jsx'
import CTABand from '../components/CTABand.jsx'
import AskButton from '../components/AskButton.jsx'
import { DodatociArt } from '../components/HeaderArt.jsx'
import { useLang } from '../i18n.jsx'

const T = {
  mk: {
    headerTitle: 'Електро додатоци',
    headerSub: 'Ситниците што држат се заедно. Секогаш на залиха.',
    secNum: '01 / Програма',
    secTitle: 'Монтажен прибор',
    secLead: 'Еден магацин. Една испратница. Се за монтажа.',
    grupi: [
      { title: 'Стопици и папучи', desc: 'Кабелски стопици Cu / Al / биметал. Пресеци 6 – 630 mm².', img: '/images/stopici.webp' },
      { title: 'Уводници', desc: 'Кабелски уводници PG и M навој. Пластични и месинг, IP68.', img: '/images/uvodnici.webp' },
      { title: 'Врски (вез-врски)', desc: 'UV стабилни, во сите должини. Дупчени и монтажни.', img: '/images/vrski.jpg' },
      { title: 'Держачи и обујмици', desc: 'За кабли и цевки Ø 12 – 160 mm. Поцинкувани.', img: '/images/drzaci.webp' },
      { title: 'Клеми и редни стеги', desc: 'Редни клеми за шина, пружински и завртни.', img: '/images/klemi.png' },
      { title: 'Изолација и ознаки', desc: 'Изолир ленти, термобужири, кабелски маркери.', img: '/images/oznaki.webp' },
    ],
    ctaTitle: 'Долга листа ситен материјал?',
    ctaText: 'Пратете ја како е — Excel, слика или на рака. Ние ја средуваме.',
  },
  en: {
    headerTitle: 'Electrical accessories',
    headerSub: 'The small parts that hold everything together. Always in stock.',
    secNum: '01 / Range',
    secTitle: 'Installation accessories',
    secLead: 'One warehouse. One delivery note. Everything for installation.',
    grupi: [
      { title: 'Cable lugs and ferrules', desc: 'Cu / Al / bimetal cable lugs. Cross-sections 6 – 630 mm².', img: '/images/stopici.webp' },
      { title: 'Cable glands', desc: 'PG and M thread cable glands. Plastic and brass, IP68.', img: '/images/uvodnici.webp' },
      { title: 'Cable ties', desc: 'UV stable, in all lengths. Screw-mount and standard.', img: '/images/vrski.jpg' },
      { title: 'Clamps and brackets', desc: 'For cables and pipes Ø 12 – 160 mm. Galvanized.', img: '/images/drzaci.webp' },
      { title: 'Terminal blocks', desc: 'DIN-rail terminal blocks, spring and screw type.', img: '/images/klemi.png' },
      { title: 'Insulation and marking', desc: 'Insulating tapes, heat-shrink tubing, cable markers.', img: '/images/oznaki.webp' },
    ],
    ctaTitle: 'A long list of small materials?',
    ctaText: 'Send it as it is — Excel, a photo or handwritten. We sort it out.',
  },
}

export default function Dodatoci() {
  const t = T[useLang()]

  return (
    <>
      <PageHeader title={t.headerTitle} subtitle={t.headerSub} art={<DodatociArt />} />

      <section className="grid-light bg-surface py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionTitle num={t.secNum} title={t.secTitle} lead={t.secLead} />
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {t.grupi.map((g, i) => (
              <article key={g.title} className="border border-line bg-white">
                <ImageFrame src={g.img} alt={g.title} ratio="aspect-[4/3]" className="border-0 border-b border-line" />
                <div className="p-6">
                  <div className="flex items-baseline justify-between">
                    <h3 className="display-title text-lg font-semibold text-green-950">{g.title}</h3>
                    <span className="tech-label num text-muted">{String(i + 1).padStart(2, '0')}</span>
                  </div>
                  <p className="mt-1.5 text-[13px] leading-relaxed text-muted">{g.desc}</p>
                </div>
              </article>
            ))}
          </div>
          <AskButton topic={t.secTitle} className="mt-8" />
        </div>
      </section>

      <CTABand title={t.ctaTitle} text={t.ctaText} />
    </>
  )
}
