import type React from "react"
import "./globals.css"
import { Inter } from "next/font/google"
import type { Metadata } from "next"

const inter = Inter({ subsets: ["latin"] })

export const metadata: Metadata = {
  metadataBase: new URL("https://www.conttabily.com.br"),
  title: {
    default: "Conttabily | Especialistas em Impostos para Pequenas Empresas",
    template: "%s | Conttabily",
  },
  description:
    "Oferecemos consultoria contábil e tributária especializada para pequenas empresas. Simplifique sua gestão fiscal e maximize seus resultados com nossa equipe de especialistas.",
  keywords: [
    "contabilidade",
    "impostos",
    "consultoria tributária",
    "pequenas empresas",
    "contabilidade empresarial",
    "contador",
    "São Paulo",
    "Brasil",
  ],
  authors: [{ name: "Conttabily" }],
  creator: "Conttabily",
  publisher: "Conttabily",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  robots: {
    index: true,
    follow: true,
  },
  alternates: {
    canonical: "/",
  },
  icons: {
    icon: "/favicon.ico",
    apple: "/apple-icon.png",
  },
  viewport: "width=device-width, initial-scale=1",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#1f2937" },
  ],
  category: "business",
    generator: 'v0.app'
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="pt-BR">
      <body className={inter.className}>
        {children}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "ProfessionalService",
              name: "Conttabily",
              description: "Consultoria contábil e tributária para pequenas empresas",
              url: "https://www.conttabily.com.br",
              telephone: "+5511999999999",
              address: {
                "@type": "PostalAddress",
                streetAddress: "Av. Paulista, 1000",
                addressLocality: "São Paulo",
                addressRegion: "SP",
                postalCode: "01310-100",
                addressCountry: "BR",
              },
              geo: {
                "@type": "GeoCoordinates",
                latitude: -23.5505,
                longitude: -46.6333,
              },
              openingHours: "Mo,Tu,We,Th,Fr 09:00-18:00",
              sameAs: [
                "https://www.facebook.com/conttabily",
                "https://www.instagram.com/conttabily",
                "https://www.linkedin.com/company/conttabily",
              ],
            }),
          }}
        />
      </body>
    </html>
  )
}
