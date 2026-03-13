export default function PoliticaEntregaPage() {
  return (
    <div className="min-h-screen bg-qf-black pt-24 text-qf-white">
      <div className="container-qf max-w-4xl py-12">
        <p className="section-eyebrow mb-2">Politica de entrega</p>
        <h1 className="font-poppins text-4xl font-black">Envio, prazos e frete</h1>
        <div className="mt-8 space-y-8 text-sm leading-8 text-qf-gray-300">
          <section className="border border-white/10 bg-white/[0.03] p-8">
            <h2 className="font-poppins text-2xl font-bold text-qf-white">Prazos</h2>
            <p className="mt-3">
              Os prazos sao calculados no checkout conforme CEP, disponibilidade
              de estoque e modalidade escolhida. O objetivo desta pagina e
              estruturar a comunicacao de frete de forma profissional.
            </p>
          </section>
          <section className="border border-white/10 bg-white/[0.03] p-8">
            <h2 className="font-poppins text-2xl font-bold text-qf-white">Separacao e despacho</h2>
            <p className="mt-3">
              Pedidos aprovados em horario comercial entram no fluxo de
              separacao e expedicao em ate 1 dia util. Itens promocionais ou de
              alta demanda podem ter janela adicional previamente informada.
            </p>
          </section>
          <section className="border border-white/10 bg-white/[0.03] p-8">
            <h2 className="font-poppins text-2xl font-bold text-qf-white">Frete gratis</h2>
            <p className="mt-3">
              A regra de frete gratis pode variar por campanha, ticket medio e
              regiao. O front-end ja contempla essa comunicacao no carrinho e no
              checkout.
            </p>
          </section>
        </div>
      </div>
    </div>
  )
}

