"use client"

import { useEffect } from "react"
import Link from "next/link"
import { X, Zap, ShoppingCart, Heart, User } from "lucide-react"
import { AnimatePresence, motion } from "framer-motion"
import { cn } from "@/lib/utils"

interface NavLink {
  label: string
  href: string
  children?: { label: string; href: string; icon?: string }[]
}

interface MobileMenuProps {
  isOpen: boolean
  onClose: () => void
  links: NavLink[]
}

export function MobileMenu({ isOpen, onClose, links }: MobileMenuProps) {
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden"
    } else {
      document.body.style.overflow = ""
    }
    return () => {
      document.body.style.overflow = ""
    }
  }, [isOpen])

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 lg:hidden"
          />

          {/* Drawer */}
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 30, stiffness: 300 }}
            className="fixed top-0 right-0 bottom-0 w-[85vw] max-w-sm bg-qf-black border-l border-white/10 z-50 flex flex-col lg:hidden"
          >
            {/* Header */}
            <div className="flex items-center justify-between p-5 border-b border-white/10">
              <div className="flex items-center gap-2">
                <div className="w-7 h-7 bg-qf-lime rounded-lg flex items-center justify-center">
                  <Zap size={15} className="text-qf-black fill-qf-black" />
                </div>
                <span className="font-poppins font-black text-lg">
                  QUERO<span className="text-qf-lime">FIT</span>
                </span>
              </div>
              <button
                onClick={onClose}
                className="p-2 rounded-lg hover:bg-white/5 transition-colors"
                aria-label="Fechar menu"
              >
                <X size={20} />
              </button>
            </div>

            {/* Nav links */}
            <nav className="flex-1 overflow-y-auto p-5 space-y-1">
              {links.map((link, i) => (
                <div key={link.label}>
                  {link.children ? (
                    <div>
                      <span className="block px-3 py-2 text-qf-gray-400 text-xs font-semibold uppercase tracking-widest mt-3 mb-1">
                        {link.label}
                      </span>
                      <div className="space-y-1">
                        {link.children.map((child) => (
                          <Link
                            key={child.href}
                            href={child.href}
                            onClick={onClose}
                            className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium text-qf-white/70 hover:text-qf-white hover:bg-white/5 transition-all"
                          >
                            <span className="text-base">{child.icon}</span>
                            {child.label}
                          </Link>
                        ))}
                      </div>
                    </div>
                  ) : (
                    <Link
                      href={link.href}
                      onClick={onClose}
                      className="flex items-center px-3 py-3 rounded-xl text-base font-semibold text-qf-white hover:bg-white/5 transition-all"
                    >
                      {link.label}
                    </Link>
                  )}
                </div>
              ))}
            </nav>

            {/* Footer actions */}
            <div className="p-5 border-t border-white/10 flex gap-3">
              <Link
                href="/conta"
                onClick={onClose}
                className="flex-1 btn-secondary text-center justify-center"
              >
                <User size={16} />
                Conta
              </Link>
              <Link
                href="/favoritos"
                onClick={onClose}
                className="flex-1 btn-secondary text-center justify-center"
              >
                <Heart size={16} />
                Favoritos
              </Link>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}
