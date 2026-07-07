import { useState } from 'react'
import { MapPin, Phone, Mail, Clock, Building2, ArrowLeft, ArrowRight, Upload, CheckCircle2, FileText } from 'lucide-react'
import PageHeader from '../components/PageHeader.jsx'
import CornerTicks from '../components/CornerTicks.jsx'
import { COMPANY } from '../data/company.js'

// ─── Полиња по чекори — Б2Б побарување за понуда ─────────────────────

const STEPS = ['Компанија', 'Спецификација', 'Нацрт и преглед']

const DEJNOSTI = [
  'Електроинженеринг / проектантска куќа',
  'Градежна компанија / изведувач',
  'Мрежен оператор (ЕВН / МЕПСО / дистрибуција)',
  'Индустриски капацитет',
  'Друго',
]

const TIPOVI = [
  'Командни / дистрибутивни ормари',
  'Метални кабли-канали',
  'Заземјување и громобранска заштита',
  'Електроматеријали — големопродажба',
  'Комбинирано побарување',
]

const INIT = {
  kompanija: '',
  edb: '',
  lice: '',
  email: '',
  telefon: '',
  dejnost: DEJNOSTI[0],
  tip: TIPOVI[0],
  specifikacija: '',
  rok: '',
  kolicina: '',
  nacrt: null,
  zabeleska: '',
}

const inputCls =
  'w-full border border-white/15 bg-navy-950 px-4 py-3 text-sm text-white placeholder:text-steel-dark focus:border-brand focus:outline-none transition-colors duration-200'
const labelCls = 'tech-label mb-2 block text-steel'

function Field({ id, label, required, error, children }) {
  return (
    <div>
      <label htmlFor={id} className={labelCls}>
        {label} {required && <span className="text-brand" aria-hidden="true">*</span>}
      </label>
      {children}
      {error && (
        <p role="alert" className="mt-1.5 font-mono text-xs text-red-400">
          {error}
        </p>
      )}
    </div>
  )
}

