const testimonials = [
  {
    name: "Guillaume B.",
    text: "Une grande différence dans la recherche d'un fournisseur lPTV expérimenté. J'apprécie votre soutien et je suis très satisfait de la qualité de votre lPTV. Merci beaucoup pour votre réactivité et votre aide précieuse.",
  },
  {
    name: "Eric S.",
    text: "Votre lPTV ne m'a pas seulement permis d'économiser de l'argent, elle m'a aussi permis de passer des moments agréables avec mes proches... Passer une soirée à regarder des films avec ma copine ou profiter d'un match intense avec mes amis... C'est vraiment génial !",
  },
  {
    name: "Luka N.",
    text: "Ma facture mensuelle était trop élevée! entre Netflix, HBO, Amazon Prime, et les chaînes de sport chères ! Maintenant, j'ai tout ce que je veux avec une ÉNORME RÉDUCTION de 90 %, et pour longtemps ! Mon seul regret est de ne pas m'être inscrit plus tôt et d'avoir gaspillé autant d'argent.",
  },
  {
    name: "Emily",
    text: "J'ai dû changer de fournisseur d'lPTV tous les 2 mois, chacun pour des raisons différentes, soit la qualité était mauvaise, soit le support était inexistant, après de nombreuses heures de recherche, je vous ai trouvé et je n'ai pas l'intention de vous changer, merci car vous prenez votre travail au sérieux.",
  },
]

export function Testimonials() {
  return (
    <section className="py-20 bg-muted">
      <div className="container mx-auto px-4">
        <div className="text-center mb-4">
          <p className="text-sm font-semibold text-primary uppercase tracking-wider mb-2">NOS TÉMOIGNAGES</p>
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Ce Que Nos Clients Racontent</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Découvrez ce que nos clients disent de la qualité de nos services et de notre support.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-12">
          {testimonials.map((testimonial, index) => (
            <div key={index} className="bg-white p-8 rounded-lg shadow-sm">
              <p className="text-muted-foreground mb-6 italic text-pretty">&quot;{testimonial.text}&quot;</p>
              <p className="font-bold">{testimonial.name}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
