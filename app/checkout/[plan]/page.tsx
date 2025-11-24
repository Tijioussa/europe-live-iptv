"use client"

import type React from "react"
import { useParams } from "next/navigation"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Check, Copy, QrCode } from "lucide-react"
import { useState } from "react"
import { toast } from "@/hooks/use-toast"

const plans = {
  "1-mois": {
    name: "Pack Comfort",
    duration: "1 Mois",
    price: "7.95",
    features: [
      "+50,000 Chaînes Live & Sportives",
      "+25,000 Films & Séries Mondiales",
      "Chaînes PPV (UFC, NBA..)",
      "Catch-up et EPG",
      "Support Expert",
      "Garrantie à vie",
      "3 Mois Gratuitement",
    ],
  },
  "3-mois": {
    name: "Comfort Plus",
    duration: "3 Mois",
    price: "17.95",
    features: [
      "+50,000 Chaînes Live & Sportives",
      "+25,000 Films & Séries Mondiales",
      "Chaînes PPV (UFC, NBA..)",
      "Catch-up et EPG",
      "Support Expert",
      "Garrantie à vie",
      "3 Mois Gratuitement",
    ],
  },
  "6-mois": {
    name: "Pack Premium",
    duration: "6 Mois",
    price: "27.95",
    features: [
      "+50,000 Chaînes Live & Sportives",
      "+25,000 Films & Séries Mondiales",
      "Chaînes PPV (UFC, NBA..)",
      "Catch-up et EPG",
      "Support Expert",
      "Garrantie à vie",
      "3 Mois Gratuitement",
    ],
  },
  "12-mois": {
    name: "Premium Plus",
    duration: "12 Mois + 3 Mois Gratuit",
    price: "47.95",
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
}

// Crypto wallet addresses (replace with your actual addresses)
const walletAddresses = {
  bitcoin: "bc1qfx3dps2n6q7p2k2yyved7jxr7pfa7z87l96nkh",
  usdt_trc20: "TAKf11Rwdc44VJ9SWbAeWzhzvDXEGbVoyp",
  usdt_erc20: "0x64222fc2a26bb96d0e475f0784e0bf5fb68a076c",
  ethereum: "0x462E196Cc964A085fe21F74Ebd0F6cc0c57bfE09",
}

export default function CheckoutPage() {
  const { plan } = useParams()
  const planData = plans[plan as keyof typeof plans]
  const [selectedCrypto, setSelectedCrypto] = useState<string>("")
  const [email, setEmail] = useState("")
  const [whatsapp, setWhatsapp] = useState("")

  if (!planData) {
    return <div>Plan non trouvé</div>
  }

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text)
    toast({
      title: "Copié!",
      description: "L'adresse a été copiée dans le presse-papiers",
    })
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!selectedCrypto) {
      toast({
        title: "Erreur",
        description: "Veuillez sélectionner une cryptomonnaie",
        variant: "destructive",
      })
      return
    }

    // Here you would normally send the order details to your backend
    toast({
      title: "Commande reçue!",
      description: "Nous vérifierons votre paiement et vous enverrons les identifiants par email.",
    })
  }

  const cryptoOptions = [
    { id: "bitcoin", name: "Bitcoin (BTC)", address: walletAddresses.bitcoin, icon: "₿" },
    { id: "usdt_trc20", name: "USDT (TRC20)", address: walletAddresses.usdt_trc20, icon: "₮" },
    { id: "usdt_erc20", name: "USDT (ERC20)", address: walletAddresses.usdt_erc20, icon: "₮" },
    { id: "ethereum", name: "Ethereum (ETH)", address: walletAddresses.ethereum, icon: "Ξ" },
  ]

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <div className="container mx-auto px-4 py-12">
        <div className="max-w-5xl mx-auto">
          <h1 className="text-3xl md:text-4xl font-bold mb-8 text-center">Finaliser votre commande</h1>

          <div className="grid md:grid-cols-2 gap-8">
            {/* Order Summary */}
            <Card className="p-6 h-fit">
              <h2 className="text-2xl font-bold mb-4">Résumé de la commande</h2>

              <div className="space-y-4 mb-6">
                <div className="flex justify-between items-center">
                  <span className="font-semibold">{planData.name}</span>
                  {planData.popular && <Badge className="bg-primary text-white">Populaire</Badge>}
                </div>
                <div className="text-sm text-muted-foreground">{planData.duration}</div>

                <div className="border-t pt-4">
                  <ul className="space-y-2">
                    {planData.features.map((feature, index) => (
                      <li key={index} className="flex items-start gap-2 text-sm">
                        <Check className="w-4 h-4 text-primary flex-shrink-0 mt-0.5" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="border-t pt-4">
                  <div className="flex justify-between items-center text-2xl font-bold">
                    <span>Total</span>
                    <span>€{planData.price}</span>
                  </div>
                  <p className="text-sm text-muted-foreground mt-1">TVA inclus</p>
                </div>
              </div>
            </Card>

            {/* Payment Form */}
            <div className="space-y-6">
              <Card className="p-6">
                <h2 className="text-2xl font-bold mb-4">Informations de contact</h2>
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium mb-2">Email *</label>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                      placeholder="votre@email.com"
                    />
                    <p className="text-xs text-muted-foreground mt-1">Vos identifiants IPTV seront envoyés ici</p>
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2">WhatsApp (optionnel)</label>
                    <input
                      type="tel"
                      value={whatsapp}
                      onChange={(e) => setWhatsapp(e.target.value)}
                      className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                      placeholder="+33 6 12 34 56 78"
                    />
                  </div>

                  <div className="border-t pt-6">
                    <h3 className="text-lg font-bold mb-4">Sélectionnez votre cryptomonnaie</h3>
                    <div className="space-y-3">
                      {cryptoOptions.map((crypto) => (
                        <div
                          key={crypto.id}
                          onClick={() => setSelectedCrypto(crypto.id)}
                          className={`border-2 rounded-lg p-4 cursor-pointer transition-all ${
                            selectedCrypto === crypto.id
                              ? "border-primary bg-primary/5"
                              : "border-border hover:border-primary/50"
                          }`}
                        >
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-3">
                              <span className="text-2xl">{crypto.icon}</span>
                              <span className="font-semibold">{crypto.name}</span>
                            </div>
                            <div
                              className={`w-5 h-5 rounded-full border-2 ${
                                selectedCrypto === crypto.id ? "border-primary bg-primary" : "border-border"
                              }`}
                            >
                              {selectedCrypto === crypto.id && <Check className="w-full h-full text-white" />}
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {selectedCrypto && (
                    <Card className="p-4 bg-secondary/30 border-primary/20">
                      <h4 className="font-semibold mb-2 flex items-center gap-2">
                        <QrCode className="w-5 h-5" />
                        Adresse de paiement
                      </h4>
                      <div className="bg-white p-3 rounded border break-all text-sm mb-3">
                        {cryptoOptions.find((c) => c.id === selectedCrypto)?.address}
                      </div>
                      <Button
                        type="button"
                        variant="outline"
                        className="w-full bg-transparent"
                        onClick={() =>
                          copyToClipboard(cryptoOptions.find((c) => c.id === selectedCrypto)?.address || "")
                        }
                      >
                        <Copy className="w-4 h-4 mr-2" />
                        Copier l&apos;adresse
                      </Button>

                      <div className="mt-4 text-sm text-muted-foreground space-y-2">
                        <p className="font-semibold text-foreground">Instructions:</p>
                        <ol className="list-decimal list-inside space-y-1">
                          <li>
                            Envoyez exactement €{planData.price} en{" "}
                            {cryptoOptions.find((c) => c.id === selectedCrypto)?.name}
                          </li>
                          <li>Cliquez sur &quot;Confirmer le paiement&quot; ci-dessous</li>
                          <li>Nous vérifierons votre transaction (5-30 min)</li>
                          <li>Vous recevrez vos identifiants par email</li>
                        </ol>
                      </div>
                    </Card>
                  )}

                  <Button type="submit" className="w-full" size="lg">
                    Confirmer le paiement
                  </Button>

                  <p className="text-xs text-center text-muted-foreground">
                    En confirmant, vous acceptez nos conditions générales de vente
                  </p>
                </form>
              </Card>

              <Card className="p-4 bg-green-50 border-green-200">
                <div className="flex gap-3">
                  <Check className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                  <div className="text-sm">
                    <p className="font-semibold text-green-900 mb-1">Paiement sécurisé</p>
                    <p className="text-green-700">
                      Vos transactions crypto sont sécurisées et anonymes. Livraison instantanée après confirmation.
                    </p>
                  </div>
                </div>
              </Card>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  )
}
