import { ProductCard } from "@/components/catalog/ProductCard"
import type { Product } from "@/types"

interface RelatedProductsProps {
  products: Product[]
}

export function RelatedProducts({ products }: RelatedProductsProps) {
  if (!products.length) return null

  return (
    <section className="py-16 border-t border-white/10">
      <div className="mb-8">
        <p className="section-eyebrow mb-2">Você também pode gostar</p>
        <h2 className="text-2xl font-bold text-qf-white">Produtos relacionados</h2>
      </div>
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 lg:gap-6">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  )
}
