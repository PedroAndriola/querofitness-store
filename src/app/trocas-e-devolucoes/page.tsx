export default function TrocasDevolucoesPage() {
  return (
    <div className="min-h-screen bg-qf-black pt-24 text-qf-white">
      <div className="container-qf max-w-4xl py-12">
        <p className="section-eyebrow mb-2">Trocas e devolucoes</p>
        <h1 className="font-poppins text-4xl font-black">Fluxo claro e confiavel</h1>
        <div className="mt-8 grid gap-6">
          {[
            {
              title: "Produto com avaria",
              body: "Solicitacoes devem ser registradas com fotos da embalagem e do item em ate 7 dias corridos apos o recebimento.",
            },
            {
              title: "Direito de arrependimento",
              body: "Compras online podem seguir a politica legal aplicavel, desde que o item esteja sem uso e em condicoes adequadas de retorno.",
            },
            {
              title: "Analise e reembolso",
              body: "A area operacional pode analisar o caso e seguir com estorno, vale-compra ou reenvio conforme a ocorrencia.",
            },
          ].map((section) => (
            <section key={section.title} className="border border-white/10 bg-white/[0.03] p-8">
              <h2 className="font-poppins text-2xl font-bold">{section.title}</h2>
              <p className="mt-3 text-sm leading-8 text-qf-gray-300">{section.body}</p>
            </section>
          ))}
        </div>
      </div>
    </div>
  )
}

