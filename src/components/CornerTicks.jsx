// Регистрациски ознаки во аглите — blueprint мотив од логото
export default function CornerTicks({ color = 'border-brand' }) {
  const base = `pointer-events-none absolute h-3 w-3 ${color}`
  return (
    <>
      <span aria-hidden="true" className={`${base} left-0 top-0 border-l border-t`} />
      <span aria-hidden="true" className={`${base} right-0 top-0 border-r border-t`} />
      <span aria-hidden="true" className={`${base} bottom-0 left-0 border-b border-l`} />
      <span aria-hidden="true" className={`${base} bottom-0 right-0 border-b border-r`} />
    </>
  )
}
