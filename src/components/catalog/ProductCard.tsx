"use client"

import Image from "next/image"
import Link from "next/link"
import { Heart, ShoppingCart, Star, Zap } from "lucide-react"
import { motion } from "framer-motion"
import { useCartStore } from "@/store/cartStore"
import { useWishlistStore } from "@/store/wishlistStore"
import { formatCurrency, getDiscountPercent, cn } from "@/lib/utils"
import type { Product } from "@/types"

interface ProductCardProps {
  product: Product
  className?: string
}

export function ProductCard({ product, className }: ProductCardProps) {
  const addItem = useCartStore((s) => s.addItem)
  const openCart = useCartStore((s) => s.openCart)
  const toggle = useWishlistStore((s) => s.toggle)
  const isWished = useWishlistStore((s) => s.has(product.id))

  const discount = product.oldPrice ? getDiscountPercent(product.price, product.oldPrice) : 0
  const defaultVariant = product.variants[0]

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault()
    if (defaultVariant) {
      addItem(product, defaultVariant.id, defaultVariant.flavor, defaultVariant.size)
      openCart()
    }
  }

  const handleWishlist = (e: React.MouseEvent) => {
    e.preventDefault()
    toggle(product.id)
  }

  return (
    <motion.div
      whileHover={{ y: -4 }}
      transition={{ duration: 0.2 }}
      className={cn("group relative", className)}
    >
      <Link href={`/produto/${product.slug}`} className="block">
        <article className="card-dark hover:lime-glow-sm">
          {/* Image */}
          <div className="relative aspect-square bg-qf-gray-800 overflow-hidden">
            <Image
              src={product.images[0]}
              alt={product.name}
              fill
              sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
              className="object-cover transition-transform duration-500 group-hover:scale-105"
            />

            {/* Badges */}
            <div className="absolute top-3 left-3 flex flex-col gap-1.5">
              {product.isBestSeller && (
                <span className="tag-pill bg-qf-lime text-qf-black">
                  <Zap size={10} className="fill-qf-black" />
                  Mais vendido
                </span>
              )}
              {product.isNew && (
                <span className="tag-pill bg-blue-500/20 text-blue-400 border border-blue-400/20">
                  Novo
                </span>
              )}
              {discount > 0 && (
                <span className="tag-pill bg-red-500 text-white">-{discount}%</span>
              )}
              {product.freeShipping && (
                <span className="tag-pill bg-emerald-500/20 text-emerald-400">Frete grátis</span>
              )}
            </div>

            {/* Wishlist button */}
            <button
              onClick={handleWishlist}
              className="absolute top-3 right-3 w-8 h-8 bg-black/50 backdrop-blur-sm rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all hover:bg-black/70"
              aria-label={isWished ? "Remover dos favoritos" : "Adicionar aos favoritos"}
            >
              <Heart
                size={14}
                className={cn(
                  "transition-colors",
                  isWished ? "fill-red-400 text-red-400" : "text-white"
                )}
              />
            </button>

            {/* Quick add overlay */}
            <div className="absolute inset-x-0 bottom-0 p-3 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
              <button
                onClick={handleAddToCart}
                className="btn-primary w-full text-xs py-2.5"
              >
                <ShoppingCart size={14} />
                Adicionar ao carrinho
              </button>
            </div>
          </div>

          {/* Info */}
          <div className="p-4 space-y-2">
            <p className="text-qf-gray-400 text-xs font-medium uppercase tracking-wide">
              {product.brand}
            </p>
            <h3 className="font-semibold text-sm text-qf-white line-clamp-2 leading-snug group-hover:text-qf-lime transition-colors">
              {product.name}
            </h3>

            {/* Rating */}
            <div className="flex items-center gap-1.5">
              <div className="flex items-center gap-0.5">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    size={11}
                    className={cn(
                      i < Math.round(product.rating)
                        ? "fill-amber-400 text-amber-400"
                        : "fill-white/10 text-white/10"
                    )}
                  />
                ))}
              </div>
              <span className="text-qf-gray-400 text-xs">({product.reviewCount})</span>
            </div>

            {/* Price */}
            <div className="flex items-baseline gap-2">
              <span className="font-bold text-base text-qf-white">
                {formatCurrency(product.price)}
              </span>
              {product.oldPrice && (
                <span className="text-qf-gray-400 text-xs line-through">
                  {formatCurrency(product.oldPrice)}
                </span>
              )}
            </div>

            {product.installments && (
              <p className="text-qf-gray-400 text-xs">
                {product.installments.count}x de{" "}
                <span className="text-qf-white">{formatCurrency(product.installments.value)}</span>{" "}
                sem juros
              </p>
            )}
          </div>
        </article>
      </Link>
    </motion.div>
  )
}
