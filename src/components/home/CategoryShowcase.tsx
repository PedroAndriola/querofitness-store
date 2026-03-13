import Link from "next/link"
import Image from "next/image"
import { ArrowRight } from "lucide-react"
import { categories } from "@/lib/data/categories"

export function CategoryShowcase() {
  const [main, ...rest] = categories

  return (
    <section className="py-24 bg-qf-gray-800/30">
      <div className="container-qf">
        <div className="text-center mb-12">
          <p className="section-eyebrow mb-3">Categorias</p>
          <h2 className="section-title">
            Encontre o suplemento
            <br />
            <span className="gradient-text">certo para você</span>
          </h2>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-3 gap-4">
          {/* Main featured category */}
          <Link
            href={`/categoria/${main.slug}`}
            className="col-span-2 lg:col-span-1 lg:row-span-2 group relative rounded-3xl overflow-hidden aspect-[4/3] lg:aspect-auto min-h-[320px]"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-qf-lime/20 to-qf-black" />
            <div className="absolute inset-0 flex flex-col justify-end p-8">
              <p className="text-6xl mb-4">{main.image}</p>
              <p className="section-eyebrow mb-2">{main.productCount} produtos</p>
              <h3 className="text-3xl font-black text-qf-white mb-2">{main.name}</h3>
              <p className="text-qf-gray-400 text-sm line-clamp-2 mb-4">{main.description}</p>
              <span className="btn-primary self-start">
                Ver categoria
                <ArrowRight size={16} />
              </span>
            </div>
          </Link>

          {/* Other categories */}
          {rest.map((category) => (
            <Link
              key={category.slug}
              href={`/categoria/${category.slug}`}
              className="group relative rounded-2xl overflow-hidden bg-qf-gray-800 border border-white/5 hover:border-qf-lime/30 transition-all p-6 flex items-center gap-4"
            >
              <div
                className="w-14 h-14 rounded-2xl flex items-center justify-center text-3xl flex-shrink-0"
                style={{ backgroundColor: `${category.color}20` }}
              >
                {category.image}
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="font-bold text-qf-white group-hover:text-qf-lime transition-colors">
                  {category.name}
                </h3>
                <p className="text-qf-gray-400 text-xs mt-0.5">{category.productCount} produtos</p>
              </div>
              <ArrowRight
                size={16}
                className="text-qf-gray-600 group-hover:text-qf-lime group-hover:translate-x-1 transition-all flex-shrink-0"
              />
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
