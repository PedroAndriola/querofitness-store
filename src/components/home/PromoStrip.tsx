import { Zap } from "lucide-react"

const ITEMS = [
  "Whey Protein Isolado",
  "Creatina Monohidratada",
  "Pré-Treino Explosivo",
  "BCAA 2:1:1",
  "Glutamina Premium",
  "Multivitamínico Sport",
  "Termogênico Extreme",
  "Caseína Noturna",
]

export function PromoStrip() {
  return (
    <div className="bg-qf-lime py-3 overflow-hidden">
      <div className="flex animate-marquee whitespace-nowrap">
        {[...ITEMS, ...ITEMS].map((item, i) => (
          <span
            key={i}
            className="inline-flex items-center gap-3 mx-6 text-qf-black text-sm font-bold uppercase tracking-wide"
          >
            <Zap size={14} className="fill-qf-black" />
            {item}
          </span>
        ))}
      </div>
    </div>
  )
}
