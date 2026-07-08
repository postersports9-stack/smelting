// Наслов на секција — број, зелена линија, краток наслов
export default function SectionTitle({ num, title, lead, dark = false }) {
  return (
    <header className="mb-10 max-w-3xl">
      <div className="mb-3 flex items-center gap-3">
        <span className="h-px w-8 bg-green-600" aria-hidden="true" />
        <span className={`tech-label ${dark ? 'text-green-100' : 'text-green-700'}`}>{num}</span>
      </div>
      <h2 className={`display-title text-3xl font-semibold sm:text-4xl ${dark ? 'text-white' : 'text-green-950'}`}>
        {title}
      </h2>
      {lead && (
        <p className={`mt-4 text-base leading-relaxed ${dark ? 'text-green-100/80' : 'text-muted'}`}>{lead}</p>
      )}
    </header>
  )
}
