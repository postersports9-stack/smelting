// Наслов на секција: технички број + жолта ознака + структурен наслов
export default function SectionTitle({ num, title, lead, dark = true }) {
  return (
    <header className="mb-10 max-w-3xl">
      <div className="mb-3 flex items-center gap-3">
        <span className="h-px w-8 bg-brand" aria-hidden="true" />
        <span className={`tech-label ${dark ? 'text-brand' : 'text-navy-700'}`}>{num}</span>
      </div>
      <h2
        className={`display-title text-3xl font-semibold sm:text-4xl ${
          dark ? 'text-white' : 'text-navy-900'
        }`}
      >
        {title}
      </h2>
      {lead && (
        <p className={`mt-4 text-base leading-relaxed ${dark ? 'text-steel' : 'text-steel-dark'}`}>
          {lead}
        </p>
      )}
    </header>
  )
}
