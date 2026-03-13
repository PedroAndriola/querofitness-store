"use client"

import { useState, useMemo } from "react"
import { FilterSidebar } from "@/components/catalog/FilterSidebar"
import { SortBar } from "@/components/catalog/SortBar"
import { ProductGrid } from "@/components/catalog/ProductGrid"
import { products } from "@/lib/data/products"
import type { Product } from "@/types"

export default function LojaPage() {
  const [activeFilters, setActiveFilters] = useState<Record<string, string[]>>({})
  const [sort, setSort] = useState("relevance")

  const handleFilterChange = (group: string, value: string) => {
    setActiveFilters((prev) => {
      const current = prev[group] ?? []
      return {
        ...prev,
        [group]: current.includes(value)
          ? current.filter((v) => v !== value)
          : [...current, value],
      }
    })
  }

  const handleClear = () => setActiveFilters({})

  const filtered = useMemo(() => {
    let result: Product[] = [...products]

    const cats = activeFilters["category"] ?? []
    if (cats.length) result = result.filter((p) => cats.includes(p.category))

    const objs = activeFilters["objective"] ?? []
    if (objs.length) result = result.filter((p) => p.objectives.some((o) => objs.includes(o)))

    const specials = activeFilters["special"] ?? []
    if (specials.includes("bestseller")) result = result.filter((p) => p.isBestSeller)
    if (specials.includes("new")) result = result.filter((p) => p.isNew)
    if (specials.includes("sale")) result = result.filter((p) => p.isOnSale)
    if (specials.includes("free-shipping")) result = result.filter((p) => p.freeShipping)

    const prices = activeFilters["price"] ?? []
    if (prices.length) {
      result = result.filter((p) => {
        return prices.some((range) => {
          if (range === "0-100") return p.price <= 100
          if (range === "100-200") return p.price > 100 && p.price <= 200
          if (range === "200-300") return p.price > 200 && p.price <= 300
          if (range === "300+") return p.price > 300
          return true
        })
      })
    }

    switch (sort) {
      case "bestseller":
        result.sort((a, b) => (b.isBestSeller ? 1 : 0) - (a.isBestSeller ? 1 : 0))
        break
      case "new":
        result.sort((a, b) => (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0))
        break
      case "price-asc":
        result.sort((a, b) => a.price - b.price)
        break
      case "price-desc":
        result.sort((a, b) => b.price - a.price)
        break
      case "rating":
        result.sort((a, b) => b.rating - a.rating)
        break
    }

    return result
  }, [activeFilters, sort])

  return (
    <div className="pt-24 pb-24 min-h-screen bg-qf-black">
      <div className="container-qf">
        {/* Page header */}
        <div className="py-10 border-b border-white/10 mb-8">
          <p className="section-eyebrow mb-2">Catálogo</p>
          <h1 className="text-4xl font-black text-qf-white">Todos os produtos</h1>
        </div>

        <div className="flex gap-8">
          {/* Sidebar — desktop */}
          <div className="hidden lg:block w-56 flex-shrink-0">
            <FilterSidebar
              activeFilters={activeFilters}
              onFilterChange={handleFilterChange}
              onClear={handleClear}
            />
          </div>

          {/* Main */}
          <div className="flex-1 min-w-0">
            <SortBar
              total={filtered.length}
              sort={sort}
              onSort={setSort}
              onOpenFilters={() => {}}
            />
            <div className="mt-6">
              <ProductGrid products={filtered} />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
