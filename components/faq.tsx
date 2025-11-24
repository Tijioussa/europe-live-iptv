import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"

const faqs = [
  {
    question: "Que se passe-t-il après mon paiement ?",
    answer:
      "Après votre paiement, vous recevrez un email de confirmation et vos coordonnées, cet email est systématiquement envoyé à votre adresse email de paiement avec vos coordonnées ( utilisateur/mot de passe/serveur/Playlist M3U et EPG ) ainsi que les instructions pour bénéficier de votre abonnement, si vous avez des questions, notre agent vous assistera dans le processus d'activation.",
  },
  {
    question: "Ai-je besoin d'un VPN pour protéger mes données de navigation et de connexion ?",
    answer:
      "Avec notre service IPTV, vous n'avez pas besoin d'acheter un abonnement VPN pour protéger vos informations, nous avons intégré des VPN gratuitement pour nos clients, également toutes les données de navigation sont cryptées de bout en bout par un logiciel fourni par un fournisseur externe, même notre propre équipe n'a pas accès à vos détails de connexion.",
  },
  {
    question: "Quelles garanties offrez-vous concernant la qualité du service ?",
    answer:
      "Nous offrons le service IPTV le plus performant au Royaume-Uni et en Europe. Nos serveurs sont équipés d'une bande passante élevée et d'une technologie antigel. Nous proposons également un service de livraison rapide des commandes par e-mail. Si l'un de vos abonnements ne fonctionne pas, nous résolvons systématiquement le problème ou proposons des abonnements alternatifs.",
  },
  {
    question: "Votre abonnement IPTV est-il compatible avec mon application ?",
    answer:
      "Nos abonnements IPTV sont compatibles avec tous les types d'appareils et d'applications. Si vous avez des questions, après avoir acheté votre abonnement, notre agent vous contactera pour vous aider de manière exhaustive.",
  },
]

export function FAQ() {
  return (
    <section className="py-20 bg-muted">
      <div className="container mx-auto px-4 max-w-4xl">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">Question Fréquentes</h2>

        <Accordion type="single" collapsible className="w-full">
          {faqs.map((faq, index) => (
            <AccordionItem key={index} value={`item-${index}`}>
              <AccordionTrigger className="text-left text-lg font-semibold">{faq.question}</AccordionTrigger>
              <AccordionContent className="text-muted-foreground text-pretty">{faq.answer}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  )
}
