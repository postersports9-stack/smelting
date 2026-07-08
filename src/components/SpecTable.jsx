// Табела со технички податоци — светла, 1px линии, табеларни цифри
export default function SpecTable({ caption, columns, rows }) {
  return (
    <div className="overflow-x-auto border border-line bg-white">
      <table className="w-full min-w-[560px] border-collapse text-left text-sm">
        {caption && <caption className="sr-only">{caption}</caption>}
        <thead>
          <tr className="bg-green-900">
            {columns.map((c) => (
              <th key={c} scope="col" className="tech-label border-b border-line px-4 py-3 font-medium text-white">
                {c}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, i) => (
            <tr key={i} className="border-b border-line odd:bg-surface last:border-b-0">
              {row.map((cell, j) => (
                <td
                  key={j}
                  className={`px-4 py-3 align-top ${
                    j === 0 ? 'font-medium text-green-950' : 'num text-[13px] text-muted'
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
