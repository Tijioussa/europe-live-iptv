"use client"

import { createContext, useContext, useState, useEffect, type ReactNode } from "react"
import { translations, type Language } from "./translations"

interface LanguageContextType {
  language: Language
  setLanguage: (lang: Language) => void
  t: typeof translations.fr
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined)

// Map countries to languages
const countryToLanguage: Record<string, Language> = {
  FR: "fr",
  BE: "fr",
  CH: "fr",
  CA: "fr",
  LU: "fr",
  MC: "fr",
  GB: "en",
  US: "en",
  AU: "en",
  NZ: "en",
  IE: "en",
  ES: "es",
  MX: "es",
  AR: "es",
  CO: "es",
  CL: "es",
  PE: "es",
  VE: "es",
  DE: "de",
  AT: "de",
  LI: "de",
  SA: "ar",
  AE: "ar",
  EG: "ar",
  MA: "ar",
  DZ: "ar",
  TN: "ar",
  IQ: "ar",
  JO: "ar",
  KW: "ar",
  LB: "ar",
  IT: "it",
  SM: "it",
  VA: "it",
  PT: "pt",
  BR: "pt",
  AO: "pt",
  MZ: "pt",
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Language>("fr")

  useEffect(() => {
    const savedLang = localStorage.getItem("preferred-language") as Language | null
    if (savedLang && translations[savedLang]) {
      setLanguage(savedLang)
      return
    }

    fetch("/api/detect-language")
      .then((res) => res.json())
      .then((data) => {
        const detectedLang = data.language as Language
        if (detectedLang && translations[detectedLang]) {
          setLanguage(detectedLang)
        }
      })
      .catch(() => {
        // Fallback to browser language
        const browserLang = navigator.language.split("-")[0] as Language
        if (translations[browserLang]) {
          setLanguage(browserLang)
        }
      })
  }, [])

  const handleSetLanguage = (lang: Language) => {
    setLanguage(lang)
    localStorage.setItem("preferred-language", lang)
  }

  return (
    <LanguageContext.Provider
      value={{
        language,
        setLanguage: handleSetLanguage,
        t: translations[language],
      }}
    >
      {children}
    </LanguageContext.Provider>
  )
}

export function useLanguage() {
  const context = useContext(LanguageContext)
  if (!context) {
    throw new Error("useLanguage must be used within LanguageProvider")
  }
  return context
}
