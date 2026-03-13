"use client"

import Link from "next/link"
import Image from "next/image"
import { ArrowRight, Zap, ShieldCheck, Truck } from "lucide-react"
import { motion } from "framer-motion"

const STATS = [
  { value: "50K+", label: "Clientes" },
  { value: "200+", label: "Produtos" },
  { value: "4.9★", label: "Avaliação" },
  { value: "100%", label: "Original" },
]

export function HeroSection() {
  return (
    <section className="relative min-h-[100dvh] flex items-center overflow-hidden bg-qf-black pt-24 pb-16">
      {/* Background elements */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 right-0 w-[600px] h-[600px] bg-qf-lime/5 rounded-full blur-[120px]" />
        <div className="absolute bottom-0 left-1/4 w-[400px] h-[400px] bg-qf-lime/3 rounded-full blur-[100px]" />
        {/* Grid pattern */}
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(194,245,66,1) 1px, transparent 1px), linear-gradient(90deg, rgba(194,245,66,1) 1px, transparent 1px)",
            backgroundSize: "60px 60px",
          }}
        />
      </div>

      <div className="container-qf relative z-10 w-full">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-8 items-center">
          {/* Left: Copy */}
          <motion.div
            initial={{ opacity: 0, y: 32 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="space-y-8"
          >
            {/* Eyebrow */}
            <div className="flex items-center gap-2">
              <div className="h-px w-8 bg-qf-lime" />
              <span className="section-eyebrow">Suplementos Premium</span>
            </div>

            {/* Headline */}
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-black leading-[0.95] tracking-tight">
              TREINO
              <br />
              <span className="gradient-text">SÉRIO.</span>
              <br />
              RESULTADO
              <br />
              REAL.
            </h1>

            <p className="text-qf-gray-400 text-lg leading-relaxed max-w-md">
              Os suplementos mais eficazes para quem não brinca de academia. Qualidade
              comprovada, entrega rápida, preço justo.
            </p>

            {/* CTAs */}
            <div className="flex flex-wrap gap-3">
              <Link href="/loja" className="btn-primary text-base px-8 py-4">
                Comprar agora
                <ArrowRight size={18} />
              </Link>
              <Link href="/sobre" className="btn-secondary text-base px-8 py-4">
                Conhecer a marca
              </Link>
            </div>

            {/* Trust badges */}
            <div className="flex flex-wrap gap-4">
              {[
                { icon: ShieldCheck, text: "Produto original garantido" },
                { icon: Truck, text: "Frete grátis acima de R$199" },
                { icon: Zap, text: "Entrega expressa disponível" },
              ].map(({ icon: Icon, text }) => (
                <div key={text} className="flex items-center gap-1.5 text-qf-gray-400 text-xs">
                  <Icon size={14} className="text-qf-lime" />
                  {text}
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right: Image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.15, ease: "easeOut" }}
            className="relative"
          >
            <div className="relative aspect-[4/5] max-w-lg mx-auto">
              {/* Glow */}
              <div className="absolute inset-0 bg-qf-lime/10 rounded-3xl blur-3xl scale-90" />
              {/* Image container */}
              <div className="relative h-full bg-gradient-to-br from-qf-gray-800 to-qf-black rounded-3xl overflow-hidden border border-white/10">
                <Image
                  src="https://images.unsplash.com/photo-1593095948071-474c5cc2989d?w=600&q=80"
                  alt="Whey Protein QUEROFIITTNESS"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover opacity-80"
                />
                {/* Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-qf-black/60 via-transparent to-transparent" />

                {/* Floating card */}
                <motion.div
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5 }}
                  className="absolute bottom-6 left-6 right-6 bg-black/60 backdrop-blur-md rounded-2xl p-4 border border-white/10"
                >
                  <p className="text-xs text-qf-gray-400 mb-0.5">Mais vendido</p>
                  <p className="font-bold text-qf-white">Whey Protein Isolado</p>
                  <div className="flex items-center justify-between mt-2">
                    <span className="text-qf-lime font-bold">R$ 189,90</span>
                    <span className="tag-pill bg-qf-lime text-qf-black text-[10px]">-25% OFF</span>
                  </div>
                </motion.div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Stats strip */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="mt-16 grid grid-cols-2 sm:grid-cols-4 gap-6 pt-12 border-t border-white/10"
        >
          {STATS.map((stat) => (
            <div key={stat.label} className="text-center">
              <p className="text-3xl font-black gradient-text">{stat.value}</p>
              <p className="text-qf-gray-400 text-sm mt-1">{stat.label}</p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
