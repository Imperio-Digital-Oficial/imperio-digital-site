import Head from "next/head";

export default function Home() {
  const kiwifyLink = "https://pay.kiwify.com.br/TiP2LsO";

  return (
    <>
      <Head>
        <title>Império Digital — Marketing Digital para Iniciantes</title>
        <meta name="description" content="E-book + área de membros Kiwify — aprenda marketing digital do zero e venda pelo celular." />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>

      <div className="min-h-screen bg-gray-50 text-gray-900 antialiased">
        <header className="bg-gradient-to-r from-black via-gray-900 to-black text-white">
          <div className="max-w-6xl mx-auto px-6 py-6 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-yellow-400 to-yellow-600 rounded-lg flex items-center justify-center text-black font-bold">ID</div>
              <div>
                <h1 className="text-xl font-semibold">Império Digital</h1>
                <p className="text-xs opacity-80">E-book + Área de membros (Kiwify)</p>
              </div>
            </div>
            <nav className="hidden md:flex gap-6 items-center text-sm">
              <a href="#como-funciona" className="hover:underline">Como funciona</a>
              <a href="#conteudo" className="hover:underline">Conteúdo</a>
              <a href="#depoimentos" className="hover:underline">Depoimentos</a>
              <a href="#faq" className="hover:underline">FAQ</a>
              <a href={kiwifyLink} className="px-4 py-2 bg-yellow-400 text-black rounded-lg font-semibold">Comprar</a>
            </nav>
          </div>
        </header>

        <main className="max-w-6xl mx-auto px-6 py-12">
          <section className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
            <div>
              <h2 className="text-4xl md:text-5xl font-extrabold leading-tight">Marketing Digital para Iniciantes</h2>
              <p className="mt-4 text-lg md:text-xl opacity-90">Aprenda do zero como criar um perfil profissional, encontrar público comprador e vender de forma natural — tudo usando apenas o celular.</p>

              <ul className="mt-6 grid gap-3">
                <li className="p-3 bg-white shadow rounded-lg">✅ Passo a passo prático e direto</li>
                <li className="p-3 bg-white shadow rounded-lg">✅ Estratégias reais usadas por criadores que faturam diariamente</li>
                <li className="p-3 bg-white shadow rounded-lg">✅ Entrega imediata pela área de membros Kiwify</li>
              </ul>

              <div className="mt-6 flex gap-3">
                <a href={kiwifyLink} className="inline-block px-6 py-3 bg-yellow-400 text-black rounded-2xl font-semibold shadow-lg">Comprar agora</a>
                <a href="#conteudo" className="inline-block px-6 py-3 border border-gray-300 rounded-2xl">Ver conteúdo</a>
              </div>

              <p className="mt-4 text-sm text-gray-500">Garantia de satisfação: reembolso em 7 dias.</p>
            </div>
          </section>
        </main>
      </div>
    </>
  );
}
