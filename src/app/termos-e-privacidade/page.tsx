export default function TermosPrivacidadePage() {
  return (
    <div className="min-h-screen bg-qf-black pt-24 text-qf-white">
      <div className="container-qf max-w-4xl py-12">
        <p className="section-eyebrow mb-2">Termos e privacidade</p>
        <h1 className="font-poppins text-4xl font-black">
          Transparencia juridica e operacional
        </h1>
        <div className="mt-8 space-y-6">
          {[
            "Uso da plataforma e navegacao",
            "Tratamento de dados pessoais e comunicacoes",
            "Politica de cookies e analytics",
            "Direitos do consumidor e canais de contato",
          ].map((title) => (
            <section key={title} className="border border-white/10 bg-white/[0.03] p-8">
              <h2 className="font-poppins text-2xl font-bold">{title}</h2>
              <p className="mt-3 text-sm leading-8 text-qf-gray-300">
                Esta pagina foi estruturada para receber o conteudo juridico real
                da operacao. O layout sustenta textos longos com boa legibilidade
                e hierarquia, pronto para publicacao institucional.
              </p>
            </section>
          ))}
        </div>
      </div>
    </div>
  )
}

