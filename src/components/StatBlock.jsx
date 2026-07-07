// Метрички блок — моно бројка со жолта горна линија
export default function StatBlock({ value, label, sub }) {
  return (
    <div className="relative border border-white/10 bg-navy-850 p-5">
      <span aria-hidden="true" className="absolute left-0 top-0 h-0.5 w-10 bg-brand" />
      <p className="font-mono text-3xl font-semibold text-white sm:text-4xl">{value}</p>
      <p className="tech-label mt-2 text-brand">{label}</p>
      {sub && <p className="mt-1 text-xs leading-relaxed text-steel">{sub}</p>}
    </div>
  )
}
