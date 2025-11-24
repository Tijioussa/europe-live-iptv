import { Tv, Gauge, Star, Shield } from "lucide-react"

const features = [
  {
    icon: Tv,
    title: "100% Compatibile",
    description:
      "Notre Abonnement IPTV est compatible avec toutes les applications, les TV Boxes, et tout nouveau dispositif disponible sur le marché.",
  },
  {
    icon: Gauge,
    title: "Haute Performance",
    description:
      "Grâce à nos serveurs à la pointe de la technologie, profitez de vos émissions et événements préférés avec la plus haute qualité et performance.",
  },
  {
    icon: Star,
    title: "Contenu Inestimable",
    description:
      "Accédez à toutes les chaînes premium du monde entier avec les chaînes, films et séries les plus demandés, livré automatiquement par email.",
  },
  {
    icon: Shield,
    title: "Garanties Etendues",
    description:
      "Avec des serveurs haute de gamme dotés de la technologie antigel et d'aniti-freezing, nous offrons l'expérience IPTV la plus fiable.",
  },
]

export function Features() {
  return (
    <section className="py-20 bg-muted">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-4 text-balance">
          Un Abonnement IPTV Riche et Facile d&apos;Installation
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mt-16">
          {features.map((feature, index) => (
            <div key={index} className="bg-white p-8 rounded-lg text-center hover:shadow-lg transition-shadow">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-primary/10 rounded-full mb-6">
                <feature.icon className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-xl font-bold mb-4">{feature.title}</h3>
              <p className="text-muted-foreground mb-6 text-pretty">{feature.description}</p>
              <a href="#pricing" className="text-primary font-semibold hover:underline">
                Découvrir les Plans
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
