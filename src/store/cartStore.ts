import { create } from "zustand"
import { persist } from "zustand/middleware"
import type { CartItem, CartState, Product } from "@/types"

export const useCartStore = create<CartState>()(
  persist(
    (set, get) => ({
      items: [],
      isOpen: false,
      coupon: null,
      couponDiscount: 0,

      addItem: (product: Product, variantId: string, flavor: string, size: string) => {
        set((state) => {
          const existing = state.items.find(
            (i) => i.product.id === product.id && i.variantId === variantId
          )
          if (existing) {
            return {
              items: state.items.map((i) =>
                i.product.id === product.id && i.variantId === variantId
                  ? { ...i, quantity: i.quantity + 1 }
                  : i
              ),
            }
          }
          return {
            items: [
              ...state.items,
              { product, variantId, quantity: 1, selectedFlavor: flavor, selectedSize: size },
            ],
          }
        })
      },

      removeItem: (productId: string, variantId: string) => {
        set((state) => ({
          items: state.items.filter(
            (i) => !(i.product.id === productId && i.variantId === variantId)
          ),
        }))
      },

      updateQuantity: (productId: string, variantId: string, quantity: number) => {
        if (quantity <= 0) {
          get().removeItem(productId, variantId)
          return
        }
        set((state) => ({
          items: state.items.map((i) =>
            i.product.id === productId && i.variantId === variantId
              ? { ...i, quantity }
              : i
          ),
        }))
      },

      clearCart: () => set({ items: [], coupon: null, couponDiscount: 0 }),

      openCart: () => set({ isOpen: true }),
      closeCart: () => set({ isOpen: false }),
      toggleCart: () => set((state) => ({ isOpen: !state.isOpen })),

      applyCoupon: (code: string) => {
        const coupons: Record<string, number> = {
          QFFIT10: 0.1,
          QFFIT20: 0.2,
          BEMVINDO: 0.15,
          FRETE0: 0,
        }
        const discount = coupons[code.toUpperCase()]
        if (discount !== undefined) {
          set({ coupon: code.toUpperCase(), couponDiscount: discount })
          return true
        }
        return false
      },

      getSubtotal: () => {
        const { items } = get()
        return items.reduce((sum, item) => sum + item.product.price * item.quantity, 0)
      },

      getTotal: () => {
        const { getSubtotal, couponDiscount } = get()
        const subtotal = getSubtotal()
        return subtotal * (1 - couponDiscount)
      },

      getItemCount: () => {
        const { items } = get()
        return items.reduce((sum, item) => sum + item.quantity, 0)
      },
    }),
    {
      name: "qf-cart",
      partialize: (state) => ({
        items: state.items,
        coupon: state.coupon,
        couponDiscount: state.couponDiscount,
      }),
    }
  )
)
