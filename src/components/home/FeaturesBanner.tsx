import { Truck, ShieldCheck, RotateCcw, Headphones } from "lucide-react"

const FEATURES = [
  {
    icon: Truck,
    title: "Frete grátis",
    description: "Compras acima de R$199 com entrega expressa disponível.",
  },
  {
    icon: ShieldCheck,
    title: "Produto original",
    description: "Todos os produtos com selo de autenticidade garantido.",
  },
  {
    icon: RotateCcw,
    title: "Troca fácil",
    description: "30 dias para trocar ou devolver sem complicação.",
  },
  {
    icon: Headphones,
    title: "Suporte especializado",
    description: "Consulte nossos especialistas em nutrição esportiva.",
  },
]

export function FeaturesBanner() {
  return (
    <div className="bg-qf-gray-800 border-y border-white/5">
      <div className="container-qf py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {FEATURES.map((feature) => (
            <div key={feature.title} className="flex items-start gap-4">
              <div className="w-10 h-10 bg-qf-lime/10 rounded-xl flex items-center justify-center flex-shrink-0">
                <feature.icon size={20} className="text-qf-lime" />
              </div>
              <div>
                <h4 className="font-semibold text-qf-white text-sm mb-1">{feature.title}</h4>
                <p className="text-qf-gray-400 text-xs leading-relaxed">{feature.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
