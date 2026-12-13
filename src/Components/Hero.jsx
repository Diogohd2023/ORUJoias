import fundoHero from '../Images/Fundo provisorio.png';

function Hero() {
  return (
    <section
      id="inicio"
      className="relative flex min-h-[450px] items-center overflow-hidden bg-[#F7F1E8] md:min-h-[600px] lg:min-h-[800px]"
    >
      {/* Imagem de fundo */}
      <img
        src={fundoHero}
        alt="Joias artesanais da ORU"
        className="absolute inset-0 h-full w-full object-cover object-[65%_center] md:object-center"
      />

      {/* Degradê para dar leitura ao texto */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#F7F1E8] via-[#F7F1E8]/95 to-[#F7F1E8]/30 md:via-[#F7F1E8]/70 md:to-transparent" />

      <div className="relative z-10 flex w-full flex-col items-start gap-6 px-6 py-12 text-left md:w-1/2 md:px-20 md:py-16">
        <h1 className="text-4xl font-semibold leading-tight tracking-tight text-[#8A651F] md:text-5xl">
          FEITO À MÃO
          <br />
          COM <em className="italic">SIGNIFICADO</em>
        </h1>

        <p className="max-w-md text-lg leading-relaxed text-[#3A2118] md:text-xl">
          Peças artesanais criadas para carregar histórias, expressar
          personalidade e transformar momentos em significado.
        </p>

        <div className="mt-4 flex flex-wrap gap-4">
          <a
            href="#colecao"
            className="rounded-full bg-[#A87400] px-8 py-3 font-medium text-[#F7F1E8] transition-colors hover:bg-[#8A651F]"
          >
            Conheça a coleção
          </a>
          <a
            href="#contato"
            className="rounded-full border border-[#A87400] bg-[#F7F1E8]/90 px-8 py-3 text-[#2F1A13]"
          >
            Fale conosco
          </a>
        </div>
      </div>
    </section>
  )
}

export default Hero