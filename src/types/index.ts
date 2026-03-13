export type ProductCategory =
  | "whey-protein"
  | "creatina"
  | "pre-treino"
  | "vitaminas"
  | "emagrecimento"
  | "acessorios"
  | "aminoacidos"
  | "combos"

export type ProductObjective =
  | "ganho-de-massa"
  | "emagrecimento"
  | "energia-e-foco"
  | "recuperacao"
  | "saude-e-imunidade"
  | "performance"

export interface ProductVariant {
  id: string
  flavor: string
  size: string
  sku: string
  stock: number
}

export interface ProductReview {
  id: string
  author: string
  rating: number
  comment: string
  date: string
  verified: boolean
}

export interface Product {
  id: string
  slug: string
  name: string
  brand: string
  shortDescription: string
  description: string
  category: ProductCategory
  objectives: ProductObjective[]
  tags: string[]
  images: string[]
  variants: ProductVariant[]
  price: number
  oldPrice?: number
  installments?: { count: number; value: number }
  rating: number
  reviewCount: number
  reviews: ProductReview[]
  isBestSeller?: boolean
  isNew?: boolean
  isOnSale?: boolean
  freeShipping?: boolean
  nutritionFacts?: Record<string, string>
  ingredients?: string
  howToUse?: string
  benefits?: string[]
  featured?: boolean
}

export interface Category {
  slug: ProductCategory
  name: string
  description: string
  image: string
  color: string
  productCount: number
}

export interface CartItem {
  product: Product
  variantId: string
  quantity: number
  selectedFlavor: string
  selectedSize: string
}

export interface CartState {
  items: CartItem[]
  isOpen: boolean
  coupon: string | null
  couponDiscount: number
  addItem: (product: Product, variantId: string, flavor: string, size: string) => void
  removeItem: (productId: string, variantId: string) => void
  updateQuantity: (productId: string, variantId: string, quantity: number) => void
  clearCart: () => void
  openCart: () => void
  closeCart: () => void
  toggleCart: () => void
  applyCoupon: (code: string) => boolean
  getSubtotal: () => number
  getTotal: () => number
  getItemCount: () => number
}

export interface WishlistState {
  items: string[]
  toggle: (productId: string) => void
  has: (productId: string) => boolean
}
