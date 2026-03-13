"use client"

import Link from "next/link"
import { Heart } from "lucide-react"
import { ProductGrid } from "@/components/catalog/ProductGrid"
import { products } from "@/lib/data/products"
import { useWishlistStore } from "@/store/wishlistStore"

export default function FavoritosPage() {
  const items = useWishlistStore((state) => state.items)
  const wishlistProducts = products.filter((product) => items.includes(product.id))

  return (
    <div className="min-h-screen bg-qf-black pt-24 text-qf-white">
      <div className="container-qf py-12">
        <div className="mb-8 flex items-end justify-between gap-4 border-b border-white/10 pb-6">
          <div>
            <p className="section-eyebrow mb-2">Favoritos</p>
            <h1 className="font-poppins text-4xl font-black">Sua selecao premium</h1>
          </div>
          <p className="text-sm text-qf-gray-400">{wishlistProducts.length} itens salvos</p>
        </div>

        {wishlistProducts.length ? (
          <ProductGrid products={wishlistProducts} />
        ) : (
          <div className="flex min-h-[50vh] flex-col items-center justify-center border border-dashed border-white/15 bg-white/[0.03] px-6 text-center">
            <div className="mb-5 flex h-16 w-16 items-center justify-center border border-qf-lime/30 bg-qf-lime/10 text-qf-lime">
              <Heart size={28} />
            </div>
            <h2 className="font-poppins text-3xl font-black">
              Sua lista de favoritos esta vazia
            </h2>
            <p className="mt-3 max-w-xl text-sm leading-7 text-qf-gray-400">
              Salve os produtos que chamarem sua atencao para comparar sabores,
              objetivos e ofertas com mais calma.
            </p>
            <Link href="/loja" className="btn-primary mt-8">
              Explorar produtos
            </Link>
          </div>
        )}
      </div>
    </div>
  )
}

