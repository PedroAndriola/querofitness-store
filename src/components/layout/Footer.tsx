import Link from "next/link"
import {
  Facebook,
  Instagram,
  Mail,
  MapPin,
  Phone,
  Youtube,
  Zap,
} from "lucide-react"

const columns = [
  {
    title: "Loja",
    links: [
      { label: "Todos os produtos", href: "/loja" },
      { label: "Whey Protein", href: "/categoria/whey-protein" },
      { label: "Creatina", href: "/categoria/creatina" },
      { label: "Pre-Treino", href: "/categoria/pre-treino" },
      { label: "Vitaminas", href: "/categoria/vitaminas" },
      { label: "Acessorios", href: "/categoria/acessorios" },
    ],
  },
  {
    title: "Ajuda",
    links: [
      { label: "FAQ", href: "/faq" },
      { label: "Politica de entrega", href: "/politica-de-entrega" },
      { label: "Trocas e devolucoes", href: "/trocas-e-devolucoes" },
      { label: "Termos e privacidade", href: "/termos-e-privacidade" },
      { label: "Contato", href: "/contato" },
    ],
  },
  {
    title: "Empresa",
    links: [
      { label: "Sobre a marca", href: "/sobre" },
      { label: "Minha conta", href: "/conta" },
      { label: "Favoritos", href: "/favoritos" },
      { label: "Carrinho", href: "/carrinho" },
      { label: "Checkout", href: "/checkout" },
    ],
  },
]

export function Footer() {
  return (
    <footer className="mt-24 border-t border-white/10 bg-qf-black">
      <div className="container-qf grid gap-12 py-16 lg:grid-cols-[1.3fr_repeat(3,1fr)_1.1fr]">
        <div className="space-y-5">
          <Link href="/" className="flex w-fit items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center border border-qf-lime/30 bg-qf-lime text-qf-black">
              <Zap size={20} className="fill-qf-black text-qf-black" />
            </div>
            <div>
              <p className="font-poppins text-2xl font-black tracking-tight text-qf-white">
                QUEROFIITTNESS
              </p>
              <p className="text-xs uppercase tracking-[0.25em] text-qf-gray-400">
                Voce no seu melhor nivel.
              </p>
            </div>
          </Link>

          <p className="max-w-sm text-sm leading-6 text-qf-gray-400">
            Performance, saude e estetica em uma loja criada para quem quer
            comprar com confianca. Formula premium, visual forte e experiencia
            de marca com padrao de varejo real.
          </p>

          <div className="space-y-2 text-sm text-qf-gray-400">
            <a
              href="mailto:contato@querofiittness.com.br"
              className="flex items-center gap-2 transition-colors hover:text-qf-white"
            >
              <Mail size={16} className="text-qf-lime" />
              contato@querofiittness.com.br
            </a>
            <a
              href="tel:+551140028922"
              className="flex items-center gap-2 transition-colors hover:text-qf-white"
            >
              <Phone size={16} className="text-qf-lime" />
              (11) 4002-8922
            </a>
            <p className="flex items-center gap-2">
              <MapPin size={16} className="text-qf-lime" />
              Rua das Palmeiras, 1500 - Sao Paulo/SP
            </p>
          </div>

          <div className="flex gap-3">
            {[Instagram, Facebook, Youtube].map((Icon, index) => (
              <a
                key={index}
                href="#"
                aria-label="Rede social"
                className="flex h-10 w-10 items-center justify-center border border-white/10 text-qf-gray-400 transition-colors hover:border-qf-lime hover:text-qf-lime"
              >
                <Icon size={18} />
              </a>
            ))}
          </div>
        </div>

        {columns.map((column) => (
          <div key={column.title}>
            <h3 className="mb-4 font-poppins text-sm font-bold uppercase tracking-[0.2em] text-qf-white">
              {column.title}
            </h3>
            <ul className="space-y-3">
              {column.links.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-qf-gray-400 transition-colors hover:text-qf-lime"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}

        <div className="space-y-4">
          <h3 className="font-poppins text-sm font-bold uppercase tracking-[0.2em] text-qf-white">
            Newsletter
          </h3>
          <p className="text-sm leading-6 text-qf-gray-400">
            Receba campanhas, lancamentos e condicoes exclusivas no seu e-mail.
          </p>
          <form className="space-y-3">
            <input
              type="email"
              placeholder="Seu melhor e-mail"
              className="input-dark"
            />
            <button type="submit" className="btn-primary w-full justify-center">
              Quero receber ofertas
            </button>
          </form>
          <p className="text-xs leading-5 text-qf-gray-400">
            Ao se cadastrar, voce concorda com nossa politica de privacidade.
          </p>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-qf flex flex-col gap-4 py-6 text-xs text-qf-gray-400 lg:flex-row lg:items-center lg:justify-between">
          <div className="space-y-1">
            <p>© 2026 QUEROFIITTNESS. Todos os direitos reservados.</p>
            <p>QUEROFIITTNESS SUPLEMENTOS LTDA - CNPJ: 12.345.678/0001-90</p>
            <p>Rua das Palmeiras, 1500 - Sao Paulo/SP - CEP 01234-567</p>
          </div>
          <div className="flex flex-wrap gap-2">
            {["Visa", "Mastercard", "Pix", "Boleto"].map((method) => (
              <span
                key={method}
                className="border border-white/10 px-3 py-1 text-qf-white"
              >
                {method}
              </span>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}

