import Link from "next/link"
import { Award, FlaskConical, HeartPulse, ShieldCheck, Users } from "lucide-react"

const values = [
  {
    icon: FlaskConical,
    title: "Ciencia aplicada",
    description:
      "Formula desenvolvida com base em estudos de performance, recuperacao e saude metabolica.",
  },
  {
    icon: ShieldCheck,
    title: "Confianca de ponta a ponta",
    description:
      "Lotes rastreaveis, selecao criteriosa de materias-primas e experiencia de compra segura.",
  },
  {
    icon: HeartPulse,
    title: "Lifestyle real",
    description:
      "Uma marca criada para quem busca resultado sem abrir mao de rotina, consistencia e identidade.",
  },
]

const stats = [
  "5+ anos em desenvolvimento de produto",
  "50 mil+ clientes atendidos",
  "12 linhas para objetivos reais",
  "99% de satisfacao nos pos-venda internos",
]

export default function SobrePage() {
  return (
    <div className="min-h-screen bg-qf-black pt-24 text-qf-white">
      <section className="border-b border-white/10 bg-[radial-gradient(circle_at_top,_rgba(194,245,66,0.16),_transparent_38%)]">
        <div className="container-qf grid gap-10 py-20 lg:grid-cols-[1.2fr_0.8fr] lg:items-end">
          <div className="space-y-6">
            <p className="section-eyebrow">Sobre a marca</p>
            <h1 className="max-w-4xl font-poppins text-5xl font-black tracking-tight sm:text-6xl">
              QUEROFIITTNESS nasceu para fazer o e-commerce fitness parecer marca grande.
            </h1>
            <p className="max-w-2xl text-lg leading-8 text-qf-gray-400">
              Somos uma marca premium orientada por performance, saude e
              confianca. A proposta une ciencia, visual forte e uma experiencia
              de compra desenhada para converter como varejo real.
            </p>
            <Link href="/loja" className="btn-primary">
              Conhecer a loja
            </Link>
          </div>
          <div className="border border-white/10 bg-white/5 p-8">
            <p className="text-sm uppercase tracking-[0.2em] text-qf-gray-400">
              Slogan
            </p>
            <p className="mt-4 font-poppins text-3xl font-black">
              Voce no seu melhor nivel.
            </p>
          </div>
        </div>
      </section>

      <section className="container-qf py-16">
        <div className="grid gap-6 lg:grid-cols-3">
          {values.map(({ icon: Icon, title, description }) => (
            <article key={title} className="border border-white/10 bg-white/5 p-8">
              <div className="mb-5 flex h-12 w-12 items-center justify-center bg-qf-lime text-qf-black">
                <Icon size={20} />
              </div>
              <h2 className="font-poppins text-2xl font-bold">{title}</h2>
              <p className="mt-3 text-sm leading-7 text-qf-gray-400">
                {description}
              </p>
            </article>
          ))}
        </div>
      </section>

      <section className="border-y border-white/10 bg-white/[0.03]">
        <div className="container-qf grid gap-10 py-16 lg:grid-cols-2">
          <div>
            <p className="section-eyebrow mb-4">Nossa historia</p>
            <h2 className="font-poppins text-4xl font-black">
              Nascemos para quem nao aceita o segundo lugar.
            </h2>
          </div>
          <div className="space-y-6 text-sm leading-7 text-qf-gray-300">
            <p>
              A QUEROFIITTNESS foi pensada como uma marca de suplementos e
              lifestyle com cara de varejo premium desde o primeiro contato. O
              foco nao foi criar so uma linha de produtos, mas uma presenca
              forte o suficiente para transmitir aspiracao e confianca.
            </p>
            <p>
              Nossa visao combina design sofisticado, experiencia digital limpa
              e narrativa comercial madura. Cada categoria, banner e bloco
              editorial foi desenhado para comunicar performance e credibilidade.
            </p>
            <p>
              O resultado e uma estrutura pronta para crescer: catalogo,
              produto, carrinho, checkout, paginas institucionais e uma base
              preparada para futura integracao com API e operacao real.
            </p>
          </div>
        </div>
      </section>

      <section className="container-qf py-16">
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {stats.map((item) => (
            <div key={item} className="border border-white/10 p-6">
              <p className="font-poppins text-2xl font-black">{item}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="container-qf pb-20">
        <div className="grid gap-6 lg:grid-cols-3">
          {[
            { name: "Marina Costa", role: "Direcao de Marca", icon: Award },
            { name: "Victor Nogueira", role: "Pesquisa e Produto", icon: FlaskConical },
            { name: "Isabela Rocha", role: "Experiencia do Cliente", icon: Users },
          ].map(({ name, role, icon: Icon }) => (
            <article key={name} className="border border-white/10 bg-white/5 p-8">
              <div className="mb-4 flex h-12 w-12 items-center justify-center border border-qf-lime/30 text-qf-lime">
                <Icon size={20} />
              </div>
              <h3 className="font-poppins text-2xl font-bold">{name}</h3>
              <p className="mt-2 text-sm uppercase tracking-[0.18em] text-qf-gray-400">
                {role}
              </p>
            </article>
          ))}
        </div>
      </section>
    </div>
  )
}

