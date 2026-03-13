import { Product } from "@/types"

export const products: Product[] = [
  {
    id: "qf-001",
    slug: "whey-pro-performance-chocolate",
    name: "Whey Pro Performance",
    brand: "QUEROFIITTNESS",
    shortDescription: "Whey concentrado de alta qualidade com 24g de proteína por dose.",
    description:
      "O Whey Pro Performance é a escolha dos atletas que exigem o máximo de seus suplementos. Formulado com whey concentrado de grau farmacêutico, entrega 24g de proteína de alto valor biológico por dose, com perfil completo de aminoácidos essenciais e BCAAs.\n\nSua fórmula avançada inclui enzimas digestivas para melhor absorção e menos desconforto gastrointestinal. Com uma textura cremosa e sabores irresistíveis, se torna um prazer diário na sua rotina de treino.\n\nIdeal para consumo pós-treino para maximizar a recuperação muscular ou como complemento proteico em qualquer momento do dia. Disponível em três sabores desenvolvidos por especialistas em nutrição esportiva.",
    category: "whey-protein",
    objectives: ["ganho-de-massa", "recuperacao"],
    tags: ["proteina", "whey", "massa muscular", "recuperacao", "pos-treino"],
    images: [
      "https://images.unsplash.com/photo-1593095948071-474c5cc2989d?w=800&q=80",
      "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80",
      "https://images.unsplash.com/photo-1571731956672-f2b94d7dd0cb?w=800&q=80",
    ],
    variants: [
      { id: "qf-001-choc-900", flavor: "Chocolate Intenso", size: "900g", sku: "QF001-CHOC-900", stock: 45 },
      { id: "qf-001-bau-900", flavor: "Baunilha Premium", size: "900g", sku: "QF001-BAU-900", stock: 32 },
      { id: "qf-001-mor-900", flavor: "Morango Silvestre", size: "900g", sku: "QF001-MOR-900", stock: 28 },
    ],
    price: 129.90,
    oldPrice: 169.90,
    installments: { count: 10, value: 12.99 },
    rating: 4.8,
    reviewCount: 847,
    isBestSeller: true,
    isOnSale: true,
    freeShipping: false,
    benefits: [
      "24g de proteína por dose",
      "Perfil completo de BCAAs e EAAs",
      "Enzimas digestivas para melhor absorção",
      "Sem adição de açúcar",
    ],
    nutritionFacts: {
      "Porção": "35g (1 scoop)",
      "Calorias": "130 kcal",
      "Proteínas": "24g",
      "Carboidratos": "5g",
      "Gorduras totais": "2g",
      "Sódio": "120mg",
    },
    ingredients:
      "Concentrado proteico de soro de leite, cacau em pó, sucralose, lecitina de soja, complexo enzimático (protease, lactase).",
    howToUse:
      "Misture 1 scoop (35g) em 200-250ml de água gelada ou leite desnatado. Consuma preferencialmente após o treino ou entre as refeições. Agite bem antes de servir.",
    reviews: [
      { id: "r1", author: "Lucas M.", rating: 5, comment: "Melhor whey que já tomei! Dissolve perfeitamente e o sabor de chocolate é incrível. Resultados visíveis em 30 dias.", date: "2024-03-15", verified: true },
      { id: "r2", author: "Fernanda S.", rating: 5, comment: "Excelente produto. Sem graxa no estômago, sabor leve e cremoso. Recomendo demais!", date: "2024-02-28", verified: true },
      { id: "r3", author: "Rafael T.", rating: 4, comment: "Muito bom! Proteína de qualidade e entrega rápida. Só achei que poderia ter mais sabores.", date: "2024-01-20", verified: true },
    ],
    featured: true,
  },
  {
    id: "qf-002",
    slug: "whey-isolado-zero-chocolate",
    name: "Whey Isolado Zero",
    brand: "QUEROFIITTNESS",
    shortDescription: "Proteína isolada ultrapura: zero lactose, zero glúten, zero gordura.",
    description:
      "O Whey Isolado Zero representa o ápice da tecnologia de processamento proteico. Com 27g de proteína isolada por dose e virtualmente zero gordura, zero carboidratos e zero lactose, é a escolha perfeita para quem busca resultados de elite.\n\nProcessado por microfiltração a frio para preservar todas as frações bioativas do whey, mantendo imunoglobulinas, lactoferrina e beta-glucanas intactas. Ideal para definição muscular, corte e quem tem intolerância à lactose.\n\nSua textura premium e sabores sofisticados fazem do Isolado Zero um prazer mesmo durante as fases mais rígidas de dieta.",
    category: "whey-protein",
    objectives: ["ganho-de-massa", "emagrecimento", "recuperacao"],
    tags: ["isolado", "zero lactose", "definicao", "premium", "sem gluten"],
    images: [
      "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80",
      "https://images.unsplash.com/photo-1593095948071-474c5cc2989d?w=800&q=80",
    ],
    variants: [
      { id: "qf-002-choc-900", flavor: "Chocolate", size: "900g", sku: "QF002-CHOC-900", stock: 22 },
      { id: "qf-002-nat-900", flavor: "Natural", size: "900g", sku: "QF002-NAT-900", stock: 15 },
      { id: "qf-002-cap-900", flavor: "Cappuccino", size: "900g", sku: "QF002-CAP-900", stock: 18 },
    ],
    price: 179.90,
    oldPrice: 219.90,
    installments: { count: 10, value: 17.99 },
    rating: 4.9,
    reviewCount: 312,
    isNew: true,
    isOnSale: true,
    freeShipping: false,
    benefits: [
      "27g de proteína isolada por dose",
      "Zero lactose e zero glúten",
      "Menos de 1g de gordura por porção",
      "Microfiltrado a frio",
    ],
    nutritionFacts: {
      "Porção": "33g (1 scoop)",
      "Calorias": "120 kcal",
      "Proteínas": "27g",
      "Carboidratos": "1g",
      "Gorduras totais": "0,5g",
      "Sódio": "95mg",
    },
    ingredients: "Isolado proteico de soro de leite (WPI), cacau alcalino, sucralose, lecitina de girassol.",
    howToUse: "Misture 1 scoop (33g) em 200ml de água gelada. Consuma pós-treino ou conforme orientação nutricional.",
    reviews: [
      { id: "r4", author: "Camila R.", rating: 5, comment: "Produto incrível! Finalmente um isolado que realmente não tem lactose. Zero desconforto digestivo.", date: "2024-04-01", verified: true },
      { id: "r5", author: "Bruno L.", rating: 5, comment: "Qualidade premium. O sabor cappuccino é perfeito. Vale cada centavo.", date: "2024-03-20", verified: true },
    ],
    featured: true,
  },
  {
    id: "qf-003",
    slug: "creatina-monohidratada-300g",
    name: "Creatina Monohidratada Pura",
    brand: "QUEROFIITTNESS",
    shortDescription: "Creatina monohidratada micronizada para máxima absorção e resultados.",
    description:
      "A Creatina Monohidratada Pura da QUEROFIITTNESS é produzida com o mais alto padrão de pureza, garantindo 100% de creatina sem excipientes ou fillers. Micronizada para partículas ultrafinas, oferece dissolução perfeita e absorção maximizada.\n\nCom vasta evidência científica, a creatina monohidratada é o suplemento mais estudado e eficaz para aumento de força, potência e volume muscular. Adequada para todos os esportes que exigem explosão e resistência.\n\nCertificada pelo nosso laboratório parceiro e com laudo de pureza disponível em cada lote.",
    category: "creatina",
    objectives: ["ganho-de-massa", "performance", "energia-e-foco"],
    tags: ["creatina", "forca", "explosao", "volume", "pre-treino"],
    images: [
      "https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=800&q=80",
      "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=800&q=80",
    ],
    variants: [
      { id: "qf-003-nat-300", flavor: "Sem sabor", size: "300g", sku: "QF003-NAT-300", stock: 120 },
      { id: "qf-003-nat-500", flavor: "Sem sabor", size: "500g", sku: "QF003-NAT-500", stock: 65 },
    ],
    price: 59.90,
    oldPrice: 79.90,
    installments: { count: 6, value: 9.98 },
    rating: 4.7,
    reviewCount: 1203,
    isBestSeller: true,
    isOnSale: true,
    freeShipping: false,
    benefits: [
      "100% creatina monohidratada pura",
      "Micronizada para absorção otimizada",
      "Sem glúten e sem lactose",
      "Laudo de pureza em cada lote",
    ],
    nutritionFacts: {
      "Porção": "3g",
      "Calorias": "0 kcal",
      "Creatina monohidratada": "3g",
    },
    ingredients: "Creatina monohidratada micronizada (100%).",
    howToUse:
      "Consumir 3-5g por dia. Fase de saturação (opcional): 20g/dia divididos em 4 doses por 5-7 dias. Fase de manutenção: 3-5g/dia. Misturar em água, suco ou com seu whey.",
    reviews: [
      { id: "r6", author: "Thiago A.", rating: 5, comment: "Melhor custo-benefício do mercado. Dissolve bem e dá resultado. Estou no 3º mês e não troco.", date: "2024-04-10", verified: true },
      { id: "r7", author: "Marcos V.", rating: 5, comment: "Creatina pura de verdade. Já notei diferença na força em 2 semanas.", date: "2024-03-05", verified: true },
      { id: "r8", author: "Patricia N.", rating: 4, comment: "Ótima creatina, dissolve bem. Recomendo para quem está iniciando também.", date: "2024-02-15", verified: true },
    ],
    featured: true,
  },
  {
    id: "qf-004",
    slug: "pre-treino-force-x-fruit-punch",
    name: "Pré-Treino Force X",
    brand: "QUEROFIITTNESS",
    shortDescription: "Energia explosiva, foco total e pump intenso para seus treinos.",
    description:
      "O Force X é o pré-treino desenvolvido para atletas que não aceitam treinos mediocres. Com uma fórmula completa e transparente, cada dose entrega energia sustentada, foco mental afiado e pump muscular intenso.\n\nSua matriz de ingredientes ativos inclui cafeína anidra, beta-alanina, citrulina malato e L-arginina em doses clínicas. Sem ingredientes proprietários: você sabe exatamente o que está consumindo e em qual quantidade.\n\nEfeito colateral do sucesso: formigamento leve característico da beta-alanina e treinos que as pessoas vão perguntar o que você está usando.",
    category: "pre-treino",
    objectives: ["energia-e-foco", "performance", "ganho-de-massa"],
    tags: ["pre-treino", "energia", "foco", "pump", "cafeina"],
    images: [
      "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=800&q=80",
      "https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=800&q=80",
    ],
    variants: [
      { id: "qf-004-fp-300", flavor: "Fruit Punch", size: "300g", sku: "QF004-FP-300", stock: 38 },
      { id: "qf-004-lim-300", flavor: "Limão Siciliano", size: "300g", sku: "QF004-LIM-300", stock: 25 },
      { id: "qf-004-mel-300", flavor: "Melancia", size: "300g", sku: "QF004-MEL-300", stock: 20 },
    ],
    price: 99.90,
    oldPrice: 129.90,
    installments: { count: 10, value: 9.99 },
    rating: 4.6,
    reviewCount: 589,
    isNew: true,
    isOnSale: true,
    freeShipping: false,
    benefits: [
      "200mg de cafeína anidra por dose",
      "6g de citrulina malato para pump",
      "3,2g de beta-alanina",
      "Fórmula 100% transparente",
    ],
    nutritionFacts: {
      "Porção": "10g (1 scoop)",
      "Calorias": "15 kcal",
      "Cafeína anidra": "200mg",
      "Citrulina Malato": "6g",
      "Beta-alanina": "3,2g",
      "L-Arginina": "2g",
    },
    ingredients:
      "Citrulina malato, beta-alanina, L-arginina, cafeína anidra, taurina, extrato de beterraba, vitamina B6, sucralose.",
    howToUse: "Misture 1 scoop (10g) em 300ml de água gelada. Consumir 20-30 minutos antes do treino. Não exceder 1 dose por dia.",
    reviews: [
      { id: "r9", author: "Diego C.", rating: 5, comment: "Melhor pré-treino que já experimentei! Pump incrível e energia que dura o treino todo.", date: "2024-04-08", verified: true },
      { id: "r10", author: "Ana P.", rating: 4, comment: "Muito bom! Sabor fruit punch delicioso. O formigamento assusta no começo mas é normal.", date: "2024-03-22", verified: true },
    ],
  },
  {
    id: "qf-005",
    slug: "multivitaminico-daily-essential",
    name: "Multivitamínico Daily Essential",
    brand: "QUEROFIITTNESS",
    shortDescription: "Complexo completo de vitaminas e minerais para saúde e performance.",
    description:
      "O Daily Essential é o multivitamínico desenvolvido especificamente para atletas e praticantes de atividades físicas intensas. Com 23 vitaminas e minerais em doses otimizadas, preenche todas as lacunas nutricionais da dieta fitness.\n\nFormulado com formas bioativas de vitaminas (metilfolato em vez de ácido fólico, metilcobalamina em vez de cianocobalamina) para absorção superior. Adicionado de zinco, magnésio e vitamina D3 em doses relevantes para a saúde hormonal e imunidade.\n\nTomado diariamente, garante que nenhuma deficiência nutricional limite seus resultados.",
    category: "vitaminas",
    objectives: ["saude-e-imunidade", "performance", "recuperacao"],
    tags: ["vitaminas", "minerais", "saude", "imunidade", "diario"],
    images: [
      "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=800&q=80",
      "https://images.unsplash.com/photo-1471864190281-a93a3070b6de?w=800&q=80",
    ],
    variants: [
      { id: "qf-005-60", flavor: "Sem sabor", size: "60 cápsulas", sku: "QF005-60", stock: 88 },
      { id: "qf-005-120", flavor: "Sem sabor", size: "120 cápsulas", sku: "QF005-120", stock: 52 },
    ],
    price: 49.90,
    oldPrice: 64.90,
    installments: { count: 6, value: 8.32 },
    rating: 4.5,
    reviewCount: 423,
    freeShipping: false,
    benefits: [
      "23 vitaminas e minerais",
      "Vitaminas em formas bioativas",
      "Vitamina D3 + K2 para saúde óssea",
      "Suporte à imunidade e energia",
    ],
    nutritionFacts: {
      "Porção": "2 cápsulas",
      "Vitamina C": "500mg",
      "Vitamina D3": "2000 UI",
      "Zinco": "15mg",
      "Magnésio": "200mg",
      "Vitamina B12": "500mcg",
    },
    ingredients: "Vitamina C, Vitamina D3, Vitamina E, Complexo B, Zinco quelato, Magnésio quelato, Selênio, Ferro quelato.",
    howToUse: "Tomar 2 cápsulas ao dia com uma refeição. Não exceder a dose recomendada.",
    reviews: [
      { id: "r11", author: "Juliana F.", rating: 5, comment: "Ótimo multivitamínico! Percebi mais disposição e minha imunidade melhorou muito.", date: "2024-03-18", verified: true },
      { id: "r12", author: "Carlos E.", rating: 4, comment: "Qualidade excelente. Gosto que usa formas bioativas. Diferencial importante.", date: "2024-02-10", verified: true },
    ],
  },
  {
    id: "qf-006",
    slug: "colageno-hidrolisado-400g",
    name: "Colágeno Hidrolisado Verisol",
    brand: "QUEROFIITTNESS",
    shortDescription: "Colágeno Verisol certificado para articulações, pele e performance.",
    description:
      "O Colágeno Hidrolisado Verisol da QUEROFIITTNESS utiliza o peptídeo de colágeno bioativo mais estudado do mundo. Com evidências clínicas robustas, o Verisol demonstrou redução de rugas, melhora da elasticidade da pele e fortalecimento de unhas e articulações.\n\nParticularmente importante para atletas, o colágeno suporta a saúde de tendões, ligamentos e cartilagens, reduzindo o risco de lesões e acelerando a recuperação. Combinado com vitamina C, maximiza a síntese de colágeno endógeno.\n\nDisponível em sabores naturais agradáveis, pode ser adicionado em sucos, smoothies ou até no café.",
    category: "vitaminas",
    objectives: ["recuperacao", "saude-e-imunidade"],
    tags: ["colageno", "articulacoes", "pele", "anti-aging", "tendoes"],
    images: [
      "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=800&q=80",
    ],
    variants: [
      { id: "qf-006-nat-400", flavor: "Natural", size: "400g", sku: "QF006-NAT-400", stock: 42 },
      { id: "qf-006-lim-400", flavor: "Limão", size: "400g", sku: "QF006-LIM-400", stock: 35 },
      { id: "qf-006-mor-400", flavor: "Morango", size: "400g", sku: "QF006-MOR-400", stock: 28 },
    ],
    price: 79.90,
    oldPrice: 99.90,
    installments: { count: 8, value: 9.99 },
    rating: 4.6,
    reviewCount: 267,
    isOnSale: true,
    benefits: [
      "Peptídeos Verisol bioativos certificados",
      "Suporte a articulações e tendões",
      "Melhora elasticidade da pele",
      "Com vitamina C para síntese otimizada",
    ],
    nutritionFacts: {
      "Porção": "10g (1 colher)",
      "Calorias": "38 kcal",
      "Colágeno hidrolisado Verisol": "10g",
      "Vitamina C": "60mg",
    },
    ingredients: "Colágeno hidrolisado Verisol, vitamina C, acidulante ácido cítrico, aroma natural.",
    howToUse: "Dissolva 1 colher (10g) em água, suco ou vitamina. Consumir 1 a 2 vezes ao dia, preferencialmente em jejum.",
    reviews: [
      { id: "r13", author: "Beatriz M.", rating: 5, comment: "Minha pele está muito mais firme e minhas unhas pararam de quebrar. Produto incrível!", date: "2024-04-05", verified: true },
    ],
  },
  {
    id: "qf-007",
    slug: "termogenico-thermo-fire-60caps",
    name: "Termogênico Thermo Fire",
    brand: "QUEROFIITTNESS",
    shortDescription: "Termogênico avançado para acelerar o metabolismo e a queima de gordura.",
    description:
      "O Thermo Fire é o termogênico desenvolvido pela QUEROFIITTNESS para quem está sério na fase de definição. Com uma matriz termogênica poderosa incluindo extrato de pimenta caiena, extrato de chá verde, cafeína e L-carnitina, potencializa a oxidação de gordura de forma segura e eficaz.\n\nSua fórmula foi cuidadosamente balanceada para oferecer energia limpa sem o nervosismo excessivo de termogênicos mais agressivos. Combinado com dieta adequada e exercícios, acelera os resultados na fase de emagrecimento.\n\nCertificado e testado para atletas, sem substâncias proibidas nas listas WADA/ABCD.",
    category: "emagrecimento",
    objectives: ["emagrecimento", "energia-e-foco"],
    tags: ["termogenico", "queima gordura", "metabolismo", "definicao", "carnitina"],
    images: [
      "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=800&q=80",
    ],
    variants: [
      { id: "qf-007-60", flavor: "Sem sabor", size: "60 cápsulas", sku: "QF007-60", stock: 55 },
    ],
    price: 89.90,
    oldPrice: 109.90,
    installments: { count: 9, value: 9.99 },
    rating: 4.4,
    reviewCount: 345,
    isOnSale: true,
    benefits: [
      "Acelera o metabolismo basal",
      "Aumenta a oxidação de gordura",
      "Energia sustentada sem jitters",
      "Certificado sem substâncias proibidas",
    ],
    nutritionFacts: {
      "Porção": "2 cápsulas",
      "Cafeína": "150mg",
      "Extrato de chá verde": "300mg",
      "L-Carnitina": "500mg",
      "Extrato de pimenta caiena": "100mg",
    },
    ingredients: "Extrato de chá verde, L-carnitina tartarato, cafeína anidra, extrato de pimenta caiena, niacina, cromo picolinato.",
    howToUse: "Tomar 2 cápsulas antes do café da manhã e 1 cápsula antes do almoço. Não consumir após as 16h. Não exceder 3 cápsulas ao dia.",
    reviews: [
      { id: "r14", author: "Amanda C.", rating: 4, comment: "Bom termogênico! Perdi 3kg em 1 mês junto com dieta e treino. Sem efeitos colaterais indesejados.", date: "2024-03-28", verified: true },
      { id: "r15", author: "Ricardo B.", rating: 5, comment: "Excelente! Energia boa durante o dia e sem insônia. Recomendo muito.", date: "2024-02-20", verified: true },
    ],
  },
  {
    id: "qf-008",
    slug: "glutamina-recovery-300g",
    name: "Glutamina Recovery",
    brand: "QUEROFIITTNESS",
    shortDescription: "L-Glutamina pura para recuperação muscular e suporte imunológico.",
    description:
      "A Glutamina Recovery da QUEROFIITTNESS fornece L-glutamina pura de grau farmacêutico para suportar a recuperação muscular acelerada e fortalecer o sistema imunológico — frequentemente comprometido em atletas de alta performance.\n\nO aminoácido mais abundante no músculo esquelético, a glutamina é crítica para a síntese proteica, saúde intestinal e função imune. Durante treinos intensos, os níveis de glutamina caem drasticamente, tornando a suplementação essencial.\n\nSem sabor adicional, dissolve facilmente e pode ser combinada com qualquer outro suplemento.",
    category: "aminoacidos",
    objectives: ["recuperacao", "saude-e-imunidade"],
    tags: ["glutamina", "recuperacao", "imunidade", "intestino", "aminoacido"],
    images: [
      "https://images.unsplash.com/photo-1571731956672-f2b94d7dd0cb?w=800&q=80",
    ],
    variants: [
      { id: "qf-008-300", flavor: "Sem sabor", size: "300g", sku: "QF008-300", stock: 70 },
    ],
    price: 44.90,
    oldPrice: 59.90,
    installments: { count: 5, value: 8.98 },
    rating: 4.5,
    reviewCount: 198,
    isOnSale: true,
    benefits: [
      "5g de L-glutamina por dose",
      "Acelera recuperação muscular",
      "Fortalece o sistema imunológico",
      "Suporte à saúde intestinal",
    ],
    nutritionFacts: {
      "Porção": "5g",
      "L-Glutamina": "5g",
    },
    ingredients: "L-Glutamina (100%).",
    howToUse: "Consumir 5g após o treino e/ou antes de dormir. Misturar em água, suco ou shake proteico.",
    reviews: [
      { id: "r16", author: "Pedro H.", rating: 5, comment: "Recuperação visivelmente melhor. Menos dor muscular nos dias seguintes aos treinos pesados.", date: "2024-04-02", verified: true },
    ],
  },
  {
    id: "qf-009",
    slug: "omega-3-fish-oil-120caps",
    name: "Ômega-3 Fish Oil Premium",
    brand: "QUEROFIITTNESS",
    shortDescription: "Óleo de peixe purificado com alta concentração de EPA e DHA.",
    description:
      "O Ômega-3 Fish Oil Premium utiliza óleo de peixe de águas profundas, purificado por destilação molecular para garantir ausência de metais pesados e contaminantes. Com alta concentração de EPA (600mg) e DHA (400mg) por porção, oferece benefícios cardiovasculares, anti-inflamatórios e cognitivos comprovados.\n\nPara atletas, o ômega-3 é fundamental para reduzir a inflamação muscular pós-treino, melhorar a composição corporal, suportar a saúde articular e otimizar o metabolismo de gorduras.\n\nSem gosto residual de peixe graças ao processo de purificação avançado e encapsulamento com revestimento entérico.",
    category: "vitaminas",
    objectives: ["saude-e-imunidade", "recuperacao"],
    tags: ["omega-3", "EPA", "DHA", "coracão", "anti-inflamatorio"],
    images: [
      "https://images.unsplash.com/photo-1471864190281-a93a3070b6de?w=800&q=80",
    ],
    variants: [
      { id: "qf-009-120", flavor: "Sem sabor", size: "120 cápsulas", sku: "QF009-120", stock: 95 },
      { id: "qf-009-240", flavor: "Sem sabor", size: "240 cápsulas", sku: "QF009-240", stock: 45 },
    ],
    price: 39.90,
    oldPrice: 54.90,
    installments: { count: 4, value: 9.98 },
    rating: 4.7,
    reviewCount: 612,
    isOnSale: true,
    benefits: [
      "600mg de EPA + 400mg de DHA por dose",
      "Purificado por destilação molecular",
      "Sem gosto residual de peixe",
      "Benefícios cardiovasculares e cognitivos",
    ],
    nutritionFacts: {
      "Porção": "2 cápsulas",
      "Óleo de peixe": "2000mg",
      "EPA": "600mg",
      "DHA": "400mg",
    },
    ingredients: "Óleo de peixe purificado, gelatina, glicerina, água purificada.",
    howToUse: "Tomar 2 cápsulas ao dia com as refeições. Preferencialmente ao almoço e jantar.",
    reviews: [
      { id: "r17", author: "Sandra L.", rating: 5, comment: "Excelente qualidade! Não tem cheiro de peixe e percebi melhora nas articulações.", date: "2024-04-12", verified: true },
      { id: "r18", author: "José F.", rating: 5, comment: "Ômega-3 de qualidade comprovada. Meu cardiologista aprovou. Uso há 6 meses.", date: "2024-02-08", verified: true },
    ],
  },
  {
    id: "qf-010",
    slug: "coqueteleira-pro-700ml",
    name: "Coqueteleira Pro 700ml",
    brand: "QUEROFIITTNESS",
    shortDescription: "Coqueteleira premium com misturador de mola e design exclusivo.",
    description:
      "A Coqueteleira Pro 700ml foi desenvolvida para atletas que não abrem mão de qualidade nem nos acessórios. Com capacidade de 700ml, misturador de mola em aço inoxidável grau alimentício e tampa com trava de duplo travamento, garante mistura perfeita sem vazamentos.\n\nFabricada em material livre de BPA com paredes duplas que mantém a temperatura das bebidas por mais tempo. A graduação milimétrica interna facilita o controle preciso das porções.\n\nDisponível em cores exclusivas com o logo QUEROFIITTNESS em relevo.",
    category: "acessorios",
    objectives: [],
    tags: ["coqueteleira", "acessorio", "bpa-free", "academia"],
    images: [
      "https://images.unsplash.com/photo-1571731956672-f2b94d7dd0cb?w=800&q=80",
    ],
    variants: [
      { id: "qf-010-black", flavor: "Preto Fosco", size: "700ml", sku: "QF010-BLK", stock: 85 },
      { id: "qf-010-lime", flavor: "Verde Lime", size: "700ml", sku: "QF010-LIM", stock: 60 },
      { id: "qf-010-white", flavor: "Branco", size: "700ml", sku: "QF010-WHT", stock: 45 },
    ],
    price: 49.90,
    installments: { count: 5, value: 9.98 },
    rating: 4.8,
    reviewCount: 189,
    isNew: true,
    freeShipping: false,
    benefits: [
      "Misturador de mola em aço inox",
      "Material livre de BPA",
      "Tampa com duplo travamento",
      "Capacidade 700ml com graduação",
    ],
    nutritionFacts: undefined,
    ingredients: undefined,
    howToUse: "Lavar antes do primeiro uso. Não microondas. Lavar com água morna e detergente neutro.",
    reviews: [
      { id: "r19", author: "Gabriela T.", rating: 5, comment: "Linda e funcional! Não vaza de jeito nenhum e mistura perfeito o whey.", date: "2024-04-15", verified: true },
    ],
  },
  {
    id: "qf-011",
    slug: "bcaa-2-1-1-300g",
    name: "BCAA 2:1:1 Instantâneo",
    brand: "QUEROFIITTNESS",
    shortDescription: "BCAA instantâneo com proporção 2:1:1 para recuperação e anti-catabolismo.",
    description:
      "O BCAA 2:1:1 Instantâneo da QUEROFIITTNESS fornece os três aminoácidos de cadeia ramificada (leucina, isoleucina e valina) na proporção cientificamente validada de 2:1:1. Na versão instantânea, mistura completamente em água sem criar espuma ou resíduo.\n\nOs BCAAs são fundamentais para estimular a síntese proteica muscular (especialmente a leucina), prevenir o catabolismo durante treinos longos e acelerar a recuperação pós-exercício. Essencial para treinos em jejum e períodos de restrição calórica.\n\nSem adoçantes artificiais na versão natural, sabores com sucralose nas versões temperadas.",
    category: "aminoacidos",
    objectives: ["recuperacao", "ganho-de-massa"],
    tags: ["bcaa", "aminoacidos", "anti-catabolismo", "recuperacao", "leucina"],
    images: [
      "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80",
    ],
    variants: [
      { id: "qf-011-lim-300", flavor: "Limão", size: "300g", sku: "QF011-LIM-300", stock: 55 },
      { id: "qf-011-mar-300", flavor: "Maracujá", size: "300g", sku: "QF011-MAR-300", stock: 40 },
      { id: "qf-011-nat-300", flavor: "Sem sabor", size: "300g", sku: "QF011-NAT-300", stock: 35 },
    ],
    price: 54.90,
    oldPrice: 74.90,
    installments: { count: 6, value: 9.15 },
    rating: 4.5,
    reviewCount: 276,
    isOnSale: true,
    benefits: [
      "6g de BCAAs por dose (2:1:1)",
      "Versão instantânea: mistura total",
      "Estimula síntese proteica",
      "Previne catabolismo muscular",
    ],
    nutritionFacts: {
      "Porção": "10g (1 scoop)",
      "L-Leucina": "5g",
      "L-Isoleucina": "2,5g",
      "L-Valina": "2,5g",
    },
    ingredients: "L-Leucina, L-Isoleucina, L-Valina, aroma natural de limão, sucralose, lecitina de girassol.",
    howToUse: "Misturar 1 scoop (10g) em 300ml de água. Consumir antes, durante ou após o treino.",
    reviews: [
      { id: "r20", author: "Felipe G.", rating: 5, comment: "BCAA de qualidade! O sabor limão é muito refrescante e dissolve sem grumo nenhum.", date: "2024-03-30", verified: true },
    ],
  },
  {
    id: "qf-012",
    slug: "combo-massa-magra-premium",
    name: "Combo Massa Magra Premium",
    brand: "QUEROFIITTNESS",
    shortDescription: "Kit completo: Whey + Creatina + BCAA para máximo ganho de massa magra.",
    description:
      "O Combo Massa Magra Premium reúne os três pilares da suplementação para hipertrofia em um único kit com preço especial. Desenvolvido por nossos especialistas em nutrição esportiva, esta combinação otimiza cada fase do processo de ganho muscular.\n\nInclui: 1x Whey Pro Performance 900g (à escolha do sabor) + 1x Creatina Monohidratada 300g + 1x BCAA 2:1:1 300g (à escolha do sabor). Juntos, garantem o aporte proteico, o aumento de força e a recuperação ideal para máximos resultados.\n\nEconomize R$80 em comparação com a compra individual dos produtos. Produto mais vendido de 2024.",
    category: "combos",
    objectives: ["ganho-de-massa", "performance", "recuperacao"],
    tags: ["combo", "kit", "massa", "whey", "creatina", "bcaa", "economize"],
    images: [
      "https://images.unsplash.com/photo-1593095948071-474c5cc2989d?w=800&q=80",
      "https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=800&q=80",
      "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80",
    ],
    variants: [
      { id: "qf-012-choc", flavor: "Whey Chocolate + BCAA Limão", size: "Kit Completo", sku: "QF012-COMBO-01", stock: 30 },
      { id: "qf-012-bau", flavor: "Whey Baunilha + BCAA Maracujá", size: "Kit Completo", sku: "QF012-COMBO-02", stock: 22 },
    ],
    price: 219.90,
    oldPrice: 299.90,
    installments: { count: 10, value: 21.99 },
    rating: 4.9,
    reviewCount: 156,
    isBestSeller: true,
    isOnSale: true,
    freeShipping: true,
    benefits: [
      "3 produtos essenciais em 1 kit",
      "Economia de R$80 vs. compra individual",
      "Frete grátis incluído",
      "Protocolo completo de ganho de massa",
    ],
    reviews: [
      { id: "r21", author: "Eduardo M.", rating: 5, comment: "Melhor combo do mercado! Os três produtos de qualidade e ainda com frete grátis. Não tem como errar.", date: "2024-04-14", verified: true },
      { id: "r22", author: "Vitor S.", rating: 5, comment: "Comprei para mim e para meu irmão. Chegou rápido, embalagem perfeita. 5 estrelas sem dúvida.", date: "2024-03-25", verified: true },
    ],
    featured: true,
  },
]

export function getProductBySlug(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug)
}

export function getProductsByCategory(category: string): Product[] {
  return products.filter((p) => p.category === category)
}

export function getFeaturedProducts(): Product[] {
  return products.filter((p) => p.featured)
}

export function getBestSellers(): Product[] {
  return products.filter((p) => p.isBestSeller)
}

export function getNewProducts(): Product[] {
  return products.filter((p) => p.isNew)
}

export function getRelatedProducts(currentId: string, category: string, limit = 4): Product[] {
  return products.filter((p) => p.category === category && p.id !== currentId).slice(0, limit)
}
