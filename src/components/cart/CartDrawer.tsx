"use client"

import { AnimatePresence, motion } from "framer-motion"
import Link from "next/link"
import { X, ShoppingBag, ArrowRight, Tag } from "lucide-react"
import { useState } from "react"
import { useCartStore } from "@/store/cartStore"
import { CartItemRow } from "./CartItem"
import { formatCurrency } from "@/lib/utils"

export function CartDrawer() {
  const { items, isOpen, closeCart, getSubtotal, getTotal, coupon, couponDiscount, applyCoupon } =
    useCartStore()
  const [couponInput, setCouponInput] = useState("")
  const [couponError, setCouponError] = useState("")

  const subtotal = getSubtotal()
  const total = getTotal()
  const freeShipping = subtotal >= 199
  const shippingGap = 199 - subtotal

  const handleCoupon = () => {
    if (!couponInput.trim()) return
    const ok = applyCoupon(couponInput)
    if (!ok) {
      setCouponError("Cupom inválido ou expirado.")
    } else {
      setCouponError("")
      setCouponInput("")
    }
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeCart}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50"
          />

          {/* Drawer */}
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 30, stiffness: 300 }}
            className="fixed top-0 right-0 bottom-0 w-full max-w-md bg-qf-black border-l border-white/10 z-50 flex flex-col"
          >
            {/* Header */}
            <div className="flex items-center justify-between p-5 border-b border-white/10">
              <div className="flex items-center gap-2">
                <ShoppingBag size={20} className="text-qf-lime" />
                <h2 className="font-poppins font-bold text-lg">Carrinho</h2>
                {items.length > 0 && (
                  <span className="w-5 h-5 bg-qf-lime text-qf-black text-xs font-bold rounded-full flex items-center justify-center">
                    {items.length}
                  </span>
                )}
              </div>
              <button
                onClick={closeCart}
                className="p-2 rounded-lg hover:bg-white/5 transition-colors"
                aria-label="Fechar carrinho"
              >
                <X size={20} />
              </button>
            </div>

            {/* Free shipping progress */}
            {!freeShipping && subtotal > 0 && (
              <div className="px-5 py-3 bg-qf-lime/5 border-b border-white/5">
                <p className="text-xs text-qf-gray-400 mb-1.5">
                  Falta{" "}
                  <span className="text-qf-lime font-semibold">{formatCurrency(shippingGap)}</span>{" "}
                  para frete grátis
                </p>
                <div className="h-1.5 bg-white/10 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-qf-lime rounded-full transition-all duration-500"
                    style={{ width: `${Math.min((subtotal / 199) * 100, 100)}%` }}
                  />
                </div>
              </div>
            )}
            {freeShipping && subtotal > 0 && (
              <div className="px-5 py-2.5 bg-qf-lime/10 border-b border-qf-lime/20">
                <p className="text-xs text-qf-lime font-semibold text-center">
                  ✓ Você ganhou frete grátis!
                </p>
              </div>
            )}

            {/* Items */}
            <div className="flex-1 overflow-y-auto">
              {items.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-full gap-4 p-8 text-center">
                  <div className="w-16 h-16 bg-white/5 rounded-2xl flex items-center justify-center">
                    <ShoppingBag size={28} className="text-qf-gray-400" />
                  </div>
                  <div>
                    <p className="font-semibold text-qf-white mb-1">Carrinho vazio</p>
                    <p className="text-qf-gray-400 text-sm">
                      Adicione produtos para começar a sua jornada fitness.
                    </p>
                  </div>
                  <button onClick={closeCart} className="btn-primary">
                    Explorar loja
                  </button>
                </div>
              ) : (
                <ul className="divide-y divide-white/5">
                  {items.map((item) => (
                    <CartItemRow key={`${item.product.id}-${item.variantId}`} item={item} />
                  ))}
                </ul>
              )}
            </div>

            {/* Footer */}
            {items.length > 0 && (
              <div className="border-t border-white/10 p-5 space-y-4">
                {/* Coupon */}
                <div className="space-y-1.5">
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
                    <button onClick={handleCoupon} className="btn-secondary h-10 px-4 text-xs">
                      Aplicar
                    </button>
                  </div>
                  {couponError && <p className="text-red-400 text-xs">{couponError}</p>}
                  {coupon && (
                    <p className="text-qf-lime text-xs font-semibold">
                      ✓ Cupom {coupon} aplicado — {(couponDiscount * 100).toFixed(0)}% OFF
                    </p>
                  )}
                </div>

                {/* Summary */}
                <div className="space-y-2">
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
                      {freeShipping ? "Grátis" : "Calcular no checkout"}
                    </span>
                  </div>
                  <div className="flex justify-between font-bold text-base pt-2 border-t border-white/10">
                    <span>Total</span>
                    <span className="text-qf-lime">{formatCurrency(total)}</span>
                  </div>
                </div>

                {/* CTA */}
                <Link
                  href="/checkout"
                  onClick={closeCart}
                  className="btn-primary w-full justify-between"
                >
                  <span>Finalizar compra</span>
                  <ArrowRight size={18} />
                </Link>
                <Link
                  href="/carrinho"
                  onClick={closeCart}
                  className="btn-ghost w-full justify-center text-xs"
                >
                  Ver carrinho completo
                </Link>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}
