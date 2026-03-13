"use client"

import { useState } from "react"
import { Send, CheckCircle2 } from "lucide-react"

export function NewsletterSection() {
  const [email, setEmail] = useState("")
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (email.trim()) {
      setSubmitted(true)
    }
  }

  return (
    <section className="py-24 bg-qf-black">
      <div className="container-qf">
        <div className="max-w-2xl mx-auto text-center space-y-8">
          <div>
            <p className="section-eyebrow mb-3">Newsletter</p>
            <h2 className="section-title">
              Fique por dentro das
              <br />
              <span className="gradient-text">melhores ofertas</span>
            </h2>
            <p className="section-subtitle mt-4">
              Receba promoções exclusivas, dicas de treino e lançamentos antes de todo mundo.
              Sem spam, só conteúdo que vale a pena.
            </p>
          </div>

          {submitted ? (
            <div className="flex flex-col items-center gap-3 py-8">
              <CheckCircle2 size={40} className="text-qf-lime" />
              <p className="font-semibold text-qf-white">Você está dentro!</p>
              <p className="text-qf-gray-400 text-sm">
                Confirme seu e-mail e ganhe 10% OFF na primeira compra.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="flex gap-3 max-w-md mx-auto">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="seu@email.com"
                required
                className="input-dark flex-1"
              />
              <button type="submit" className="btn-primary flex-shrink-0">
                <Send size={16} />
                Entrar
              </button>
            </form>
          )}

          <p className="text-qf-gray-400 text-xs">
            Ao se inscrever, você concorda com nossa{" "}
            <a href="/privacidade" className="text-qf-lime hover:underline">
              política de privacidade
            </a>
            . Cancele a qualquer momento.
          </p>
        </div>
      </div>
    </section>
  )
}
