"use client"

import { useState } from "react"
import { ShoppingCart, Heart, Truck, ShieldCheck, Star, Minus, Plus, ChevronDown } from "lucide-react"
import { useCartStore } from "@/store/cartStore"
import { useWishlistStore } from "@/store/wishlistStore"
import { formatCurrency, getDiscountPercent, cn } from "@/lib/utils"
import { Badge } from "@/components/ui/Badge"
import type { Product } from "@/types"

interface ProductInfoProps {
  product: Product
}

type TabId = "description" | "nutrition" | "howToUse" | "reviews"

export function ProductInfo({ product }: ProductInfoProps) {
  const [selectedVariantId, setSelectedVariantId] = useState(product.variants[0]?.id ?? "")
  const [quantity, setQuantity] = useState(1)
  const [activeTab, setActiveTab] = useState<TabId>("description")

  const addItem = useCartStore((s) => s.addItem)
  const openCart = useCartStore((s) => s.openCart)
  const toggle = useWishlistStore((s) => s.toggle)
  const isWished = useWishlistStore((s) => s.has(product.id))

  const selectedVariant = product.variants.find((v) => v.id === selectedVariantId)
  const discount = product.oldPrice ? getDiscountPercent(product.price, product.oldPrice) : 0

  const flavors = [...new Set(product.variants.map((v) => v.flavor))]
  const sizes = [...new Set(product.variants.map((v) => v.size))]

  const handleAddToCart = () => {
    if (!selectedVariant) return
    addItem(product, selectedVariant.id, selectedVariant.flavor, selectedVariant.size)
    openCart()
  }

  const TABS = [
    { id: "description" as TabId, label: "Descrição" },
    { id: "nutrition" as TabId, label: "Tabela Nutricional" },
    { id: "howToUse" as TabId, label: "Como usar" },
    { id: "reviews" as TabId, label: `Avaliações (${product.reviewCount})` },
  ]

  return (
    <div className="space-y-6">
      {/* Badges */}
      <div className="flex flex-wrap gap-2">
        {product.isBestSeller && <Badge variant="lime">Mais Vendido</Badge>}
        {product.isNew && <Badge variant="dark">Novo</Badge>}
        {product.isOnSale && <Badge variant="red">Promoção</Badge>}
        {product.freeShipping && <Badge variant="dark">Frete Grátis</Badge>}
      </div>

      {/* Brand & Name */}
      <div>
        <p className="text-qf-gray-400 text-sm font-medium uppercase tracking-wide mb-1">
          {product.brand}
        </p>
        <h1 className="text-3xl lg:text-4xl font-black text-qf-white leading-tight">
          {product.name}
        </h1>
      </div>

      {/* Rating */}
      <div className="flex items-center gap-3">
        <div className="flex items-center gap-0.5">
          {Array.from({ length: 5 }).map((_, i) => (
            <Star
              key={i}
              size={16}
              className={cn(
                i < Math.round(product.rating)
                  ? "fill-amber-400 text-amber-400"
                  : "fill-white/10 text-white/10"
              )}
            />
          ))}
        </div>
        <span className="text-qf-white font-semibold">{product.rating.toFixed(1)}</span>
        <span className="text-qf-gray-400 text-sm">({product.reviewCount} avaliações)</span>
      </div>

      {/* Price */}
      <div className="flex items-baseline gap-3">
        <span className="text-4xl font-black text-qf-white">{formatCurrency(product.price)}</span>
        {product.oldPrice && (
          <span className="text-qf-gray-400 text-xl line-through">
            {formatCurrency(product.oldPrice)}
          </span>
        )}
        {discount > 0 && (
          <span className="tag-pill bg-red-500 text-white">-{discount}%</span>
        )}
      </div>
      {product.installments && (
        <p className="text-qf-gray-400 text-sm -mt-3">
          ou {product.installments.count}x de{" "}
          <span className="text-qf-white font-semibold">
            {formatCurrency(product.installments.value)}
          </span>{" "}
          sem juros
        </p>
      )}

      {/* Variants */}
      {flavors.length > 1 && (
        <div>
          <p className="text-sm font-semibold text-qf-white mb-2">
            Sabor:{" "}
            <span className="text-qf-gray-400 font-normal">{selectedVariant?.flavor}</span>
          </p>
          <div className="flex flex-wrap gap-2">
            {flavors.map((flavor) => {
              const variant = product.variants.find((v) => v.flavor === flavor)
              const selected = selectedVariantId === variant?.id
              return (
                <button
                  key={flavor}
                  onClick={() => variant && setSelectedVariantId(variant.id)}
                  className={cn(
                    "px-4 py-2 rounded-xl text-sm font-medium border transition-all",
                    selected
                      ? "border-qf-lime text-qf-lime bg-qf-lime/10"
                      : "border-white/10 text-qf-gray-400 hover:border-white/30 hover:text-qf-white"
                  )}
                >
                  {flavor}
                </button>
              )
            })}
          </div>
        </div>
      )}

      {sizes.length > 1 && (
        <div>
          <p className="text-sm font-semibold text-qf-white mb-2">
            Tamanho:{" "}
            <span className="text-qf-gray-400 font-normal">{selectedVariant?.size}</span>
          </p>
          <div className="flex flex-wrap gap-2">
            {sizes.map((size) => {
              const variant = product.variants.find((v) => v.size === size)
              const selected = selectedVariantId === variant?.id
              return (
                <button
                  key={size}
                  onClick={() => variant && setSelectedVariantId(variant.id)}
                  className={cn(
                    "px-4 py-2 rounded-xl text-sm font-medium border transition-all",
                    selected
                      ? "border-qf-lime text-qf-lime bg-qf-lime/10"
                      : "border-white/10 text-qf-gray-400 hover:border-white/30 hover:text-qf-white"
                  )}
                >
                  {size}
                </button>
              )
            })}
          </div>
        </div>
      )}

      {/* Qty + Add to cart */}
      <div className="flex gap-3">
        <div className="flex items-center gap-1 bg-white/5 rounded-xl p-1 border border-white/10">
          <button
            onClick={() => setQuantity((q) => Math.max(1, q - 1))}
            className="w-10 h-10 flex items-center justify-center rounded-lg hover:bg-white/10 transition-colors disabled:opacity-40"
            disabled={quantity <= 1}
          >
            <Minus size={16} />
          </button>
          <span className="w-10 text-center font-bold text-lg">{quantity}</span>
          <button
            onClick={() => setQuantity((q) => q + 1)}
            className="w-10 h-10 flex items-center justify-center rounded-lg hover:bg-white/10 transition-colors"
          >
            <Plus size={16} />
          </button>
        </div>

        <button onClick={handleAddToCart} className="btn-primary flex-1">
          <ShoppingCart size={18} />
          Adicionar ao carrinho
        </button>

        <button
          onClick={() => toggle(product.id)}
          className={cn(
            "w-12 h-12 rounded-xl border transition-all flex items-center justify-center",
            isWished
              ? "border-red-400/40 bg-red-400/10 text-red-400"
              : "border-white/10 text-qf-gray-400 hover:border-red-400/40 hover:text-red-400"
          )}
          aria-label="Favoritar"
        >
          <Heart size={18} className={cn(isWished && "fill-red-400")} />
        </button>
      </div>

      {/* Trust */}
      <div className="flex flex-col gap-2 pt-2">
        <div className="flex items-center gap-2 text-qf-gray-400 text-xs">
          <Truck size={14} className="text-qf-lime" />
          {product.freeShipping ? "Frete grátis para todo o Brasil" : "Frete grátis acima de R$199"}
        </div>
        <div className="flex items-center gap-2 text-qf-gray-400 text-xs">
          <ShieldCheck size={14} className="text-qf-lime" />
          Produto original com garantia de autenticidade
        </div>
      </div>

      {/* Tabs */}
      <div className="border-t border-white/10 pt-6">
        <div className="flex gap-1 overflow-x-auto pb-2 hide-scrollbar border-b border-white/10 mb-6">
          {TABS.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={cn(
                "flex-shrink-0 px-4 py-2 text-sm font-medium transition-all border-b-2 -mb-px",
                activeTab === tab.id
                  ? "text-qf-lime border-qf-lime"
                  : "text-qf-gray-400 border-transparent hover:text-qf-white"
              )}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {activeTab === "description" && (
          <div className="space-y-4">
            <p className="text-qf-gray-400 leading-relaxed">{product.description}</p>
            {product.benefits && (
              <ul className="space-y-2">
                {product.benefits.map((b) => (
                  <li key={b} className="flex items-start gap-2 text-sm text-qf-gray-400">
                    <span className="text-qf-lime mt-0.5">✓</span>
                    {b}
                  </li>
                ))}
              </ul>
            )}
          </div>
        )}

        {activeTab === "nutrition" && product.nutritionFacts && (
          <div className="space-y-1">
            {Object.entries(product.nutritionFacts).map(([key, val]) => (
              <div
                key={key}
                className="flex justify-between py-2 border-b border-white/5 text-sm"
              >
                <span className="text-qf-gray-400">{key}</span>
                <span className="text-qf-white font-medium">{val}</span>
              </div>
            ))}
          </div>
        )}

        {activeTab === "howToUse" && product.howToUse && (
          <p className="text-qf-gray-400 leading-relaxed">{product.howToUse}</p>
        )}

        {activeTab === "reviews" && (
          <div className="space-y-4">
            {product.reviews.map((review) => (
              <div key={review.id} className="card-dark p-4 space-y-2">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 bg-qf-lime/20 rounded-full flex items-center justify-center text-qf-lime text-xs font-bold">
                      {review.author[0]}
                    </div>
                    <span className="font-semibold text-sm text-qf-white">{review.author}</span>
                    {review.verified && (
                      <span className="text-xs text-emerald-400 flex items-center gap-0.5">
                        <ShieldCheck size={10} /> Verificado
                      </span>
                    )}
                  </div>
                  <span className="text-qf-gray-400 text-xs">{review.date}</span>
                </div>
                <div className="flex gap-0.5">
                  {Array.from({ length: review.rating }).map((_, i) => (
                    <Star key={i} size={12} className="fill-amber-400 text-amber-400" />
                  ))}
                </div>
                <p className="text-qf-gray-400 text-sm">{review.comment}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
