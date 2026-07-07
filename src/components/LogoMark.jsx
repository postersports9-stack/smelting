// Упростена SVG реконструкција на амблемот: техничка мрежа + жолта елипса + „S“ крива
export default function LogoMark({ size = 40 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 48 48"
      fill="none"
      aria-hidden="true"
      className="shrink-0"
    >
      {/* Мрежа со нишани */}
      <g stroke="currentColor" strokeWidth="1.4" opacity="0.85">
        <line x1="10" y1="2" x2="10" y2="46" />
        <line x1="24" y1="0" x2="24" y2="48" />
        <line x1="38" y1="2" x2="38" y2="46" />
        <line x1="2" y1="12" x2="46" y2="12" />
        <line x1="0" y1="24" x2="48" y2="24" />
        <line x1="2" y1="36" x2="46" y2="36" />
      </g>
      {/* Жолта елипса */}
      <ellipse cx="24" cy="24" rx="17" ry="12.5" fill="#FCE205" stroke="currentColor" strokeWidth="2.2" />
      {/* „S“ линија — електричен лак */}
      <path
        d="M30 13.5 C 21 16, 27 22, 23.5 25 C 20 28, 26 32, 18 34.5"
        stroke="currentColor"
        strokeWidth="3.4"
        strokeLinecap="round"
        fill="none"
      />
    </svg>
  )
}
