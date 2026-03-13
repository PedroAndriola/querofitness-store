"use client"

import { useState } from "react"
import Link from "next/link"
import { ArrowLeft, ArrowRight, CheckCircle2, CreditCard, Landmark, QrCode } from "lucide-react"
import { useCartStore } from "@/store/cartStore"
import { formatCurrency } from "@/lib/utils"
import { cn } from "@/lib/utils"

type Step = 1 | 2 | 3 | 4

const STEPS = [
  { id: 1, label: "Endereço" },
  { id: 2, label: "Entrega" },
  { id: 3, label: "Pagamento" },
  { id: 4, label: "Confirmação" },
]

export default function CheckoutPage() {
  const { items, getTotal, getSubtotal, couponDiscount, clearCart } = useCartStore()
  const [step, setStep] = useState<Step>(1)
  const [paymentMethod, setPaymentMethod] = useState<"pix" | "boleto" | "credit">("pix")
  const [form, setForm] = useState({
    name: "", email: "", cpf: "", phone: "",
    cep: "", street: "", number: "", complement: "", neighborhood: "", city: "", state: "",
  })

  const subtotal = getSubtotal()
  const total = getTotal()
  const freeShipping = subtotal >= 199

  const update = (field: string) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) =>
    setForm((prev) => ({ ...prev, [field]: e.target.value }))

  const handleFinish = () => {
    clearCart()
    setStep(4)
  }

  if (step === 4) {
    return (
      <div className="pt-32 pb-24 min-h-screen bg-qf-black flex items-center justify-center">
        <div className="text-center space-y-6 max-w-md mx-auto px-4">
          <div className="w-20 h-20 bg-qf-lime/20 rounded-3xl flex items-center justify-center mx-auto">
            <CheckCircle2 size={40} className="text-qf-lime" />
          </div>
          <div>
            <h1 className="text-3xl font-black text-qf-white mb-2">Pedido confirmado!</h1>
            <p className="text-qf-gray-400">
              Obrigado pelo seu pedido. Você receberá um e-mail de confirmação em breve.
            </p>
          </div>
          <div className="card-dark p-4 text-left space-y-2">
            <p className="text-sm text-qf-gray-400">Número do pedido</p>
            <p className="font-bold text-qf-lime text-lg">
              QF-{Math.floor(Math.random() * 900000 + 100000)}
            </p>
          </div>
          <Link href="/loja" className="btn-primary w-full justify-center">
            Continuar comprando
          </Link>
        </div>
      </div>
    )
  }

  if (items.length === 0 && step < 4) {
    return (
      <div className="pt-32 pb-24 min-h-screen bg-qf-black flex items-center justify-center">
        <div className="text-center space-y-4">
          <p className="text-qf-white font-semibold">Seu carrinho está vazio.</p>
          <Link href="/loja" className="btn-primary">Ir para a loja</Link>
        </div>
      </div>
    )
  }

  return (
    <div className="pt-24 pb-24 min-h-screen bg-qf-black">
      <div className="container-qf max-w-5xl">
        {/* Header */}
        <div className="mb-8">
          <Link href="/carrinho" className="btn-ghost mb-4">
            <ArrowLeft size={16} />
            Voltar ao carrinho
          </Link>
          <h1 className="text-3xl font-black text-qf-white">Checkout</h1>
        </div>

        {/* Progress */}
        <div className="flex items-center gap-2 mb-10 overflow-x-auto pb-2 hide-scrollbar">
          {STEPS.map((s, i) => (
            <div key={s.id} className="flex items-center gap-2 flex-shrink-0">
              <div className={cn(
                "w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold transition-all",
                step > s.id ? "bg-qf-lime text-qf-black" :
                step === s.id ? "bg-qf-lime/20 text-qf-lime border border-qf-lime" :
                "bg-white/5 text-qf-gray-400"
              )}>
                {step > s.id ? "✓" : s.id}
              </div>
              <span className={cn("text-sm font-medium", step >= s.id ? "text-qf-white" : "text-qf-gray-400")}>
                {s.label}
              </span>
              {i < STEPS.length - 1 && (
                <div className={cn("h-px w-12 mx-1", step > s.id ? "bg-qf-lime" : "bg-white/10")} />
              )}
            </div>
          ))}
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Form */}
          <div className="lg:col-span-2">
            {step === 1 && (
              <div className="card-dark p-6 space-y-5">
                <h2 className="font-bold text-qf-white text-lg">Dados pessoais e endereço</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {[
                    { field: "name", label: "Nome completo", placeholder: "João da Silva" },
                    { field: "email", label: "E-mail", placeholder: "joao@email.com" },
                    { field: "cpf", label: "CPF", placeholder: "000.000.000-00" },
                    { field: "phone", label: "Celular", placeholder: "(11) 99999-9999" },
                  ].map(({ field, label, placeholder }) => (
                    <div key={field}>
                      <label className="block text-xs font-semibold text-qf-gray-400 mb-1.5">{label}</label>
                      <input
                        type="text"
                        value={form[field as keyof typeof form]}
                        onChange={update(field)}
                        placeholder={placeholder}
                        className="input-dark"
                      />
                    </div>
                  ))}
                </div>
                <hr className="border-white/10" />
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {[
                    { field: "cep", label: "CEP", placeholder: "00000-000", col: "" },
                    { field: "street", label: "Logradouro", placeholder: "Rua, Avenida...", col: "" },
                    { field: "number", label: "Número", placeholder: "123", col: "" },
                    { field: "complement", label: "Complemento", placeholder: "Apto, Bloco...", col: "" },
                    { field: "neighborhood", label: "Bairro", placeholder: "Centro", col: "" },
                    { field: "city", label: "Cidade", placeholder: "São Paulo", col: "" },
                  ].map(({ field, label, placeholder }) => (
                    <div key={field}>
                      <label className="block text-xs font-semibold text-qf-gray-400 mb-1.5">{label}</label>
                      <input
                        type="text"
                        value={form[field as keyof typeof form]}
                        onChange={update(field)}
                        placeholder={placeholder}
                        className="input-dark"
                      />
                    </div>
                  ))}
                </div>
                <button onClick={() => setStep(2)} className="btn-primary w-full justify-between">
                  Continuar para entrega
                  <ArrowRight size={18} />
                </button>
              </div>
            )}

            {step === 2 && (
              <div className="card-dark p-6 space-y-5">
                <h2 className="font-bold text-qf-white text-lg">Método de entrega</h2>
                {[
                  { id: "standard", label: "Entrega padrão", desc: "5-8 dias úteis", price: freeShipping ? "Grátis" : "R$14,90" },
                  { id: "express", label: "Entrega expressa", desc: "1-3 dias úteis", price: "R$24,90" },
                  { id: "overnight", label: "Entrega no dia seguinte", desc: "Próximo dia útil", price: "R$39,90" },
                ].map((opt) => (
                  <label key={opt.id} className="flex items-center gap-4 card-dark p-4 cursor-pointer hover:border-white/15 transition-all">
                    <input type="radio" name="shipping" value={opt.id} defaultChecked={opt.id === "standard"} className="sr-only" />
                    <div className="w-4 h-4 rounded-full border-2 border-qf-lime flex-shrink-0 flex items-center justify-center">
                      <div className="w-2 h-2 bg-qf-lime rounded-full" />
                    </div>
                    <div className="flex-1">
                      <p className="font-semibold text-qf-white text-sm">{opt.label}</p>
                      <p className="text-qf-gray-400 text-xs">{opt.desc}</p>
                    </div>
                    <span className="font-bold text-qf-lime text-sm">{opt.price}</span>
                  </label>
                ))}
                <div className="flex gap-3">
                  <button onClick={() => setStep(1)} className="btn-secondary flex-1 justify-center">
                    Voltar
                  </button>
                  <button onClick={() => setStep(3)} className="btn-primary flex-1 justify-between">
                    Ir para pagamento
                    <ArrowRight size={16} />
                  </button>
                </div>
              </div>
            )}

            {step === 3 && (
              <div className="card-dark p-6 space-y-5">
                <h2 className="font-bold text-qf-white text-lg">Pagamento</h2>
                <div className="grid grid-cols-3 gap-3">
                  {[
                    { id: "pix" as const, label: "Pix", icon: QrCode, desc: "Aprovação imediata" },
                    { id: "boleto" as const, label: "Boleto", icon: Landmark, desc: "Vence em 3 dias" },
                    { id: "credit" as const, label: "Cartão", icon: CreditCard, desc: "Até 12x sem juros" },
                  ].map(({ id, label, icon: Icon, desc }) => (
                    <button
                      key={id}
                      onClick={() => setPaymentMethod(id)}
                      className={cn(
                        "flex flex-col items-center gap-2 p-4 rounded-2xl border transition-all",
                        paymentMethod === id
                          ? "border-qf-lime bg-qf-lime/10"
                          : "border-white/10 hover:border-white/20"
                      )}
                    >
                      <Icon size={24} className={paymentMethod === id ? "text-qf-lime" : "text-qf-gray-400"} />
                      <span className={cn("text-sm font-semibold", paymentMethod === id ? "text-qf-lime" : "text-qf-white")}>
                        {label}
                      </span>
                      <span className="text-qf-gray-400 text-xs text-center">{desc}</span>
                    </button>
                  ))}
                </div>

                {paymentMethod === "credit" && (
                  <div className="space-y-3">
                    <div>
                      <label className="block text-xs font-semibold text-qf-gray-400 mb-1.5">Número do cartão</label>
                      <input type="text" placeholder="0000 0000 0000 0000" className="input-dark" />
                    </div>
                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="block text-xs font-semibold text-qf-gray-400 mb-1.5">Validade</label>
                        <input type="text" placeholder="MM/AA" className="input-dark" />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-qf-gray-400 mb-1.5">CVV</label>
                        <input type="text" placeholder="000" className="input-dark" />
                      </div>
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-qf-gray-400 mb-1.5">Nome no cartão</label>
                      <input type="text" placeholder="JOÃO DA SILVA" className="input-dark" />
                    </div>
                  </div>
                )}

                {paymentMethod === "pix" && (
                  <div className="text-center py-4 space-y-2">
                    <div className="w-32 h-32 bg-white/5 rounded-2xl mx-auto flex items-center justify-center">
                      <QrCode size={64} className="text-qf-gray-400" />
                    </div>
                    <p className="text-qf-gray-400 text-sm">
                      O QR Code será gerado após confirmar o pedido
                    </p>
                  </div>
                )}

                <div className="flex gap-3">
                  <button onClick={() => setStep(2)} className="btn-secondary flex-1 justify-center">
                    Voltar
                  </button>
                  <button onClick={handleFinish} className="btn-primary flex-1 justify-between">
                    Confirmar pedido
                    <ArrowRight size={16} />
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Order summary */}
          <div>
            <div className="card-dark p-5 space-y-4 sticky top-28">
              <h3 className="font-bold text-qf-white">Resumo</h3>
              <div className="space-y-2 max-h-48 overflow-y-auto">
                {items.map((item) => (
                  <div key={`${item.product.id}-${item.variantId}`} className="flex gap-2 text-sm">
                    <span className="text-qf-gray-400 flex-1 line-clamp-1">{item.product.name}</span>
                    <span className="text-qf-white flex-shrink-0">×{item.quantity}</span>
                    <span className="text-qf-white font-semibold flex-shrink-0">
                      {formatCurrency(item.product.price * item.quantity)}
                    </span>
                  </div>
                ))}
              </div>
              <div className="border-t border-white/10 pt-3 space-y-1.5">
                {couponDiscount > 0 && (
                  <div className="flex justify-between text-sm text-qf-lime">
                    <span>Desconto</span>
                    <span>-{formatCurrency(subtotal * couponDiscount)}</span>
                  </div>
                )}
                <div className="flex justify-between text-sm text-qf-gray-400">
                  <span>Frete</span>
                  <span className={freeShipping ? "text-qf-lime" : ""}>{freeShipping ? "Grátis" : "A calcular"}</span>
                </div>
                <div className="flex justify-between font-bold text-base border-t border-white/10 pt-2">
                  <span>Total</span>
                  <span className="text-qf-lime">{formatCurrency(total)}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
