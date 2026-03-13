"use client"

import Image from "next/image"
import Link from "next/link"
import { Minus, Plus, Trash2 } from "lucide-react"
import { useCartStore } from "@/store/cartStore"
import { formatCurrency } from "@/lib/utils"
import type { CartItem } from "@/types"

interface CartItemRowProps {
  item: CartItem
}

export function CartItemRow({ item }: CartItemRowProps) {
  const { updateQuantity, removeItem } = useCartStore()
  const { product, variantId, quantity, selectedFlavor, selectedSize } = item

  return (
    <li className="flex gap-4 p-4">
      {/* Image */}
      <Link href={`/produto/${product.slug}`} className="flex-shrink-0">
        <div className="relative w-16 h-16 bg-qf-gray-800 rounded-xl overflow-hidden">
          <Image
            src={product.images[0]}
            alt={product.name}
            fill
            sizes="64px"
            className="object-cover"
          />
        </div>
      </Link>

      {/* Info */}
      <div className="flex-1 min-w-0 space-y-1">
        <Link href={`/produto/${product.slug}`}>
          <p className="text-sm font-semibold text-qf-white line-clamp-1 hover:text-qf-lime transition-colors">
            {product.name}
          </p>
        </Link>
        {(selectedFlavor || selectedSize) && (
          <p className="text-xs text-qf-gray-400">
            {[selectedFlavor, selectedSize].filter(Boolean).join(" · ")}
          </p>
        )}
        <p className="text-sm font-bold text-qf-lime">{formatCurrency(product.price)}</p>

        {/* Qty controls */}
        <div className="flex items-center gap-3 pt-1">
          <div className="flex items-center gap-1 bg-white/5 rounded-lg p-0.5">
            <button
              onClick={() => updateQuantity(product.id, variantId, quantity - 1)}
              className="w-7 h-7 flex items-center justify-center rounded-md hover:bg-white/10 transition-colors disabled:opacity-40"
              disabled={quantity <= 1}
              aria-label="Diminuir"
            >
              <Minus size={12} />
            </button>
            <span className="w-7 text-center text-sm font-semibold">{quantity}</span>
            <button
              onClick={() => updateQuantity(product.id, variantId, quantity + 1)}
              className="w-7 h-7 flex items-center justify-center rounded-md hover:bg-white/10 transition-colors"
              aria-label="Aumentar"
            >
              <Plus size={12} />
            </button>
          </div>

          <button
            onClick={() => removeItem(product.id, variantId)}
            className="p-1.5 text-qf-gray-400 hover:text-red-400 transition-colors"
            aria-label="Remover item"
          >
            <Trash2 size={14} />
          </button>
        </div>
      </div>
    </li>
  )
}
