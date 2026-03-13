import { ProductCard } from "./ProductCard"
import { PackageX } from "lucide-react"
import type { Product } from "@/types"
import { cn } from "@/lib/utils"

interface ProductGridProps {
  products: Product[]
  loading?: boolean
  className?: string
}

function SkeletonCard() {
  return (
    <div className="card-dark animate-pulse">
      <div className="aspect-square bg-white/5" />
      <div className="p-4 space-y-3">
        <div className="h-3 bg-white/5 rounded w-1/3" />
        <div className="h-4 bg-white/5 rounded w-3/4" />
        <div className="h-3 bg-white/5 rounded w-1/2" />
        <div className="h-5 bg-white/5 rounded w-2/5" />
      </div>
    </div>
  )
}

export function ProductGrid({ products, loading, className }: ProductGridProps) {
  if (loading) {
    return (
      <div
        className={cn(
          "grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 lg:gap-6",
          className
        )}
      >
        {Array.from({ length: 8 }).map((_, i) => (
          <SkeletonCard key={i} />
        ))}
      </div>
    )
  }

  if (products.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-24 gap-4 text-center">
        <div className="w-16 h-16 bg-white/5 rounded-2xl flex items-center justify-center">
          <PackageX size={28} className="text-qf-gray-400" />
        </div>
        <div>
          <p className="font-semibold text-qf-white mb-1">Nenhum produto encontrado</p>
          <p className="text-qf-gray-400 text-sm">
            Tente outros filtros ou termos de busca.
          </p>
        </div>
      </div>
    )
  }

  return (
    <div
      className={cn(
        "grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 lg:gap-6",
        className
      )}
    >
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  )
}
