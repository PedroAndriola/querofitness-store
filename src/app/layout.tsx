import type { Metadata } from "next"
import "./globals.css"
import { Header } from "@/components/layout/Header"
import { Footer } from "@/components/layout/Footer"
import { PromoBar } from "@/components/layout/PromoBar"
import { CartDrawer } from "@/components/cart/CartDrawer"

export const metadata: Metadata = {
  title: {
    default: "QUEROFIITTNESS | Suplementos Premium",
    template: "%s | QUEROFIITTNESS",
  },
  description:
    "Loja premium de suplementos, performance e bem-estar com visual forte, navegacao moderna e experiencia pronta para integracao real.",
  keywords: [
    "suplementos",
    "whey protein",
    "creatina",
    "pre-treino",
    "fitness",
    "performance",
  ],
  openGraph: {
    type: "website",
    locale: "pt_BR",
    siteName: "QUEROFIITTNESS",
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR">
      <body className="bg-qf-black text-qf-white">
        <PromoBar />
        <Header />
        <main>{children}</main>
        <Footer />
        <CartDrawer />
      </body>
    </html>
  )
}
