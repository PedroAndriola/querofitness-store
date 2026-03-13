import Link from "next/link"

export default function NotFound() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-qf-black px-6 text-qf-white">
      <div className="max-w-2xl text-center">
        <p className="mb-4 text-sm font-semibold uppercase tracking-[0.3em] text-qf-lime">
          404
        </p>
        <h1 className="font-poppins text-6xl font-black sm:text-7xl">
          Pagina nao encontrada
        </h1>
        <p className="mt-6 text-sm leading-7 text-qf-gray-400">
          O destino que voce tentou acessar nao existe ou foi movido.
        </p>
        <div className="mt-8 flex justify-center gap-3">
          <Link href="/" className="btn-primary">
            Voltar para home
          </Link>
          <Link href="/loja" className="btn-secondary">
            Ir para a loja
          </Link>
        </div>
      </div>
    </div>
  )
}