export default function Kontakt() {
  const [step, setStep] = useState(0)
  const [form, setForm] = useState(INIT)
  const [errors, setErrors] = useState({})
  const [sent, setSent] = useState(false)

  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value })

  const validate = () => {
    const err = {}
    if (step === 0) {
      if (!form.kompanija.trim()) err.kompanija = 'Внесете назив на компанијата.'
      if (!form.edb.trim()) err.edb = 'Внесете ЕДБ или ЕМБГ.'
      if (!form.lice.trim()) err.lice = 'Внесете контакт лице.'
      if (!/^\S+@\S+\.\S+$/.test(form.email)) err.email = 'Внесете валидна е-пошта.'
    }
    if (step === 1 && !form.specifikacija.trim()) {
      err.specifikacija = 'Опишете ја спецификацијата на проектот.'
    }
    setErrors(err)
    return Object.keys(err).length === 0
  }

  const next = () => validate() && setStep((s) => Math.min(s + 1, 2))
  const back = () => setStep((s) => Math.max(s - 1, 0))
  const submit = (e) => {
    e.preventDefault()
    if (validate()) setSent(true)
  }

  return (
    <>
      <PageHeader
        num="05"
        title="Контакт и Б2Б побарај понуда"
        subtitle="Директна линија до нашиот инженерски тим — за проектантски куќи, изведувачи и оператори на дистрибутивна мрежа."
        meta={[
          { label: 'Одговор', value: '≤ 48 часа' },
          { label: 'ЕДБ', value: COMPANY.edb },
        ]}
      />

      <section className="bg-navy-900 py-16 sm:py-20">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-[1fr_1.4fr] lg:px-8">
          {/* ─── Лево: корпоративни податоци ─────────────────── */}
          <div className="space-y-5">
            {[COMPANY.hq, COMPANY.factory].map((loc) => (
              <div key={loc.label} className="relative border border-white/10 bg-navy-850 p-6">
                <CornerTicks />
                <div className="flex items-center gap-3">
                  <Building2 size={20} strokeWidth={1.8} className="text-brand" aria-hidden="true" />
                  <h2 className="display-title text-lg font-semibold text-white">{loc.label}</h2>
                </div>
                <ul className="mt-4 space-y-2.5 text-sm text-steel">
                  <li className="flex gap-2.5">
                    <MapPin size={15} strokeWidth={2} className="mt-0.5 shrink-0 text-brand" aria-hidden="true" />
                    <span>
                      {loc.address}
                      <br />
                      {loc.city}
                    </span>
                  </li>
                  <li className="flex items-center gap-2.5">
                    <Phone size={15} strokeWidth={2} className="shrink-0 text-brand" aria-hidden="true" />
                    <a href={`tel:${loc.phone.replace(/\s/g, '')}`} className="cursor-pointer font-mono text-[13px] hover:text-brand">
                      {loc.phone}
                    </a>
                  </li>
                  <li className="flex items-center gap-2.5">
                    <Mail size={15} strokeWidth={2} className="shrink-0 text-brand" aria-hidden="true" />
                    <a href={`mailto:${loc.email}`} className="cursor-pointer font-mono text-[13px] hover:text-brand">
                      {loc.email}
                    </a>
                  </li>
                </ul>
              </div>
            ))}

            <div className="border border-white/10 bg-navy-850 p-6">
              <div className="flex items-center gap-3">
                <Clock size={20} strokeWidth={1.8} className="text-brand" aria-hidden="true" />
                <h2 className="display-title text-lg font-semibold text-white">Работно време</h2>
              </div>
              <p className="mt-3 font-mono text-[13px] text-steel">{COMPANY.workHours}</p>
              <p className="tech-label mt-4 border-t border-white/10 pt-3 text-steel-dark">
                Регионална трговска мрежа: Скопје · Велес · Штип · Битола (дистрибутивни партнери)
              </p>
            </div>
          </div>

          {/* ─── Десно: повеќечекорна форма ──────────────────── */}
          <div className="relative border border-white/10 bg-navy-950 p-6 sm:p-8">
            <CornerTicks />
            {sent ? (
              <div className="flex min-h-[420px] flex-col items-center justify-center text-center" role="status">
                <CheckCircle2 size={48} strokeWidth={1.5} className="text-brand" aria-hidden="true" />
                <h2 className="display-title mt-6 text-2xl font-semibold text-white">Побарувањето е примено</h2>
                <p className="mt-3 max-w-md text-sm leading-relaxed text-steel">
                  Вашето побарување е заведено под референтен број. Инженерскиот тим ќе одговори со техничка понуда во рок од 48 часа.
                </p>
                <p className="mt-6 border border-brand/40 px-5 py-2.5 font-mono text-sm text-brand">
                  Реф. бр: СИ-2026-0421
                </p>
              </div>
            ) : (
              <form onSubmit={submit} noValidate>
                <h2 className="display-title text-xl font-semibold text-white">Побарај понуда</h2>

                {/* Индикатор на чекор */}
                <ol className="mt-6 grid grid-cols-3 gap-px border border-white/10 bg-white/10" aria-label="Чекори">
                  {STEPS.map((s, i) => (
                    <li
                      key={s}
                      aria-current={i === step ? 'step' : undefined}
                      className={`px-3 py-2.5 text-center ${
                        i === step ? 'bg-brand text-navy-900' : i < step ? 'bg-navy-800 text-brand' : 'bg-navy-950 text-steel-dark'
                      }`}
                    >
                      <span className="tech-label block">Чекор {i + 1}</span>
                      <span className="font-display text-[13px] font-semibold uppercase tracking-wider">{s}</span>
                    </li>
                  ))}
                </ol>

                {/* Чекор 1: Компанија */}
                {step === 0 && (
                  <div className="fade-up mt-7 grid gap-5 sm:grid-cols-2">
                    <div className="sm:col-span-2">
                      <Field id="kompanija" label="Име на компанија" required error={errors.kompanija}>
                        <input id="kompanija" type="text" className={inputCls} placeholder="пр. Електра Инженеринг ДООЕЛ" value={form.kompanija} onChange={set('kompanija')} required />
                      </Field>
                    </div>
                    <Field id="edb" label="ЕДБ / ЕМБГ" required error={errors.edb}>
                      <input id="edb" type="text" inputMode="numeric" className={inputCls} placeholder="4030XXXXXXXXX" value={form.edb} onChange={set('edb')} required />
                    </Field>
                    <Field id="lice" label="Контакт лице" required error={errors.lice}>
                      <input id="lice" type="text" className={inputCls} placeholder="Име и презиме" value={form.lice} onChange={set('lice')} required />
                    </Field>
                    <Field id="email" label="Е-пошта" required error={errors.email}>
                      <input id="email" type="email" autoComplete="email" className={inputCls} placeholder="nabavki@kompanija.mk" value={form.email} onChange={set('email')} required />
                    </Field>
                    <Field id="telefon" label="Телефон">
                      <input id="telefon" type="tel" autoComplete="tel" className={inputCls} placeholder="+389 XX XXX XXX" value={form.telefon} onChange={set('telefon')} />
                    </Field>
                    <div className="sm:col-span-2">
                      <Field id="dejnost" label="Дејност на компанијата">
                        <select id="dejnost" className={`${inputCls} cursor-pointer`} value={form.dejnost} onChange={set('dejnost')}>
                          {DEJNOSTI.map((d) => (
                            <option key={d} value={d}>{d}</option>
                          ))}
                        </select>
                      </Field>
                    </div>
                  </div>
                )}

                {/* Чекор 2: Спецификација */}
                {step === 1 && (
                  <div className="fade-up mt-7 grid gap-5 sm:grid-cols-2">
                    <div className="sm:col-span-2">
                      <Field id="tip" label="Тип на побарување">
                        <select id="tip" className={`${inputCls} cursor-pointer`} value={form.tip} onChange={set('tip')}>
                          {TIPOVI.map((t) => (
                            <option key={t} value={t}>{t}</option>
                          ))}
                        </select>
                      </Field>
                    </div>
                    <div className="sm:col-span-2">
                      <Field id="specifikacija" label="Спецификација на проект" required error={errors.specifikacija}>
                        <textarea
                          id="specifikacija"
                          rows={6}
                          className={inputCls}
                          placeholder="пр. 12× дистрибутивен ормар 400 V / 250 A, IP 55, за ТС 10/0.4 kV — со еднополна шема во прилог…"
                          value={form.specifikacija}
                          onChange={set('specifikacija')}
                          required
                        />
                      </Field>
                      <p className="mt-1.5 font-mono text-xs text-steel-dark">
                        Наведете напонско ниво, струја, степен на заштита и количини — забрзува изработка на понудата.
                      </p>
                    </div>
                    <Field id="rok" label="Посакуван рок на испорака">
                      <input id="rok" type="text" className={inputCls} placeholder="пр. 6 недели / септември 2026" value={form.rok} onChange={set('rok')} />
                    </Field>
                    <Field id="kolicina" label="Проценета количина">
                      <input id="kolicina" type="text" className={inputCls} placeholder="пр. 12 ормари / 400 m канал" value={form.kolicina} onChange={set('kolicina')} />
                    </Field>
                  </div>
                )}

                {/* Чекор 3: Нацрт и преглед */}
                {step === 2 && (
                  <div className="fade-up mt-7 space-y-6">
                    <div>
                      <span className={labelCls}>Прикачување технички нацрт</span>
                      <label
                        htmlFor="nacrt"
                        className="flex cursor-pointer flex-col items-center gap-3 border border-dashed border-white/25 bg-navy-900 px-6 py-9 text-center transition-colors duration-200 hover:border-brand"
                      >
                        <Upload size={24} strokeWidth={1.8} className="text-brand" aria-hidden="true" />
                        <span className="text-sm text-steel">
                          {form.nacrt ? (
                            <span className="font-mono text-white">{form.nacrt}</span>
                          ) : (
                            <>Повлечете датотека или <span className="text-brand underline">изберете од уред</span></>
                          )}
                        </span>
                        <span className="tech-label text-steel-dark">PDF · DWG · XLSX — макс. 25 MB</span>
                        <input
                          id="nacrt"
                          type="file"
                          className="sr-only"
                          accept=".pdf,.dwg,.dxf,.xlsx"
                          onChange={(e) => setForm({ ...form, nacrt: e.target.files[0]?.name ?? null })}
                        />
                      </label>
                    </div>

                    <Field id="zabeleska" label="Дополнителна забелешка">
                      <textarea id="zabeleska" rows={3} className={inputCls} placeholder="Посебни барања за испорака, монтажа или атестна документација…" value={form.zabeleska} onChange={set('zabeleska')} />
                    </Field>

                    {/* Преглед */}
                    <div className="border border-white/10">
                      <p className="tech-label flex items-center gap-2 border-b border-white/10 bg-navy-800 px-4 py-2.5 text-brand">
                        <FileText size={13} strokeWidth={2} aria-hidden="true" /> Преглед на побарувањето
                      </p>
                      <dl className="divide-y divide-white/5 text-[13px]">
                        {[
                          ['Компанија', form.kompanija],
                          ['ЕДБ/ЕМБГ', form.edb],
                          ['Контакт', `${form.lice} · ${form.email}`],
                          ['Тип', form.tip],
                          ['Нацрт', form.nacrt ?? '— без прилог —'],
                        ].map(([k, v]) => (
                          <div key={k} className="flex justify-between gap-4 px-4 py-2">
                            <dt className="text-steel-dark">{k}</dt>
                            <dd className="text-right font-mono text-white">{v || '—'}</dd>
                          </div>
                        ))}
                      </dl>
                    </div>
                  </div>
                )}

                {/* Навигација на чекори */}
                <div className="mt-8 flex items-center justify-between border-t border-white/10 pt-6">
                  <button
                    type="button"
                    onClick={back}
                    disabled={step === 0}
                    className="inline-flex cursor-pointer items-center gap-2 border border-white/20 px-5 py-3 font-display text-[13px] font-semibold uppercase tracking-widest text-white transition-colors duration-200 hover:border-brand hover:text-brand disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    <ArrowLeft size={14} strokeWidth={2.2} aria-hidden="true" /> Назад
                  </button>
                  {step < 2 ? (
                    <button
                      type="button"
                      onClick={next}
                      className="inline-flex cursor-pointer items-center gap-2 border border-brand bg-brand px-6 py-3 font-display text-[13px] font-semibold uppercase tracking-widest text-navy-900 transition-colors duration-200 hover:bg-transparent hover:text-brand"
                    >
                      Следен чекор <ArrowRight size={14} strokeWidth={2.2} aria-hidden="true" />
                    </button>
                  ) : (
                    <button
                      type="submit"
                      className="inline-flex cursor-pointer items-center gap-2 border border-brand bg-brand px-6 py-3 font-display text-[13px] font-semibold uppercase tracking-widest text-navy-900 transition-colors duration-200 hover:bg-transparent hover:text-brand"
                    >
                      Испрати побарување <ArrowRight size={14} strokeWidth={2.2} aria-hidden="true" />
                    </button>
                  )}
                </div>
              </form>
            )}
          </div>
        </div>
      </section>
    </>
  )
}
