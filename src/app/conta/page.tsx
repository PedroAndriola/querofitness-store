"use client"

import { useState } from "react"
import Link from "next/link"
import { LockKeyhole, MapPin, Package, UserCircle2 } from "lucide-react"

const tabs = [
  { id: "pedidos", label: "Meus pedidos", icon: Package },
  { id: "dados", label: "Dados pessoais", icon: UserCircle2 },
  { id: "enderecos", label: "Enderecos", icon: MapPin },
]

export default function ContaPage() {
  const [activeTab, setActiveTab] = useState("pedidos")

  return (
    <div className="min-h-screen bg-qf-black pt-24 text-qf-white">
      <div className="container-qf py-12">
        <div className="mb-8 border-b border-white/10 pb-6">
          <p className="section-eyebrow mb-2">Minha conta</p>
          <h1 className="font-poppins text-4xl font-black">Area do cliente</h1>
        </div>

        <div className="grid gap-8 lg:grid-cols-[280px_1fr]">
          <aside className="space-y-3">
            {tabs.map(({ id, label, icon: Icon }) => (
              <button
                key={id}
                onClick={() => setActiveTab(id)}
                className={`flex w-full items-center gap-3 border px-4 py-4 text-left text-sm font-semibold transition-colors ${
                  activeTab === id
                    ? "border-qf-lime bg-qf-lime/10 text-qf-lime"
                    : "border-white/10 bg-white/[0.03] text-qf-white hover:border-white/20"
                }`}
              >
                <Icon size={18} />
                {label}
              </button>
            ))}
          </aside>

          <section className="border border-white/10 bg-white/[0.03] p-8">
            <div className="mb-6 flex items-center gap-4 border-b border-white/10 pb-6">
              <div className="flex h-14 w-14 items-center justify-center border border-qf-lime/30 bg-qf-lime/10 text-qf-lime">
                <LockKeyhole size={24} />
              </div>
              <div>
                <h2 className="font-poppins text-2xl font-black">Login ainda nao implementado</h2>
                <p className="text-sm text-qf-gray-400">
                  A estrutura da conta esta pronta para autenticacao futura com API.
                </p>
              </div>
            </div>

            <div className="grid gap-5 md:grid-cols-3">
              <div className="border border-white/10 p-5">
                <p className="text-xs uppercase tracking-[0.2em] text-qf-gray-400">
                  Status
                </p>
                <p className="mt-3 font-poppins text-2xl font-black">Aguardando login</p>
              </div>
              <div className="border border-white/10 p-5">
                <p className="text-xs uppercase tracking-[0.2em] text-qf-gray-400">
                  Integracao
                </p>
                <p className="mt-3 font-poppins text-2xl font-black">Pronta para backend</p>
              </div>
              <div className="border border-white/10 p-5">
                <p className="text-xs uppercase tracking-[0.2em] text-qf-gray-400">
                  Proximo passo
                </p>
                <p className="mt-3 font-poppins text-2xl font-black">Autenticacao e pedidos</p>
              </div>
            </div>

            <div className="mt-8 space-y-4 text-sm leading-7 text-qf-gray-300">
              <p>
                Esta tela ja contempla a navegacao da conta e o espaco para
                pedidos, dados pessoais e enderecos salvos. Ao integrar a API,
                basta trocar os blocos mockados pelos dados do usuario.
              </p>
              <p>
                Enquanto isso, voce pode continuar a experiencia pela loja,
                favoritos e checkout.
              </p>
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/loja" className="btn-primary">
                Ir para a loja
              </Link>
              <Link href="/favoritos" className="btn-secondary">
                Ver favoritos
              </Link>
            </div>
          </section>
        </div>
      </div>
    </div>
  )
}


