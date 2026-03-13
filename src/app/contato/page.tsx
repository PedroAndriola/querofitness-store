import { Clock3, Mail, MapPin, Phone } from "lucide-react"

export default function ContatoPage() {
  return (
    <div className="min-h-screen bg-qf-black pt-24 text-qf-white">
      <div className="container-qf py-12">
        <div className="mb-10 max-w-3xl">
          <p className="section-eyebrow mb-2">Contato</p>
          <h1 className="font-poppins text-4xl font-black">
            Fale com a equipe QUEROFIITTNESS
          </h1>
          <p className="mt-4 text-sm leading-7 text-qf-gray-400">
            Atendimento comercial, suporte de pedido e parcerias de marca em um
            canal com visual profissional e pronto para integrar formularios reais.
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
          <form className="space-y-4 border border-white/10 bg-white/[0.03] p-8">
            <div className="grid gap-4 md:grid-cols-2">
              <input className="input-dark" placeholder="Nome completo" />
              <input className="input-dark" placeholder="Telefone" />
            </div>
            <div className="grid gap-4 md:grid-cols-2">
              <input className="input-dark" placeholder="E-mail" />
              <select className="input-dark">
                <option>Assunto</option>
                <option>Duvida sobre pedido</option>
                <option>Suporte comercial</option>
                <option>Parceria</option>
              </select>
            </div>
            <textarea
              className="input-dark min-h-40"
              placeholder="Escreva sua mensagem"
            />
            <button type="submit" className="btn-primary">
              Enviar mensagem
            </button>
          </form>

          <div className="space-y-4">
            {[
              { icon: Mail, title: "E-mail", value: "contato@querofiittness.com.br" },
              { icon: Phone, title: "Telefone", value: "(11) 4002-8922" },
              { icon: MapPin, title: "Endereco", value: "Rua das Palmeiras, 1500 - Sao Paulo/SP" },
              { icon: Clock3, title: "Atendimento", value: "Seg a Sex, das 9h as 18h" },
            ].map(({ icon: Icon, title, value }) => (
              <div key={title} className="border border-white/10 bg-white/[0.03] p-6">
                <div className="mb-3 flex h-11 w-11 items-center justify-center border border-qf-lime/30 text-qf-lime">
                  <Icon size={18} />
                </div>
                <p className="text-xs uppercase tracking-[0.2em] text-qf-gray-400">{title}</p>
                <p className="mt-2 font-poppins text-2xl font-bold">{value}</p>
              </div>
            ))}
            <div className="flex min-h-56 items-center justify-center border border-dashed border-white/15 bg-white/[0.02] p-6 text-center text-sm leading-7 text-qf-gray-400">
              Bloco reservado para mapa, pickup point ou showroom da marca.
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

