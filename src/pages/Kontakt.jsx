import { useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { MapPin, Phone, Mail, Clock, Building2, ArrowRight, Upload, CheckCircle2 } from 'lucide-react'
import PageHeader from '../components/PageHeader.jsx'
import CornerTicks from '../components/CornerTicks.jsx'
import { KontaktArt } from '../components/HeaderArt.jsx'
import { getCompany } from '../data/company.js'
import { useLang } from '../i18n.jsx'

const T = {
  mk: {
    headerTitle: 'Контакт и понуда',
    headerSub: 'Пратете барање. Одговараме за 48 часа.',
    tipovi: ['Кабли и кабелски регали', 'НН и СН опрема', 'Осветлување и заштита', 'Електро додатоци', 'Комбинирано'],
    errKompanija: 'Внесете назив на компанијата.',
    errLice: 'Внесете контакт лице.',
    errEmail: 'Внесете валидна е-пошта.',
    errSpec: 'Напишете што ви треба.',
    workHoursTitle: 'Работно време',
    sentTitle: 'Примено!',
    sentText: 'Понуда со цени и рокови стигнува за 48 часа.',
    sentRef: 'Реф. бр: СИ-2026-0421',
    formTitle: 'Побарај понуда',
    lKompanija: 'Име на компанија',
    phKompanija: 'пр. Електра Инженеринг ДООЕЛ',
    lLice: 'Контакт лице',
    phLice: 'Име и презиме',
    lEmail: 'Е-пошта',
    phEmail: 'nabavki@kompanija.mk',
    lTelefon: 'Телефон',
    lTip: 'Категорија',
    lSpec: 'Што ви треба',
    phSpec: 'пр. 12× НН ормар 400 V / 250 A, IP 55. Шема во прилог.',
    specHint: 'Напон, струја, количини — колку повеќе, толку побрза понудата.',
    attach: 'Прикачи нацрт или список',
    dropHint: 'PDF · DWG · XLSX — макс. 25 MB',
    send: 'Испрати барање',
  },
  en: {
    headerTitle: 'Contact and quote',
    headerSub: 'Send an inquiry. We reply within 48 hours.',
    tipovi: ['Cables and cable trays', 'LV & MV equipment', 'Lighting and protection', 'Electrical accessories', 'Combined'],
    errKompanija: 'Enter the company name.',
    errLice: 'Enter a contact person.',
    errEmail: 'Enter a valid email.',
    errSpec: 'Describe what you need.',
    workHoursTitle: 'Working hours',
    sentTitle: 'Received!',
    sentText: 'A quote with prices and lead times arrives within 48 hours.',
    sentRef: 'Ref. no: SI-2026-0421',
    formTitle: 'Request a quote',
    lKompanija: 'Company name',
    phKompanija: 'e.g. Elektra Engineering Ltd.',
    lLice: 'Contact person',
    phLice: 'Full name',
    lEmail: 'Email',
    phEmail: 'purchasing@company.com',
    lTelefon: 'Phone',
    lTip: 'Category',
    lSpec: 'What you need',
    phSpec: 'e.g. 12× LV cabinet 400 V / 250 A, IP 55. Diagram attached.',
    specHint: 'Voltage, current, quantities — the more details, the faster the quote.',
    attach: 'Attach a drawing or list',
    dropHint: 'PDF · DWG · XLSX — max. 25 MB',
    send: 'Send inquiry',
  },
}

const inputCls =
  'w-full border border-line bg-white px-4 py-3 text-sm text-ink placeholder:text-muted/60 focus:border-green-600 focus:outline-none transition-colors duration-200'
const labelCls = 'tech-label mb-2 block text-muted'

function Field({ id, label, required, error, children }) {
  return (
    <div>
      <label htmlFor={id} className={labelCls}>
        {label} {required && <span className="text-green-700" aria-hidden="true">*</span>}
      </label>
      {children}
      {error && (
        <p role="alert" className="mt-1.5 text-xs text-red-600">
          {error}
        </p>
      )}
    </div>
  )
}

export default function Kontakt() {
  const lang = useLang()
  const t = T[lang]
  const COMPANY = getCompany(lang)

  // Тема од копчето „Прашај за овој производ" — ја пополнува спецификацијата
  const [params] = useSearchParams()
  const tema = params.get('tema')

  const [form, setForm] = useState({
    kompanija: '',
    lice: '',
    email: '',
    telefon: '',
    tip: t.tipovi[0],
    specifikacija: tema ? `${tema} — ` : '',
    nacrt: null,
  })
  const [errors, setErrors] = useState({})
  const [sent, setSent] = useState(false)

  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value })

  const submit = (e) => {
    e.preventDefault()
    const err = {}
    if (!form.kompanija.trim()) err.kompanija = t.errKompanija
    if (!form.lice.trim()) err.lice = t.errLice
    if (!/^\S+@\S+\.\S+$/.test(form.email)) err.email = t.errEmail
    if (!form.specifikacija.trim()) err.specifikacija = t.errSpec
    setErrors(err)
    if (Object.keys(err).length === 0) setSent(true)
  }

  return (
    <>
      <PageHeader title={t.headerTitle} subtitle={t.headerSub} art={<KontaktArt />} />

      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-[1fr_1.4fr] lg:px-8">
          {/* ─── Форма — прва на мобилен ──────────────────────── */}
          <div className="relative order-first border border-line bg-white p-6 sm:p-8 lg:order-none lg:col-start-2 lg:row-start-1">
            <CornerTicks />
            {sent ? (
              <div className="flex min-h-[420px] flex-col items-center justify-center text-center" role="status">
                <CheckCircle2 size={48} strokeWidth={1.5} className="text-green-600" aria-hidden="true" />
                <h2 className="display-title mt-6 text-2xl font-semibold text-green-950">{t.sentTitle}</h2>
                <p className="mt-3 max-w-md text-sm leading-relaxed text-muted">{t.sentText}</p>
                <p className="mt-6 border border-green-600/40 bg-green-50 px-5 py-2.5 num text-sm text-green-700">
                  {t.sentRef}
                </p>
              </div>
            ) : (
              <form onSubmit={submit} noValidate>
                <h2 className="display-title text-xl font-semibold text-green-950">{t.formTitle}</h2>

                <div className="mt-7 grid gap-5 sm:grid-cols-2">
                  <div className="sm:col-span-2">
                    <Field id="kompanija" label={t.lKompanija} required error={errors.kompanija}>
                      <input id="kompanija" type="text" className={inputCls} placeholder={t.phKompanija} value={form.kompanija} onChange={set('kompanija')} required />
                    </Field>
                  </div>
                  <Field id="lice" label={t.lLice} required error={errors.lice}>
                    <input id="lice" type="text" className={inputCls} placeholder={t.phLice} value={form.lice} onChange={set('lice')} required />
                  </Field>
                  <Field id="telefon" label={t.lTelefon}>
                    <input id="telefon" type="tel" autoComplete="tel" className={inputCls} placeholder="+389 XX XXX XXX" value={form.telefon} onChange={set('telefon')} />
                  </Field>
                  <Field id="email" label={t.lEmail} required error={errors.email}>
                    <input id="email" type="email" autoComplete="email" className={inputCls} placeholder={t.phEmail} value={form.email} onChange={set('email')} required />
                  </Field>
                  <Field id="tip" label={t.lTip}>
                    <select id="tip" className={`${inputCls} cursor-pointer`} value={form.tip} onChange={set('tip')}>
                      {t.tipovi.map((x) => (
                        <option key={x} value={x}>{x}</option>
                      ))}
                    </select>
                  </Field>
                  <div className="sm:col-span-2">
                    <Field id="specifikacija" label={t.lSpec} required error={errors.specifikacija}>
                      <textarea
                        id="specifikacija"
                        rows={5}
                        className={inputCls}
                        placeholder={t.phSpec}
                        value={form.specifikacija}
                        onChange={set('specifikacija')}
                        required
                      />
                    </Field>
                    <p className="mt-1.5 text-xs text-muted">{t.specHint}</p>
                  </div>
                  <div className="sm:col-span-2">
                    <label
                      htmlFor="nacrt"
                      className="flex cursor-pointer items-center gap-3 border border-dashed border-line bg-surface px-4 py-3.5 transition-colors duration-200 hover:border-green-600"
                    >
                      <Upload size={18} strokeWidth={1.8} className="shrink-0 text-green-600" aria-hidden="true" />
                      <span className="text-sm text-muted">
                        {form.nacrt ? <span className="num text-green-950">{form.nacrt}</span> : t.attach}
                      </span>
                      <span className="tech-label ml-auto hidden text-muted/70 sm:block">{t.dropHint}</span>
                      <input
                        id="nacrt"
                        type="file"
                        className="sr-only"
                        accept=".pdf,.dwg,.dxf,.xlsx"
                        onChange={(e) => setForm({ ...form, nacrt: e.target.files[0]?.name ?? null })}
                      />
                    </label>
                  </div>
                </div>

                <button
                  type="submit"
                  className="mt-7 inline-flex w-full cursor-pointer items-center justify-center gap-2 border border-green-700 bg-green-700 px-6 py-3.5 font-display text-[13px] font-semibold uppercase tracking-widest text-white transition-colors duration-200 hover:bg-transparent hover:text-green-700 sm:w-auto"
                >
                  {t.send} <ArrowRight size={14} strokeWidth={2.2} aria-hidden="true" />
                </button>
              </form>
            )}
          </div>

          {/* ─── Локации и работно време ──────────────────────── */}
          <div className="space-y-5 lg:col-start-1 lg:row-start-1">
            {[COMPANY.hq, COMPANY.factory].map((loc) => (
              <div key={loc.label} className="relative border border-line bg-surface p-6">
                <CornerTicks />
                <div className="flex items-center gap-3">
                  <Building2 size={20} strokeWidth={1.8} className="text-green-600" aria-hidden="true" />
                  <h2 className="display-title text-lg font-semibold text-green-950">{loc.label}</h2>
                </div>
                <ul className="mt-4 space-y-2.5 text-sm text-muted">
                  <li className="flex gap-2.5">
                    <MapPin size={15} strokeWidth={2} className="mt-0.5 shrink-0 text-green-600" aria-hidden="true" />
                    <span>
                      {loc.address}
                      <br />
                      {loc.city}
                    </span>
                  </li>
                  <li className="flex items-center gap-2.5">
                    <Phone size={15} strokeWidth={2} className="shrink-0 text-green-600" aria-hidden="true" />
                    <a href={`tel:${loc.phone.replace(/\s/g, '')}`} className="cursor-pointer num text-[13px] hover:text-green-700">
                      {loc.phone}
                    </a>
                  </li>
                  <li className="flex items-center gap-2.5">
                    <Mail size={15} strokeWidth={2} className="shrink-0 text-green-600" aria-hidden="true" />
                    <a href={`mailto:${loc.email}`} className="cursor-pointer num text-[13px] hover:text-green-700">
                      {loc.email}
                    </a>
                  </li>
                </ul>
              </div>
            ))}

            <div className="border border-line bg-surface p-6">
              <div className="flex items-center gap-3">
                <Clock size={20} strokeWidth={1.8} className="text-green-600" aria-hidden="true" />
                <h2 className="display-title text-lg font-semibold text-green-950">{t.workHoursTitle}</h2>
              </div>
              <p className="mt-3 num text-[13px] text-muted">{COMPANY.workHours}</p>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
