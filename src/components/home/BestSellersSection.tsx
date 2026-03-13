"use client"

import { useState } from "react"
import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { motion, AnimatePresence } from "framer-motion"
import { ProductCard } from "@/components/catalog/ProductCard"
import { products } from "@/lib/data/products"
import type { ProductObjective } from "@/types"

const FILTERS: { label: string; value: ProductObjective | "all" }[] = [
  { label: "Todos", value: "all" },
  { label: "Ganho de Massa", value: "ganho-de-massa" },
  { label: "Emagrecimento", value: "emagrecimento" },
  { label: "Energia e Foco", value: "energia-e-foco" },
  { label: "Recuperação", value: "recuperacao" },
  { label: "Performance", value: "performance" },
]

export function BestSellersSection() {
  const [activeFilter, setActiveFilter] = useState<ProductObjective | "all">("all")

  const filtered =
    activeFilter === "all"
      ? products.filter((p) => p.isBestSeller || p.featured).slice(0, 8)
      : products.filter((p) => p.objectives.includes(activeFilter)).slice(0, 8)

  return (
    <section className="py-24 bg-qf-black">
      <div className="container-qf">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-10">
          <div>
            <p className="section-eyebrow mb-3">Bestsellers</p>
            <h2 className="section-title">
              Os favoritos da
              <br />
              <span className="gradient-text">galera</span>
            </h2>
          </div>
          <Link href="/loja" className="btn-secondary self-start sm:self-auto">
            Ver todos
            <ArrowRight size={16} />
          </Link>
        </div>

        {/* Filter tabs */}
        <div className="flex gap-2 overflow-x-auto pb-2 mb-8 hide-scrollbar">
          {FILTERS.map((f) => (
            <button
              key={f.value}
              onClick={() => setActiveFilter(f.value)}
              className={`flex-shrink-0 px-4 py-2 rounded-full text-sm font-semibold transition-all ${
                activeFilter === f.value
                  ? "bg-qf-lime text-qf-black"
                  : "bg-white/5 text-qf-gray-400 hover:text-qf-white hover:bg-white/10"
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>

        {/* Grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeFilter}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.3 }}
            className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 lg:gap-6"
          >
            {filtered.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  )
}
