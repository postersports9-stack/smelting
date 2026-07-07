// Табела со технички спецификации — 1px структурни линии, моно вредности
export default function SpecTable({ caption, columns, rows, dark = true }) {
  const border = dark ? 'border-white/10' : 'border-navy-900/15'
  const headBg = dark ? 'bg-navy-800' : 'bg-navy-900'
  const zebra = dark ? 'odd:bg-white/[0.02]' : 'odd:bg-navy-900/[0.03]'
  return (
    <div className={`overflow-x-auto border ${border}`}>
      <table className="w-full min-w-[560px] border-collapse text-left text-sm">
        {caption && <caption className="sr-only">{caption}</caption>}
        <thead>
          <tr className={headBg}>
            {columns.map((c) => (
              <th
                key={c}
                scope="col"
                className={`tech-label border-b ${border} px-4 py-3 font-medium text-brand`}
              >
                {c}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, i) => (
            <tr key={i} className={`${zebra} border-b last:border-b-0 ${border}`}>
              {row.map((cell, j) => (
                <td
                  key={j}
                  className={`px-4 py-3 align-top ${
                    j === 0
                      ? `font-medium ${dark ? 'text-white' : 'text-navy-900'}`
                      : `font-mono text-[13px] ${dark ? 'text-steel' : 'text-steel-dark'}`
                  }`}
                >
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
