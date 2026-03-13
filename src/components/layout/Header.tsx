"use client"

import { useState, useEffect, useRef } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { Search, ShoppingCart, Heart, User, Menu, ChevronDown, Zap } from "lucide-react"
import { useCartStore } from "@/store/cartStore"
import { useWishlistStore } from "@/store/wishlistStore"
import { MobileMenu } from "./MobileMenu"
import { cn } from "@/lib/utils"

const NAV_LINKS = [
  { label: "Loja", href: "/loja" },
  {
    label: "Categorias",
    href: "/loja",
    children: [
      { label: "Whey Protein", href: "/categoria/whey-protein", icon: "🥛" },
      { label: "Creatina", href: "/categoria/creatina", icon: "💎" },
      { label: "Pré-Treino", href: "/categoria/pre-treino", icon: "⚡" },
      { label: "Vitaminas", href: "/categoria/vitaminas", icon: "🌿" },
      { label: "Emagrecimento", href: "/categoria/emagrecimento", icon: "🔥" },
      { label: "Acessórios", href: "/categoria/acessorios", icon: "🎽" },
    ],
  },
  { label: "Melhores Vendas", href: "/loja?sort=bestseller" },
  { label: "Novidades", href: "/loja?sort=new" },
  { label: "Sobre", href: "/sobre" },
]

export function Header() {
  const pathname = usePathname()
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const [megaMenuOpen, setMegaMenuOpen] = useState(false)
  const searchRef = useRef<HTMLInputElement>(null)

  const itemCount = useCartStore((s) => s.getItemCount())
  const toggleCart = useCartStore((s) => s.toggleCart)
  const wishlistCount = useWishlistStore((s) => s.items.length)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  useEffect(() => {
    if (searchOpen) searchRef.current?.focus()
  }, [searchOpen])

  const isHome = pathname === "/"

  return (
    <>
      <header
        className={cn(
          "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
          scrolled || !isHome
            ? "bg-qf-black/95 backdrop-blur-md border-b border-white/5 py-3"
            : "bg-transparent py-5"
        )}
        style={{ top: "var(--promo-bar-height, 0px)" }}
      >
        <div className="container-qf flex items-center gap-6">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 flex-shrink-0 group">
            <div className="w-8 h-8 bg-qf-lime rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform">
              <Zap size={18} className="text-qf-black fill-qf-black" />
            </div>
            <span className="font-poppins font-black text-xl tracking-tight">
              QUERO<span className="text-qf-lime">FIITTNESS</span>
            </span>
          </Link>

          {/* Nav */}
          <nav className="hidden lg:flex items-center gap-1 flex-1 ml-4">
            {NAV_LINKS.map((link) =>
              link.children ? (
                <div
                  key={link.label}
                  className="relative"
                  onMouseEnter={() => setMegaMenuOpen(true)}
                  onMouseLeave={() => setMegaMenuOpen(false)}
                >
                  <button className="flex items-center gap-1 px-3 py-2 rounded-lg text-sm font-medium text-qf-white/80 hover:text-qf-white hover:bg-white/5 transition-all">
                    {link.label}
                    <ChevronDown
                      size={14}
                      className={cn("transition-transform", megaMenuOpen && "rotate-180")}
                    />
                  </button>
                  {megaMenuOpen && (
                    <div className="absolute top-full left-0 mt-2 w-64 bg-qf-gray-800 border border-white/10 rounded-2xl p-3 shadow-2xl grid grid-cols-2 gap-1">
                      {link.children.map((child) => (
                        <Link
                          key={child.href}
                          href={child.href}
                          className="flex items-center gap-2 px-3 py-2.5 rounded-xl text-sm font-medium text-qf-white/70 hover:text-qf-white hover:bg-white/5 transition-all"
                        >
                          <span>{child.icon}</span>
                          {child.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ) : (
                <Link
                  key={link.href}
                  href={link.href}
                  className={cn(
                    "px-3 py-2 rounded-lg text-sm font-medium transition-all",
                    pathname === link.href
                      ? "text-qf-lime bg-qf-lime/10"
                      : "text-qf-white/80 hover:text-qf-white hover:bg-white/5"
                  )}
                >
                  {link.label}
                </Link>
              )
            )}
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-1 ml-auto">
            {/* Search */}
            <div className={cn("relative transition-all duration-300", searchOpen ? "w-56" : "w-9")}>
              {searchOpen ? (
                <input
                  ref={searchRef}
                  type="search"
                  placeholder="Buscar produtos..."
                  className="input-dark h-9 text-xs pr-8"
                  onBlur={() => setSearchOpen(false)}
                />
              ) : (
                <button
                  onClick={() => setSearchOpen(true)}
                  className="btn-ghost p-2"
                  aria-label="Buscar"
                >
                  <Search size={18} />
                </button>
              )}
            </div>

            {/* Wishlist */}
            <Link href="/favoritos" className="btn-ghost p-2 relative hidden sm:flex" aria-label="Favoritos">
              <Heart size={18} />
              {wishlistCount > 0 && (
                <span className="absolute -top-0.5 -right-0.5 w-4 h-4 bg-qf-lime text-qf-black text-[10px] font-bold rounded-full flex items-center justify-center">
                  {wishlistCount}
                </span>
              )}
            </Link>

            {/* Account */}
            <Link href="/conta" className="btn-ghost p-2 hidden sm:flex" aria-label="Minha conta">
              <User size={18} />
            </Link>

            {/* Cart */}
            <button
              onClick={toggleCart}
              className="btn-ghost p-2 relative"
              aria-label="Carrinho"
            >
              <ShoppingCart size={18} />
              {itemCount > 0 && (
                <span className="absolute -top-0.5 -right-0.5 w-4 h-4 bg-qf-lime text-qf-black text-[10px] font-bold rounded-full flex items-center justify-center">
                  {itemCount > 9 ? "9+" : itemCount}
                </span>
              )}
            </button>

            {/* Mobile menu toggle */}
            <button
              onClick={() => setMobileOpen(true)}
              className="btn-ghost p-2 lg:hidden"
              aria-label="Menu"
            >
              <Menu size={20} />
            </button>
          </div>
        </div>
      </header>

      <MobileMenu
        isOpen={mobileOpen}
        onClose={() => setMobileOpen(false)}
        links={NAV_LINKS}
      />
    </>
  )
}
