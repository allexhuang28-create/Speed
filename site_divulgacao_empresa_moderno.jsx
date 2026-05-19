export default function EmpresaLandingPage() {
  return (
    <div className="min-h-screen bg-gray-100 text-gray-900">
      {/* Header */}
      <header className="bg-black text-white py-5 shadow-lg">
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          <h1 className="text-2xl font-bold tracking-wide">SPEED PRODUÇÃO</h1>
          <nav className="hidden md:flex gap-6 text-sm">
            <a href="#sobre" className="hover:text-gray-300">Sobre</a>
            <a href="#servicos" className="hover:text-gray-300">Serviços</a>
            <a href="#contato" className="hover:text-gray-300">Contato</a>
          </nav>
        </div>
      </header>

      {/* Hero */}
      <section className="relative bg-gradient-to-r from-black to-gray-800 text-white py-28 px-6 overflow-hidden">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-5xl font-extrabold leading-tight mb-6">
              Divulgação Profissional Para Sua Empresa
            </h2>
            <p className="text-lg text-gray-300 mb-8">
              Aumente sua presença online, conquiste mais clientes e destaque sua marca no mercado.
            </p>
            <div className="flex gap-4">
              <button className="bg-white text-black px-6 py-3 rounded-2xl font-semibold hover:scale-105 transition-all">
                Saiba Mais
              </button>
              <button className="border border-white px-6 py-3 rounded-2xl hover:bg-white hover:text-black transition-all">
                Entrar em Contato
              </button>
            </div>
          </div>

          <div className="bg-white/10 backdrop-blur-md rounded-3xl p-8 shadow-2xl border border-white/10">
            <img
              src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f"
              alt="Empresa"
              className="rounded-2xl object-cover w-full h-[350px]"
            />
          </div>
        </div>
      </section>

      {/* Sobre */}
      <section id="sobre" className="py-24 px-6 bg-white">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">
          <div>
            <img
              src="https://images.unsplash.com/photo-1552664730-d307ca884978"
              alt="Equipe"
              className="rounded-3xl shadow-xl"
            />
          </div>

          <div>
            <h3 className="text-4xl font-bold mb-6">Sobre Nossa Empresa</h3>
            <p className="text-gray-600 text-lg leading-relaxed mb-4">
              Somos especialistas em divulgação, marketing e posicionamento digital para empresas que desejam crescer e alcançar mais clientes.
            </p>
            <p className="text-gray-600 text-lg leading-relaxed">
              Trabalhamos com estratégias modernas para fortalecer sua marca nas redes sociais e na internet.
            </p>
          </div>
        </div>
      </section>

      {/* Serviços */}
      <section id="servicos" className="py-24 px-6 bg-gray-100">
        <div className="max-w-6xl mx-auto text-center mb-16">
          <h3 className="text-4xl font-bold mb-4">Nossos Serviços</h3>
          <p className="text-gray-600 text-lg">
            Soluções completas para impulsionar sua empresa.
          </p>
        </div>

        <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-8">
          {[
            {
              titulo: 'Marketing Digital',
              descricao: 'Estratégias para aumentar sua presença online.',
            },
            {
              titulo: 'Gestão de Redes Sociais',
              descricao: 'Conteúdo profissional e crescimento da marca.',
            },
            {
              titulo: 'Tráfego Pago',
              descricao: 'Campanhas inteligentes para gerar mais vendas.',
            },
          ].map((item, index) => (
            <div
              key={index}
              className="bg-white rounded-3xl p-8 shadow-lg hover:shadow-2xl hover:-translate-y-2 transition-all"
            >
              <h4 className="text-2xl font-bold mb-4">{item.titulo}</h4>
              <p className="text-gray-600 leading-relaxed">{item.descricao}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 px-6 bg-black text-white text-center">
        <div className="max-w-4xl mx-auto">
          <h3 className="text-5xl font-bold mb-6">
            Pronto para crescer sua empresa?
          </h3>
          <p className="text-gray-300 text-lg mb-8">
            Entre em contato agora e descubra como podemos ajudar seu negócio a crescer na internet.
          </p>
          <a
            href="https://wa.me/5511999999999"
            target="_blank"
            className="bg-white text-black px-8 py-4 rounded-2xl font-bold hover:scale-105 transition-all inline-block"
          >
            Falar no WhatsApp
          </a>
        </div>
      </section>

      {/* Contato */}
      <section id="contato" className="py-24 px-6 bg-white">
        <div className="max-w-4xl mx-auto text-center">
          <h3 className="text-4xl font-bold mb-8">Contato</h3>

          <div className="grid md:grid-cols-3 gap-6 text-lg">
            <div className="bg-gray-100 p-6 rounded-2xl shadow">
              <p className="font-bold mb-2">WhatsApp</p>
              <p>(11) 99999-9999</p>
            </div>

            <div className="bg-gray-100 p-6 rounded-2xl shadow">
              <p className="font-bold mb-2">Instagram</p>
              <p>@speedproducao</p>
            </div>

            <div className="bg-gray-100 p-6 rounded-2xl shadow">
              <p className="font-bold mb-2">E-mail</p>
              <p>contato@speedproducao.com</p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <section className="py-24 px-6 bg-gradient-to-r from-gray-900 to-black text-white">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h3 className="text-5xl font-bold mb-6">
              Atendimento Inteligente com IA
            </h3>
            <p className="text-gray-300 text-lg leading-relaxed mb-6">
              Nossa empresa utiliza inteligência artificial para oferecer atendimento rápido, moderno e eficiente para seus clientes 24 horas por dia.
            </p>

            <div className="flex gap-4 flex-wrap">
              <a
                href="https://instagram.com/speedproducao"
                target="_blank"
                className="bg-white text-black px-6 py-3 rounded-2xl font-semibold hover:scale-105 transition-all"
              >
                Instagram
              </a>

              <a
                href="https://wa.me/5511999999999"
                target="_blank"
                className="border border-white px-6 py-3 rounded-2xl hover:bg-white hover:text-black transition-all"
              >
                WhatsApp
              </a>
            </div>
          </div>

          <div className="bg-white/10 border border-white/10 rounded-3xl p-8 backdrop-blur-xl shadow-2xl">
            <div className="space-y-4">
              <div className="bg-white/10 p-4 rounded-2xl w-[80%]">
                Olá! Como posso ajudar você hoje?
              </div>

              <div className="bg-white text-black p-4 rounded-2xl ml-auto w-[80%]">
                Quero conhecer os serviços da Speed Produção.
              </div>

              <div className="bg-white/10 p-4 rounded-2xl w-[80%]">
                Perfeito! Trabalhamos com divulgação, marketing e crescimento digital para empresas.
              </div>
            </div>
          </div>
        </div>
      </section>

      <footer className="bg-black text-gray-400 py-6 text-center text-sm">
        © 2026 SPEED PRODUÇÃO — Todos os direitos reservados.
      </footer>
    </div>
  )
}
