"use client"

import { useState, useEffect } from "react"
import { X } from "lucide-react"

const MESSAGES = [
  "🚀 Frete grátis em compras acima de R$199",
  "💪 Use QFFIT10 e ganhe 10% OFF na primeira compra",
  "⚡ Produtos originais com entrega expressa",
  "🎯 Consulte nossos especialistas gratuitamente",
]

export function PromoBar() {
  const [visible, setVisible] = useState(true)
  const [index, setIndex] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((i) => (i + 1) % MESSAGES.length)
    }, 4000)
    return () => clearInterval(interval)
  }, [])

  if (!visible) return null

  return (
    <div className="bg-qf-lime text-qf-black text-xs font-semibold py-2 px-4 flex items-center justify-center relative">
      <span className="transition-opacity duration-300">{MESSAGES[index]}</span>
      <button
        onClick={() => setVisible(false)}
        className="absolute right-3 top-1/2 -translate-y-1/2 hover:opacity-70 transition-opacity"
        aria-label="Fechar aviso"
      >
        <X size={14} />
      </button>
    </div>
  )
}
