"use client"

import { useState } from "react"
import { ChevronDown } from "lucide-react"

const faqs = [
  {
    question: "Qual whey e melhor para ganho de massa?",
    answer:
      "Os whey concentrados e blends sao os mais versateis para hipertrofia. Se a prioridade for digestao mais leve, o whey isolado e uma excelente opcao.",
  },
  {
    question: "Creatina precisa de fase de saturacao?",
    answer:
      "Nao. A saturacao acelera o efeito, mas o uso diario continuo de 3 a 5g tambem funciona muito bem.",
  },
  {
    question: "Pre-treino pode ser tomado a noite?",
    answer:
      "Depende da sua tolerancia a cafeina. Para treinos noturnos, vale optar por dose menor ou por produtos com perfil estimulante mais controlado.",
  },
  {
    question: "Vocês entregam para todo o Brasil?",
    answer:
      "Sim. O checkout calcula automaticamente as opcoes de entrega disponiveis para o CEP informado.",
  },
  {
    question: "Como funciona a politica de troca?",
    answer:
      "Produtos com avaria de transporte ou divergencia podem ser solicitados em nosso fluxo de trocas dentro do prazo informado na pagina de politica.",
  },
  {
    question: "Quais meios de pagamento sao aceitos?",
    answer:
      "A loja esta preparada para cartao, Pix e boleto, com interface ja pronta para gateways de pagamento futuros.",
  },
  {
    question: "Os produtos sao originais?",
    answer:
      "Toda a linha mockada da QUEROFIITTNESS foi estruturada como marca propria premium, com foco em confianca, rastreabilidade e padrao de laudo.",
  },
  {
    question: "Posso montar compra recorrente?",
    answer:
      "Sim. A experiencia de assinatura ja esta prevista na narrativa da loja e pode ser conectada a um backend de recorrencia.",
  },
  {
    question: "Quem tem intolerancia a lactose pode usar whey?",
    answer:
      "Depende do produto. O whey isolado costuma ser a melhor escolha para quem busca menor presenca de lactose.",
  },
  {
    question: "Como escolher o suplemento ideal para meu objetivo?",
    answer:
      "Use as categorias e os objetivos do catalogo como atalho. Ganho de massa, recuperacao, energia e emagrecimento ja foram mapeados na loja.",
  },
  {
    question: "Posso combinar creatina, whey e vitaminas?",
    answer:
      "Em geral sim, desde que respeitada a rotina individual. A pagina de produto foi desenhada para facilitar combinacoes complementares.",
  },
  {
    question: "Onde acompanho meu pedido?",
    answer:
      "A area de conta esta preparada para receber tracking e historico de compras assim que a autenticacao for integrada.",
  },
]

export default function FAQPage() {
  const [openIndex, setOpenIndex] = useState<number | null>(0)

  return (
    <div className="min-h-screen bg-qf-black pt-24 text-qf-white">
      <div className="container-qf py-12">
        <div className="mb-10 max-w-3xl">
          <p className="section-eyebrow mb-2">FAQ</p>
          <h1 className="font-poppins text-4xl font-black">
            Duvidas frequentes sobre compra, entrega e suplementacao
          </h1>
          <p className="mt-4 text-sm leading-7 text-qf-gray-400">
            Respostas claras para ajudar o cliente a comprar com seguranca e
            entender melhor como a loja esta estruturada.
          </p>
        </div>

        <div className="space-y-3">
          {faqs.map((item, index) => {
            const isOpen = openIndex === index
            return (
              <div key={item.question} className="border border-white/10 bg-white/[0.03]">
                <button
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                  className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
                >
                  <span className="font-poppins text-xl font-bold">{item.question}</span>
                  <ChevronDown
                    size={20}
                    className={`transition-transform ${isOpen ? "rotate-180 text-qf-lime" : "text-qf-gray-400"}`}
                  />
                </button>
                {isOpen && (
                  <div className="border-t border-white/10 px-6 py-5 text-sm leading-7 text-qf-gray-300">
                    {item.answer}
                  </div>
                )}
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}

