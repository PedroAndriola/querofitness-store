import Link from "next/link"
import { ArrowRight, Flame, Dumbbell, Zap, Heart, Trophy } from "lucide-react"

const OBJECTIVES = [
  {
    icon: Dumbbell,
    title: "Ganho de Massa",
    description: "Whey, hipercalóricos e aminoácidos para máxima hipertrofia.",
    href: "/loja?objetivo=ganho-de-massa",
    color: "from-blue-500/20 to-blue-500/5",
  },
  {
    icon: Flame,
    title: "Emagrecimento",
    description: "Termogênicos e queimadores de gordura com eficácia comprovada.",
    href: "/loja?objetivo=emagrecimento",
    color: "from-orange-500/20 to-orange-500/5",
  },
  {
    icon: Zap,
    title: "Energia e Foco",
    description: "Pré-treinos e cafeína para performance máxima.",
    href: "/loja?objetivo=energia-e-foco",
    color: "from-qf-lime/20 to-qf-lime/5",
  },
  {
    icon: Heart,
    title: "Saúde e Imunidade",
    description: "Vitaminas e minerais para manter o corpo funcionando no auge.",
    href: "/loja?objetivo=saude-e-imunidade",
    color: "from-emerald-500/20 to-emerald-500/5",
  },
  {
    icon: Trophy,
    title: "Performance",
    description: "Creatina e outros ergogênicos para atletas sérios.",
    href: "/loja?objetivo=performance",
    color: "from-purple-500/20 to-purple-500/5",
  },
]

export function ObjectiveSection() {
  return (
    <section className="py-24 bg-qf-black">
      <div className="container-qf">
        <div className="text-center mb-14">
          <p className="section-eyebrow mb-3">Por objetivo</p>
          <h2 className="section-title">
            Qual é o seu
            <br />
            <span className="gradient-text">objetivo?</span>
          </h2>
          <p className="section-subtitle mt-4 max-w-lg mx-auto">
            Encontre os suplementos ideais para a sua meta, seja ganhar massa,
            emagrecer ou melhorar a performance.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {OBJECTIVES.map((obj) => (
            <Link
              key={obj.title}
              href={obj.href}
              className={`group relative rounded-2xl p-6 bg-gradient-to-br ${obj.color} border border-white/5 hover:border-white/15 transition-all hover:-translate-y-1`}
            >
              <obj.icon size={28} className="text-qf-white mb-4 group-hover:text-qf-lime transition-colors" />
              <h3 className="font-bold text-qf-white mb-2 text-sm">{obj.title}</h3>
              <p className="text-qf-gray-400 text-xs leading-relaxed">{obj.description}</p>
              <ArrowRight
                size={14}
                className="mt-4 text-qf-gray-600 group-hover:text-qf-lime group-hover:translate-x-1 transition-all"
              />
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
