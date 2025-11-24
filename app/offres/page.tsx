import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Check } from "lucide-react"
import { Badge } from "@/components/ui/badge"

const plans = [
  {
    name: "Pack Comfort",
    duration: "1 Mois",
    price: "7",
    cents: "95",
    features: [
      "+50,000 Chaînes Live & Sportives",
      "+25,000 Films & Séries Mondiales",
      "Chaînes PPV (UFC, NBA..)",
      "Catch-up et EPG",
      "Support Expert",
      "Garrantie à vie",
      "3 Mois Gratuitement",
    ],
    popular: false,
  },
  {
    name: "Comfort Plus",
    duration: "3 Mois",
    price: "17",
    cents: "95",
    features: [
      "+50,000 Chaînes Live & Sportives",
      "+25,000 Films & Séries Mondiales",
      "Chaînes PPV (UFC, NBA..)",
      "Catch-up et EPG",
      "Support Expert",
      "Garrantie à vie",
      "3 Mois Gratuitement",
    ],
    popular: false,
  },
  {
    name: "Pack Premium",
    duration: "6 Mois",
    price: "27",
    cents: "95",
    features: [
      "+50,000 Chaînes Live & Sportives",
      "+25,000 Films & Séries Mondiales",
      "Chaînes PPV (UFC, NBA..)",
      "Catch-up et EPG",
      "Support Expert",
      "Garrantie à vie",
      "3 Mois Gratuitement",
    ],
    popular: false,
  },
  {
    name: "Premium Plus",
    duration: "12 Mois + 3 Mois Gratuit",
    price: "47",
    cents: "95",
    features: [
      "+50,000 Chaînes Live & Sportives",
      "+25,000 Films & Séries Mondiales",
      "Chaînes PPV (UFC, NBA..)",
      "Catch-up et EPG",
      "Support Expert",
      "Garrantie à vie",
      "3 Mois Gratuitement",
    ],
    popular: true,
  },
]

export default function OffresPage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />

      <div className="container mx-auto px-4 py-12">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold mb-4 text-balance">Nos Offres IPTV Premium</h1>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto text-pretty">
            Choisissez le pack qui vous convient et profitez de +50,000 chaînes en qualité 4K UHD
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl mx-auto">
          {plans.map((plan, index) => (
            <div
              key={index}
              className={`relative bg-white border-2 ${plan.popular ? "border-primary" : "border-border"} rounded-lg p-6 hover:shadow-xl transition-shadow`}
            >
              {plan.popular && (
                <Badge className="absolute -top-3 left-1/2 -translate-x-1/2 bg-primary text-white">
                  Meilleure Vente
                </Badge>
              )}

              <h3 className="text-xl font-bold mb-2">{plan.name}</h3>
              <p className="text-sm text-muted-foreground mb-4">{plan.duration}</p>

              <div className="mb-6">
                <div className="flex items-start">
                  <span className="text-2xl font-bold">€</span>
                  <span className="text-5xl font-bold">{plan.price}</span>
                  <span className="text-2xl font-bold">{plan.cents}</span>
                </div>
                <p className="text-sm text-muted-foreground">TVA inclus</p>
              </div>

              <ul className="space-y-3 mb-6">
                {plan.features.map((feature, fIndex) => (
                  <li key={fIndex} className="flex items-start gap-2">
                    <Check className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                    <span className="text-sm">{feature}</span>
                  </li>
                ))}
              </ul>

              <Button className="w-full bg-primary hover:bg-primary/90 text-white font-semibold" size="lg" asChild>
                <a
                  href={`/checkout/${index === 0 ? "1-mois" : index === 1 ? "3-mois" : index === 2 ? "6-mois" : "12-mois"}`}
                >
                  J&apos;EN PROFITE →
                </a>
              </Button>

              <p className="text-xs text-center text-muted-foreground mt-4">
                Livraison instantanée par Email après confirmation de paiement
              </p>
            </div>
          ))}
        </div>

        <div className="mt-16 max-w-3xl mx-auto">
          <div className="bg-card border rounded-lg p-8 text-center">
            <h2 className="text-2xl font-bold mb-4">Paiement Cryptomonnaie Accepté</h2>
            <p className="text-muted-foreground mb-6">
              Nous acceptons Bitcoin, USDT (TRC20 & ERC20), et Ethereum pour des transactions rapides et sécurisées
            </p>
            <div className="flex justify-center gap-8 text-4xl">
              <span title="Bitcoin">₿</span>
              <span title="USDT">₮</span>
              <span title="Ethereum">Ξ</span>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  )
}
