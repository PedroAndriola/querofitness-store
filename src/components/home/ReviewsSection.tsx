import { Star, Quote } from "lucide-react"

const REVIEWS = [
  {
    author: "Rafael Mendes",
    role: "Personal Trainer · São Paulo",
    rating: 5,
    comment:
      "O Whey Isolado é excepcional. Dissolve perfeitamente, sabor incrível e os resultados foram visíveis em 3 semanas. Recomendo para todos os meus alunos.",
    product: "Whey Isolado Pro",
    avatar: "RM",
  },
  {
    author: "Carla Souza",
    role: "Atleta de Crossfit · Rio de Janeiro",
    rating: 5,
    comment:
      "A creatina chegou rápido e o resultado no treino foi imediato. Meu PR no deadlift subiu 10kg em 1 mês. Qualidade top!",
    product: "Creatina Pure",
    avatar: "CS",
  },
  {
    author: "Pedro Almeida",
    role: "Estudante de Educação Física · BH",
    rating: 5,
    comment:
      "Melhor pré-treino que já tomei. Sem crash, energia duradoura e foco total. O sabor Red Bull é viciante!",
    product: "Nitro X Pre-Workout",
    avatar: "PA",
  },
  {
    author: "Ana Lima",
    role: "Nutricionista Esportiva · Curitiba",
    rating: 5,
    comment:
      "Como nutricionista, fico impressionada com a transparência dos rótulos. Produtos de qualidade real, sem apelar para marketing enganoso.",
    product: "Multivit Sport",
    avatar: "AL",
  },
  {
    author: "Lucas Torres",
    role: "Bodybuilder Natural · Porto Alegre",
    rating: 5,
    comment:
      "Compro há 2 anos e a consistência é o que me fidelizou. Nunca tive problema com embalagem ou qualidade do produto.",
    product: "Whey Isolado Pro",
    avatar: "LT",
  },
  {
    author: "Fernanda Costa",
    role: "Maratonista · Florianópolis",
    rating: 5,
    comment:
      "O termogênico me ajudou muito na preparação para a corrida. Perdi 4kg em 6 semanas mantendo a massa muscular.",
    product: "Thermo Burn",
    avatar: "FC",
  },
]

export function ReviewsSection() {
  return (
    <section className="py-24 bg-qf-gray-800/30">
      <div className="container-qf">
        <div className="text-center mb-12">
          <p className="section-eyebrow mb-3">Avaliações</p>
          <h2 className="section-title">
            O que a galera
            <br />
            <span className="gradient-text">está dizendo</span>
          </h2>
          <div className="flex items-center justify-center gap-2 mt-4">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star key={i} size={20} className="fill-amber-400 text-amber-400" />
            ))}
            <span className="text-qf-white font-bold ml-1">4.9</span>
            <span className="text-qf-gray-400 text-sm">· +12.000 avaliações verificadas</span>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {REVIEWS.map((review) => (
            <div
              key={review.author}
              className="card-dark p-6 space-y-4 hover:border-white/15 transition-all"
            >
              {/* Quote icon */}
              <Quote size={20} className="text-qf-lime/40" />

              {/* Stars */}
              <div className="flex gap-0.5">
                {Array.from({ length: review.rating }).map((_, i) => (
                  <Star key={i} size={13} className="fill-amber-400 text-amber-400" />
                ))}
              </div>

              {/* Comment */}
              <p className="text-qf-gray-400 text-sm leading-relaxed">"{review.comment}"</p>

              {/* Product */}
              <p className="text-xs text-qf-lime/70">Produto: {review.product}</p>

              {/* Author */}
              <div className="flex items-center gap-3 pt-2 border-t border-white/5">
                <div className="w-9 h-9 bg-qf-lime/20 rounded-full flex items-center justify-center text-qf-lime text-xs font-bold flex-shrink-0">
                  {review.avatar}
                </div>
                <div>
                  <p className="text-qf-white text-sm font-semibold">{review.author}</p>
                  <p className="text-qf-gray-400 text-xs">{review.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
