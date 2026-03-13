"use client"

import { SlidersHorizontal } from "lucide-react"
import { cn } from "@/lib/utils"

const SORT_OPTIONS = [
  { value: "relevance", label: "Relevância" },
  { value: "bestseller", label: "Mais Vendidos" },
  { value: "new", label: "Novidades" },
  { value: "price-asc", label: "Menor preço" },
  { value: "price-desc", label: "Maior preço" },
  { value: "rating", label: "Melhor avaliados" },
]

interface SortBarProps {
  total: number
  sort: string
  onSort: (value: string) => void
  onOpenFilters?: () => void
}

export function SortBar({ total, sort, onSort, onOpenFilters }: SortBarProps) {
  return (
    <div className="flex items-center justify-between gap-4 py-4 border-b border-white/10">
      <div className="flex items-center gap-3">
        {onOpenFilters && (
          <button
            onClick={onOpenFilters}
            className="btn-ghost flex items-center gap-2 lg:hidden"
          >
            <SlidersHorizontal size={16} />
            Filtros
          </button>
        )}
        <p className="text-qf-gray-400 text-sm">
          <span className="text-qf-white font-semibold">{total}</span> produto{total !== 1 ? "s" : ""}
        </p>
      </div>

      <div className="flex items-center gap-2">
        <span className="text-qf-gray-400 text-xs hidden sm:block">Ordenar:</span>
        <select
          value={sort}
          onChange={(e) => onSort(e.target.value)}
          className="bg-white/5 border border-white/10 rounded-lg px-3 py-1.5 text-sm text-qf-white focus:outline-none focus:border-qf-lime cursor-pointer"
        >
          {SORT_OPTIONS.map((opt) => (
            <option key={opt.value} value={opt.value} className="bg-qf-gray-800">
              {opt.label}
            </option>
          ))}
        </select>
      </div>
    </div>
  )
}
