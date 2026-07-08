import { useEffect, useRef, useState } from 'react'
import { ImageIcon, X } from 'lucide-react'
import CornerTicks from './CornerTicks.jsx'
import { useLang } from '../i18n.jsx'

// Слика со структурна рамка. Целата слика видлива (object-contain, без сечење).
// Клик на сликата отвора лајтбокс со целосен приказ. Без src → зелен placeholder.
export default function ImageFrame({ src, alt = '', label, ratio = 'aspect-[4/3]', className = '' }) {
  const lang = useLang()
  const [open, setOpen] = useState(false)
  const closeRef = useRef(null)

  useEffect(() => {
    if (!open) return
    closeRef.current?.focus()
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [open])

  const openLabel = lang === 'en' ? `View full image: ${alt || label || ''}` : `Погледни цела слика: ${alt || label || ''}`
  const closeLabel = lang === 'en' ? 'Close' : 'Затвори'

  return (
    <>
      <figure className={`relative border border-line ${className}`}>
        <CornerTicks />
        {src ? (
          <button
            type="button"
            onClick={(e) => {
              e.preventDefault()
              e.stopPropagation()
              setOpen(true)
            }}
            aria-label={openLabel}
            className="block w-full cursor-zoom-in"
          >
            <img src={src} alt={alt} loading="lazy" className={`${ratio} w-full bg-white object-contain`} />
          </button>
        ) : (
          <div
            role="img"
            aria-label={label ? `Фотографија: ${label}` : 'Фотографија наскоро'}
            className={`${ratio} grid-dark flex w-full flex-col items-center justify-center gap-3 bg-gradient-to-br from-green-800 to-green-950`}
          >
            <ImageIcon size={28} strokeWidth={1.5} className="text-green-100/70" aria-hidden="true" />
            {label && <span className="tech-label text-green-100/80">{label}</span>}
          </div>
        )}
      </figure>

      {open && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={alt || label}
          onClick={() => setOpen(false)}
          className="fixed inset-0 z-[100] flex cursor-zoom-out items-center justify-center bg-green-950/95 p-4 sm:p-10"
        >
          <button
            ref={closeRef}
            type="button"
            onClick={() => setOpen(false)}
            aria-label={closeLabel}
            className="absolute right-4 top-4 z-10 cursor-pointer border border-white/40 p-2.5 text-white transition-colors duration-200 hover:border-white hover:bg-white/10"
          >
            <X size={20} strokeWidth={2} />
          </button>
          <img
            src={src}
            alt={alt}
            onClick={(e) => e.stopPropagation()}
            className="max-h-full max-w-full cursor-default border border-white/20 bg-white object-contain"
          />
        </div>
      )}
    </>
  )
}
