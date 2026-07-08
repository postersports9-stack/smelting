import { Link } from 'react-router-dom'
import { MessageSquareText } from 'lucide-react'
import { useLang, useLocalePath } from '../i18n.jsx'

// Копче „Прашај за овој производ“ — води кон контакт со пополнета тема
export default function AskButton({ topic, dark = false, className = '' }) {
  const lang = useLang()
  const lp = useLocalePath()

  return (
    <Link
      to={`${lp('/kontakt')}?tema=${encodeURIComponent(topic)}`}
      className={`inline-flex cursor-pointer items-center gap-2.5 border px-5 py-3 font-display text-[13px] font-semibold uppercase tracking-widest transition-colors duration-200 ${
        dark
          ? 'border-white/60 text-white hover:border-white hover:bg-white hover:text-green-950'
          : 'border-green-700 text-green-700 hover:bg-green-700 hover:text-white'
      } ${className}`}
    >
      <MessageSquareText size={15} strokeWidth={2} aria-hidden="true" />
      {lang === 'en' ? 'Ask about this product' : 'Прашај за овој производ'}
    </Link>
  )
}
