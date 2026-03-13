# querofitness-store

Storefront standalone da QueroFitness.

## Stack
- Next.js 14
- React 18
- TypeScript
- Tailwind CSS
- Zustand
- Radix UI

## Requisitos
- Node.js 20+
- npm 10+

## Desenvolvimento
`ash
npm ci
npm run dev
` 

App local: http://localhost:5173

## Build
`ash
npm run build
npm run start
` 

## Variaveis de ambiente
Copie .env.example para .env.local e ajuste conforme o ambiente.

## Docker
`ash
docker build -t querofitness-store .
docker run --rm -p 8080:8080 querofitness-store
` 

## Estrutura
- src/app: rotas App Router
- src/components: componentes da interface
- src/lib: utilitarios e dados
- src/store: estado local
- src/types: contratos tipados

## Relacao com o VERA
Este repositorio e independente do nucleo da plataforma VERA. Pode ser usado como aplicacao demonstrativa, mas possui ciclo de vida proprio.

