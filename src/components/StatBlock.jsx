// Метрички блок — бројка со зелена горна линија. Светла и темна изведба.
export default function StatBlock({ value, label, sub, dark = false }) {
  return (
    <div className={`relative border p-5 ${dark ? 'border-white/15 bg-white/5' : 'border-line bg-white'}`}>
      <span aria-hidden="true" className={`absolute left-0 top-0 h-0.5 w-10 ${dark ? 'bg-green-500' : 'bg-green-600'}`} />
      <p className={`display-title num text-3xl font-semibold sm:text-4xl ${dark ? 'text-white' : 'text-green-950'}`}>
        {value}
      </p>
      <p className={`tech-label mt-2 ${dark ? 'text-green-100' : 'text-green-700'}`}>{label}</p>
      {sub && <p className={`mt-1 text-xs leading-relaxed ${dark ? 'text-green-100/70' : 'text-muted'}`}>{sub}</p>}
    </div>
  )
}
