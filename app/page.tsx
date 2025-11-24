"use client"

import { Header } from "@/components/header"
import { Hero } from "@/components/hero"
import { Features } from "@/components/features"
import { Pricing } from "@/components/pricing"
import { FreeTrial } from "@/components/free-trial"
import { Benefits } from "@/components/benefits"
import { Reseller } from "@/components/reseller"
import { Testimonials } from "@/components/testimonials"
import { Devices } from "@/components/devices"
import { FAQ } from "@/components/faq"
import { Footer } from "@/components/footer"

export default function HomePage() {
  return (
    <main className="min-h-screen">
      <Header />
      <Hero />
      <Features />
      <Pricing />
      <FreeTrial />
      <Benefits />
      <Reseller />
      <Testimonials />
      <Devices />
      <FAQ />
      <Footer />
    </main>
  )
}
