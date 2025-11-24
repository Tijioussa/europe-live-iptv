import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Badge } from "@/components/ui/badge"

const channelCategories = [
  {
    name: "Sport",
    channels: ["BeIN Sports", "RMC Sport", "Canal+ Sport", "Eurosport", "L'Équipe"],
    count: "500+",
  },
  {
    name: "Films & Séries",
    channels: ["Canal+ Cinéma", "OCS", "Netflix", "Prime Video", "Disney+"],
    count: "25,000+",
  },
  {
    name: "Divertissement",
    channels: ["TF1", "France 2", "M6", "W9", "TMC"],
    count: "1,000+",
  },
  {
    name: "Enfants",
    channels: ["Disney Channel", "Gulli", "Cartoon Network", "Nickelodeon", "Tiji"],
    count: "200+",
  },
  {
    name: "Actualités",
    channels: ["BFM TV", "CNews", "LCI", "France Info", "France 24"],
    count: "150+",
  },
  {
    name: "International",
    channels: ["BBC", "CNN", "Al Jazeera", "Rai", "RTL"],
    count: "10,000+",
  },
]

export default function ChannelsPage() {
  return (
    <main className="min-h-screen">
      <Header />

      <section className="pt-32 pb-20 bg-gradient-to-b from-muted to-white">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl md:text-5xl font-bold text-center mb-6">Nos Chaînes TV</h1>
          <p className="text-center text-muted-foreground max-w-2xl mx-auto text-lg text-pretty">
            Accédez à plus de 50,000 chaînes en direct et 25,000+ films et séries du monde entier
          </p>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {channelCategories.map((category, index) => (
              <div key={index} className="bg-muted rounded-lg p-6">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-2xl font-bold">{category.name}</h3>
                  <Badge variant="secondary">{category.count}</Badge>
                </div>
                <ul className="space-y-2">
                  {category.channels.map((channel, cIndex) => (
                    <li key={cIndex} className="flex items-center gap-2">
                      <div className="w-2 h-2 bg-primary rounded-full" />
                      <span className="text-muted-foreground">{channel}</span>
                    </li>
                  ))}
                  <li className="text-primary font-semibold">+ beaucoup plus</li>
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
