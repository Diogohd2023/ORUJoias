import { FaInstagram } from "react-icons/fa";

import anel from '../Images/anel.png';
import brinco from '../Images/brinco.png';
import colar from '../Images/colar.png';

const fotos = [
    anel, brinco, colar, brinco, anel, colar
]

function Instagram() {

    return (

        <section className="bg-[#F7F1E8] px-6 py-16 md:px-10">
  <div className="mx-auto max-w-7xl">

    <div className="text-center">
      <div className="flex items-center justify-center gap-3">
        <span className="h-px w-7 bg-[#A87400]" />
        <p className="text-xs tracking-[0.3em] text-[#A87400]">REDES SOCIAIS</p>
        <span className="h-px w-7 bg-[#A87400]" />
      </div>

      <h2 className="mt-6 font-serif text-4xl text-[#24150F]">
        Siga no <span className="text-[#D4A72C]">Instagram</span>
      </h2>

      <div className="mt-4">
        <a
          href="https://www.instagram.com/oru.joias/"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 text-[#8A651F] hover:underline"
        >
          <FaInstagram className="h-5 w-5" aria-hidden="true" />
          <span>@oru.joias</span>
        </a>
      </div>
    </div>

    <div className="mt-6 flex justify-center md:justify-end">
      <a
        href="https://www.instagram.com/oru.joias/"
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center justify-center gap-2 border border-[#A87400]/40 px-6 py-3 text-xs tracking-[0.2em] text-[#3A2118] transition hover:bg-[#A87400] hover:text-white"
      >
        <FaInstagram className="h-4 w-4" aria-hidden="true" />
        VISITAR PERFIL
      </a>
    </div>

    <div className="mt-6 grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-6">
      {fotos.map((foto, index) => (
        <img
          key={index}
          src={foto}
          alt="Foto do Instagram da ORU"
          className="aspect-square w-full rounded-xl object-cover"
        />
      ))}
    </div>

  </div>
</section>

    );

}

export default Instagram;