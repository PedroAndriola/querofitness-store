import Link from "next/link"
import { ArrowRight, CheckCircle2 } from "lucide-react"

const PILLARS = [
  "Ingredientes testados em laboratório certificado",
  "Zero aditivos desnecessários ou enchimentos baratos",
  "Transparência total na rotulagem nutricional",
  "Parceria com atletas reais, não só celebridades",
]

export function BrandStorySection() {
  return (
    <section className="py-24 bg-qf-black overflow-hidden">
      <div className="container-qf">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left: Visual */}
          <div className="relative order-2 lg:order-1">
            <div className="relative aspect-[4/3] rounded-3xl overflow-hidden bg-qf-gray-800">
              <div className="absolute inset-0 bg-gradient-to-br from-qf-lime/10 to-transparent" />
              {/* Decorative elements */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center space-y-4 p-8">
                  <div className="text-8xl font-black gradient-text opacity-20">QF</div>
                  <p className="text-qf-gray-400 text-sm">Fundada em 2019 em São Paulo</p>
                </div>
              </div>
              {/* Stats overlay */}
              <div className="absolute bottom-6 left-6 right-6 grid grid-cols-3 gap-3">
                {[
                  { v: "5+", l: "anos" },
                  { v: "50K", l: "clientes" },
                  { v: "200+", l: "produtos" },
                ].map((s) => (
                  <div key={s.l} className="bg-black/60 backdrop-blur-sm rounded-2xl p-3 text-center border border-white/10">
                    <p className="text-xl font-black gradient-text">{s.v}</p>
                    <p className="text-qf-gray-400 text-xs">{s.l}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right: Copy */}
          <div className="order-1 lg:order-2 space-y-8">
            <div>
              <p className="section-eyebrow mb-4">Nossa história</p>
              <h2 className="section-title mb-6">
                Criada por quem
                <br />
                <span className="gradient-text">treina de verdade</span>
              </h2>
              <p className="text-qf-gray-400 leading-relaxed">
                A QUEROFIITTNESS nasceu da frustração de atletas que não encontravam
                suplementos honestos no mercado. Fundada em 2019, construímos nossa reputação
                com uma premissa simples: produto que funciona, preço que faz sentido.
              </p>
              <p className="text-qf-gray-400 leading-relaxed mt-4">
                Hoje somos a marca de confiança de mais de 50 mil atletas que sabem a diferença
                entre marketing vazio e resultado real na balança.
              </p>
            </div>

            <ul className="space-y-3">
              {PILLARS.map((pillar) => (
                <li key={pillar} className="flex items-start gap-3">
                  <CheckCircle2 size={18} className="text-qf-lime flex-shrink-0 mt-0.5" />
                  <span className="text-qf-white text-sm">{pillar}</span>
                </li>
              ))}
            </ul>

            <Link href="/sobre" className="btn-primary self-start">
              Conhecer a história completa
              <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
