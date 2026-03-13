"use client"

import Link from "next/link"
import Image from "next/image"
import { Minus, Plus, Trash2, ArrowLeft, ShoppingBag, Tag, ArrowRight } from "lucide-react"
import { useState } from "react"
import { useCartStore } from "@/store/cartStore"
import { formatCurrency } from "@/lib/utils"

export default function CartPage() {
  const {
    items,
    updateQuantity,
    removeItem,
    clearCart,
    getSubtotal,
    getTotal,
    coupon,
    couponDiscount,
    applyCoupon,
  } = useCartStore()
  const [couponInput, setCouponInput] = useState("")
  const [couponError, setCouponError] = useState("")

  const subtotal = getSubtotal()
  const total = getTotal()
  const freeShipping = subtotal >= 199

  const handleCoupon = () => {
    const ok = applyCoupon(couponInput)
    if (!ok) setCouponError("Cupom inválido.")
    else { setCouponError(""); setCouponInput("") }
  }

  if (items.length === 0) {
    return (
      <div className="pt-32 pb-24 min-h-screen bg-qf-black flex items-center justify-center">
        <div className="text-center space-y-6">
          <div className="w-20 h-20 bg-white/5 rounded-3xl flex items-center justify-center mx-auto">
            <ShoppingBag size={36} className="text-qf-gray-400" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-qf-white mb-2">Seu carrinho está vazio</h1>
            <p className="text-qf-gray-400">Explore nossa loja e adicione seus produtos favoritos.</p>
          </div>
          <Link href="/loja" className="btn-primary">
            Explorar loja
            <ArrowRight size={16} />
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="pt-24 pb-24 min-h-screen bg-qf-black">
      <div className="container-qf">
        <div className="mb-8">
          <Link href="/loja" className="btn-ghost">
            <ArrowLeft size={16} />
            Continuar comprando
          </Link>
          <h1 className="text-3xl font-black text-qf-white mt-4">
            Carrinho ({items.length} {items.length === 1 ? "item" : "itens"})
          </h1>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Items */}
          <div className="lg:col-span-2 space-y-3">
            {items.map((item) => (
              <div
                key={`${item.product.id}-${item.variantId}`}
                className="card-dark p-5 flex gap-4"
              >
                <Link href={`/produto/${item.product.slug}`} className="flex-shrink-0">
                  <div className="relative w-20 h-20 rounded-xl overflow-hidden bg-qf-gray-800">
                    <Image
                      src={item.product.images[0]}
                      alt={item.product.name}
                      fill
                      sizes="80px"
                      className="object-cover"
                    />
                  </div>
                </Link>

                <div className="flex-1 min-w-0 space-y-2">
                  <div className="flex justify-between gap-2">
                    <div>
                      <p className="text-qf-gray-400 text-xs">{item.product.brand}</p>
                      <Link href={`/produto/${item.product.slug}`}>
                        <p className="font-semibold text-qf-white hover:text-qf-lime transition-colors line-clamp-1">
                          {item.product.name}
                        </p>
                      </Link>
                      {(item.selectedFlavor || item.selectedSize) && (
                        <p className="text-qf-gray-400 text-xs">
                          {[item.selectedFlavor, item.selectedSize].filter(Boolean).join(" · ")}
                        </p>
                      )}
                    </div>
                    <button
                      onClick={() => removeItem(item.product.id, item.variantId)}
                      className="text-qf-gray-400 hover:text-red-400 transition-colors flex-shrink-0"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-1 bg-white/5 rounded-lg p-0.5">
                      <button
                        onClick={() => updateQuantity(item.product.id, item.variantId, item.quantity - 1)}
                        className="w-8 h-8 flex items-center justify-center rounded-md hover:bg-white/10 transition-colors disabled:opacity-40"
                        disabled={item.quantity <= 1}
                      >
                        <Minus size={12} />
                      </button>
                      <span className="w-8 text-center text-sm font-semibold">{item.quantity}</span>
                      <button
                        onClick={() => updateQuantity(item.product.id, item.variantId, item.quantity + 1)}
                        className="w-8 h-8 flex items-center justify-center rounded-md hover:bg-white/10 transition-colors"
                      >
                        <Plus size={12} />
                      </button>
                    </div>
                    <p className="font-bold text-qf-white">
                      {formatCurrency(item.product.price * item.quantity)}
                    </p>
                  </div>
                </div>
              </div>
            ))}

            <button onClick={clearCart} className="btn-ghost text-red-400 hover:text-red-300 text-xs">
              <Trash2 size={14} />
              Limpar carrinho
            </button>
          </div>

          {/* Summary */}
          <div className="space-y-4">
            <div className="card-dark p-6 space-y-4">
              <h2 className="font-bold text-qf-white text-lg">Resumo do pedido</h2>

              {/* Coupon */}
              <div className="space-y-2">
                <div className="flex gap-2">
                  <div className="relative flex-1">
                    <Tag size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-qf-gray-400" />
                    <input
                      type="text"
                      value={couponInput}
                      onChange={(e) => setCouponInput(e.target.value.toUpperCase())}
                      placeholder="Cupom de desconto"
                      className="input-dark pl-8 h-10 text-xs"
                      onKeyDown={(e) => e.key === "Enter" && handleCoupon()}
                    />
                  </div>
                  <button onClick={handleCoupon} className="btn-secondary h-10 px-3 text-xs">
                    Aplicar
                  </button>
                </div>
                {couponError && <p className="text-red-400 text-xs">{couponError}</p>}
                {coupon && (
                  <p className="text-qf-lime text-xs font-semibold">
                    ✓ Cupom {coupon} — {(couponDiscount * 100).toFixed(0)}% OFF
                  </p>
                )}
              </div>

              {/* Totals */}
              <div className="space-y-2.5 border-t border-white/10 pt-4">
                <div className="flex justify-between text-sm text-qf-gray-400">
                  <span>Subtotal</span>
                  <span>{formatCurrency(subtotal)}</span>
                </div>
                {couponDiscount > 0 && (
                  <div className="flex justify-between text-sm text-qf-lime">
                    <span>Desconto</span>
                    <span>-{formatCurrency(subtotal * couponDiscount)}</span>
                  </div>
                )}
                <div className="flex justify-between text-sm text-qf-gray-400">
                  <span>Frete</span>
                  <span className={freeShipping ? "text-qf-lime font-semibold" : ""}>
                    {freeShipping ? "Grátis" : "A calcular"}
                  </span>
                </div>
                <div className="flex justify-between font-bold text-lg border-t border-white/10 pt-2.5">
                  <span>Total</span>
                  <span className="text-qf-lime">{formatCurrency(total)}</span>
                </div>
              </div>

              <Link href="/checkout" className="btn-primary w-full justify-between">
                <span>Finalizar compra</span>
                <ArrowRight size={18} />
              </Link>

              {!freeShipping && (
                <p className="text-qf-gray-400 text-xs text-center">
                  Falta {formatCurrency(199 - subtotal)} para frete grátis
                </p>
              )}
            </div>

            {/* Payment methods */}
            <div className="card-dark p-4">
              <p className="text-qf-gray-400 text-xs mb-3">Formas de pagamento aceitas:</p>
              <div className="flex flex-wrap gap-2">
                {["Pix", "Boleto", "Visa", "Master", "Amex", "Elo"].map((m) => (
                  <span key={m} className="px-2 py-1 border border-white/10 rounded text-xs text-qf-gray-400">
                    {m}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
