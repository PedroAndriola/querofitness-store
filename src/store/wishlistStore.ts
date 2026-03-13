import { create } from "zustand"
import { persist } from "zustand/middleware"
import type { WishlistState } from "@/types"

export const useWishlistStore = create<WishlistState>()(
  persist(
    (set, get) => ({
      items: [],

      toggle: (productId: string) => {
        set((state) => ({
          items: state.items.includes(productId)
            ? state.items.filter((id) => id !== productId)
            : [...state.items, productId],
        }))
      },

      has: (productId: string) => get().items.includes(productId),
    }),
    {
      name: "qf-wishlist",
    }
  )
)
