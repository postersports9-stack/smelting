import { createContext, useContext, useEffect } from 'react'

// Активен јазик — 'mk' (основен) или 'en' (под /en префикс)
const LangContext = createContext('mk')

export function LangProvider({ lang, children }) {
  useEffect(() => {
    document.documentElement.lang = lang
  }, [lang])
  return <LangContext.Provider value={lang}>{children}</LangContext.Provider>
}

export function useLang() {
  return useContext(LangContext)
}

// Враќа функција што ја префиксира патеката со /en кога е активен англискиот
export function useLocalePath() {
  const lang = useLang()
  return (to) => (lang === 'en' ? (to === '/' ? '/en' : `/en${to}`) : to)
}
