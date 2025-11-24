import { Button } from "@/components/ui/button"

export function FreeTrial() {
  return (
    <section className="py-16 bg-muted">
      <div className="container mx-auto px-4 text-center">
        <h2 className="text-3xl md:text-4xl font-bold mb-6">Essai gratuit de 24h dès maintenant</h2>
        <Button size="lg" className="bg-primary hover:bg-primary/90 text-white font-semibold px-8">
          24H Essai gratuit
        </Button>
      </div>
    </section>
  )
}
