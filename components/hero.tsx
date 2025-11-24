"use client"

import { Button } from "@/components/ui/button"
import { Play } from "lucide-react"
import { useLanguage } from "@/lib/language-context"

export function Hero() {
  const { t } = useLanguage()

  return (
    <section className="relative min-h-[600px] md:min-h-[700px] flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img
          src="/streaming-movies-tv-shows-collage-netflix-style.jpg"
          alt="Background"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/60" />
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 text-center text-white">
        <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6 text-balance">{t.hero.title}</h1>
        <p className="text-lg md:text-xl mb-4 max-w-4xl mx-auto text-pretty">{t.hero.subtitle}</p>
        <p className="text-lg md:text-xl mb-8 max-w-4xl mx-auto font-semibold text-pretty">{t.hero.description}</p>
        <Button
          size="lg"
          className="bg-primary hover:bg-primary/90 text-white rounded-full px-8 py-6 text-lg font-semibold"
        >
          <Play className="w-5 h-5 mr-2" />
          {t.hero.cta}
        </Button>
      </div>
    </section>
  )
}
