"use client"

import { useState } from "react"
import { ChevronDown } from "lucide-react"
import { cn } from "@/lib/utils"

interface FilterGroup {
  id: string
  label: string
  options: { value: string; label: string; count?: number }[]
}

const FILTER_GROUPS: FilterGroup[] = [
  {
    id: "category",
    label: "Categoria",
    options: [
      { value: "whey-protein", label: "Whey Protein", count: 3 },
      { value: "creatina", label: "Creatina", count: 2 },
      { value: "pre-treino", label: "Pré-Treino", count: 2 },
      { value: "vitaminas", label: "Vitaminas", count: 2 },
      { value: "emagrecimento", label: "Emagrecimento", count: 2 },
      { value: "acessorios", label: "Acessórios", count: 1 },
    ],
  },
  {
    id: "objective",
    label: "Objetivo",
    options: [
      { value: "ganho-de-massa", label: "Ganho de Massa" },
      { value: "emagrecimento", label: "Emagrecimento" },
      { value: "energia-e-foco", label: "Energia e Foco" },
      { value: "recuperacao", label: "Recuperação" },
      { value: "performance", label: "Performance" },
    ],
  },
  {
    id: "price",
    label: "Faixa de Preço",
    options: [
      { value: "0-100", label: "Até R$100" },
      { value: "100-200", label: "R$100 a R$200" },
      { value: "200-300", label: "R$200 a R$300" },
      { value: "300+", label: "Acima de R$300" },
    ],
  },
  {
    id: "special",
    label: "Destaques",
    options: [
      { value: "bestseller", label: "Mais Vendidos" },
      { value: "new", label: "Novidades" },
      { value: "sale", label: "Em Promoção" },
      { value: "free-shipping", label: "Frete Grátis" },
    ],
  },
]

interface FilterSidebarProps {
  activeFilters: Record<string, string[]>
  onFilterChange: (group: string, value: string) => void
  onClear: () => void
}

export function FilterSidebar({ activeFilters, onFilterChange, onClear }: FilterSidebarProps) {
  const [expanded, setExpanded] = useState<string[]>(["category", "objective"])
  const activeCount = Object.values(activeFilters).flat().length

  const toggle = (id: string) => {
    setExpanded((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    )
  }

  return (
    <aside className="w-full space-y-1">
      {/* Header */}
      <div className="flex items-center justify-between pb-4 mb-2 border-b border-white/10">
        <h3 className="font-semibold text-qf-white text-sm">
          Filtros
          {activeCount > 0 && (
            <span className="ml-2 w-5 h-5 bg-qf-lime text-qf-black text-xs font-bold rounded-full inline-flex items-center justify-center">
              {activeCount}
            </span>
          )}
        </h3>
        {activeCount > 0 && (
          <button
            onClick={onClear}
            className="text-xs text-qf-gray-400 hover:text-qf-white transition-colors"
          >
            Limpar
          </button>
        )}
      </div>

      {FILTER_GROUPS.map((group) => {
        const isExpanded = expanded.includes(group.id)
        const groupFilters = activeFilters[group.id] ?? []

        return (
          <div key={group.id} className="border-b border-white/5 last:border-0">
            <button
              onClick={() => toggle(group.id)}
              className="w-full flex items-center justify-between py-3 text-sm font-medium text-qf-white hover:text-qf-lime transition-colors"
            >
              {group.label}
              <ChevronDown
                size={14}
                className={cn(
                  "text-qf-gray-400 transition-transform",
                  isExpanded && "rotate-180"
                )}
              />
            </button>
            {isExpanded && (
              <div className="pb-3 space-y-1.5">
                {group.options.map((opt) => {
                  const checked = groupFilters.includes(opt.value)
                  return (
                    <label
                      key={opt.value}
                      className="flex items-center gap-2.5 cursor-pointer group"
                    >
                      <input
                        type="checkbox"
                        checked={checked}
                        onChange={() => onFilterChange(group.id, opt.value)}
                        className="sr-only"
                      />
                      <div
                        className={cn(
                          "w-4 h-4 rounded border transition-all flex-shrink-0",
                          checked
                            ? "bg-qf-lime border-qf-lime"
                            : "border-white/20 group-hover:border-white/40"
                        )}
                      >
                        {checked && (
                          <svg viewBox="0 0 16 16" fill="none" className="w-full h-full">
                            <path
                              d="M3 8l3.5 3.5L13 5"
                              stroke="#0A0A0A"
                              strokeWidth="2"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            />
                          </svg>
                        )}
                      </div>
                      <span
                        className={cn(
                          "text-sm transition-colors",
                          checked ? "text-qf-white" : "text-qf-gray-400 group-hover:text-qf-white"
                        )}
                      >
                        {opt.label}
                      </span>
                      {opt.count !== undefined && (
                        <span className="ml-auto text-xs text-qf-gray-600">{opt.count}</span>
                      )}
                    </label>
                  )
                })}
              </div>
            )}
          </div>
        )
      })}
    </aside>
  )
}
