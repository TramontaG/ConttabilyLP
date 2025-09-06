import Header from "@/components/header"
import Hero from "@/components/hero"
import Services from "@/components/services"
import About from "@/components/about"
import Testimonials from "@/components/testimonials"
import Contact from "@/components/contact"
import Footer from "@/components/footer"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Conttabily | Especialistas em Impostos para Pequenas Empresas",
  description:
    "Oferecemos consultoria contábil e tributária especializada para pequenas empresas. Simplifique sua gestão fiscal e maximize seus resultados com nossa equipe de especialistas.",
  keywords:
    "contabilidade, impostos, consultoria tributária, pequenas empresas, contabilidade empresarial, contador, São Paulo, Brasil",
  openGraph: {
    title: "Conttabily | Especialistas em Impostos para Pequenas Empresas",
    description:
      "Oferecemos consultoria contábil e tributária especializada para pequenas empresas. Simplifique sua gestão fiscal e maximize seus resultados com nossa equipe de especialistas.",
    url: "https://www.conttabily.com.br",
    siteName: "Conttabily",
    locale: "pt_BR",
    type: "website",
  },
}

export default function Home() {
  return (
    <main>
      <Header />
      <Hero />
      <Services />
      <About />
      <Testimonials />
      <Contact />
      <Footer />
    </main>
  )
}
