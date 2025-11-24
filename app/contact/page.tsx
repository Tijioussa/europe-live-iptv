import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Mail, MessageSquare } from "lucide-react"

export default function ContactPage() {
  return (
    <main className="min-h-screen">
      <Header />

      <section className="pt-32 pb-20 bg-gradient-to-b from-muted to-white">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl md:text-5xl font-bold text-center mb-6">Contactez Nous</h1>
          <p className="text-center text-muted-foreground max-w-2xl mx-auto text-lg text-pretty">
            Notre équipe d&apos;assistance est là pour vous aider. Contactez-nous par email ou via WhatsApp.
          </p>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 max-w-4xl">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
            <div className="bg-muted p-8 rounded-lg text-center">
              <Mail className="w-12 h-12 text-primary mx-auto mb-4" />
              <h3 className="text-xl font-bold mb-2">Email</h3>
              <a href="mailto:tiji@op.pl" className="text-primary hover:underline">
                tiji@op.pl
              </a>
            </div>

            <div className="bg-muted p-8 rounded-lg text-center">
              <MessageSquare className="w-12 h-12 text-primary mx-auto mb-4" />
              <h3 className="text-xl font-bold mb-2">WhatsApp</h3>
              <a
                href="https://wa.me/33745479580"
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary hover:underline"
              >
                +33 745 479 580
              </a>
            </div>
          </div>

          <div className="bg-muted p-8 rounded-lg">
            <h3 className="text-2xl font-bold mb-6">Envoyez-nous un message</h3>
            <form className="space-y-6">
              <div>
                <label htmlFor="name" className="block text-sm font-medium mb-2">
                  Nom
                </label>
                <Input id="name" placeholder="Votre nom" />
              </div>

              <div>
                <label htmlFor="email" className="block text-sm font-medium mb-2">
                  Email
                </label>
                <Input id="email" type="email" placeholder="votre@email.com" />
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-medium mb-2">
                  Message
                </label>
                <Textarea id="message" placeholder="Votre message..." rows={6} />
              </div>

              <Button type="submit" size="lg" className="w-full bg-primary hover:bg-primary/90 text-white">
                Envoyer le message
              </Button>
            </form>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
