import { Link } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import { useLang, useLocalePath } from '../i18n.jsx'

// Заглавие на страница — зелен градиент со линеарна илустрација (Кончар стил)
export default function PageHeader({ title, subtitle, art }) {
  const lang = useLang()
  const lp = useLocalePath()

  return (
    <section className="header-band under-nav overflow-hidden rounded-bl-[4rem] rounded-br-[1.25rem] sm:rounded-bl-[7rem]">
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-14 sm:px-6 sm:py-16 lg:grid-cols-[1.05fr_1fr] lg:px-8">
        <div>
          <Link
            to={lp('/')}
            className="group inline-flex cursor-pointer items-center gap-3 text-green-100/80 transition-colors duration-200 hover:text-white"
          >
            <span className="grid h-9 w-9 place-items-center rounded-full border border-current transition-transform duration-200 group-hover:-translate-x-0.5">
              <ArrowLeft size={15} strokeWidth={2.2} aria-hidden="true" />
            </span>
            <span className="tech-label">{lang === 'en' ? 'Home' : 'Почетна'}</span>
          </Link>

          <h1 className="display-title mt-7 max-w-2xl text-4xl font-semibold text-white sm:text-6xl">{title}</h1>
          {subtitle && <p className="mt-5 max-w-xl text-lg leading-relaxed text-green-100/85">{subtitle}</p>}
        </div>

        {art && (
          <div aria-hidden="true" className="hidden justify-center lg:flex">
            {art}
          </div>
        )}
      </div>
    </section>
  )
}
