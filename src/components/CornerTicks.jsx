// Регистрациски ознаки во аглите на панел
export default function CornerTicks({ color = 'border-green-600' }) {
  const base = `pointer-events-none absolute z-10 h-3 w-3 ${color}`
  return (
    <>
      <span aria-hidden="true" className={`${base} left-0 top-0 border-l border-t`} />
      <span aria-hidden="true" className={`${base} right-0 top-0 border-r border-t`} />
      <span aria-hidden="true" className={`${base} bottom-0 left-0 border-b border-l`} />
      <span aria-hidden="true" className={`${base} bottom-0 right-0 border-b border-r`} />
    </>
  )
}
