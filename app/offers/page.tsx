import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Pricing } from "@/components/pricing"

export default function OffersPage() {
  return (
    <main className="min-h-screen">
      <Header />

      <section className="pt-32 pb-12 bg-gradient-to-b from-muted to-white">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl md:text-5xl font-bold text-center mb-6">Nos Offres IPTV</h1>
          <p className="text-center text-muted-foreground max-w-2xl mx-auto text-lg text-pretty">
            Choisissez le forfait qui vous convient le mieux. Tous nos plans incluent un accès complet à notre contenu.
          </p>
        </div>
      </section>

      <Pricing />

      <Footer />
    </main>
  )
}
