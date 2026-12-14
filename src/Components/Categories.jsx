import anel from '../Images/anel.png';
import brinco from '../Images/brinco.png';
import colar from '../Images/colar.png';
import pulseira from '../Images/pulseiras.webp';

const categorias = [
    { nome: "Colares", imagem: colar, link: "/colecao?cat=colares" },
    { nome: "Brincos", imagem: brinco, link: "/colecao?cat=brincos" },
    { nome: "Anéis", imagem: anel, link: "/colecao?cat=aneis" },
    { nome: "Pulseiras", imagem: pulseira, link: "/colecao?cat=pulseiras" },
];

import { Link } from 'react-router-dom';

function Categories() {

    return (

        <section className="bg-[#F2EBE0] px-6 py-16 md:px-10">

            <div className="mx-auto max-w-7xl" >

                <div className="flex items-center justify-center gap-3" >

                    <span className="h-px w-7 bg-[#A87400]" />
                    <span className="text-xs tracking-[0.3em] text-[#8A651F]">EXPLORAR</span>
                    <span className="h-px w-7 bg-[#A87400]" />

                </div>

                <h2 className="mt-5 text-center font-serif text-4xl text-[#24150F] md:text-5xl">
                    Categorias
                </h2>

                <div className='mx-auto grid max-w-6xl grid-cols-2 gap-4 lg:grid-cols-4'>

                    {categorias.map((categoria) => (
                        <Link
                            //O key serve para o React identificar qual item é qual quando ele renderiza uma lista.
                            key={categoria.nome}
                            to={categoria.link}
                            className="group relative block overflow-hidden rounded-2xl focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#A87400]"
                        >
                            <img
                                src={categoria.imagem}
                                alt={categoria.nome}
                                className="aspect-[4/5] w-full object-cover transition duration-300 group-hover:scale-[1.03]"
                            />

                            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#2F1A13]/75 via-[#2F1A13]/20 to-transparent" />

                            <p className="absolute bottom-5 left-5 z-10 text-xl font-medium text-white lg:text-2xl">
                                {categoria.nome}
                            </p>
                        </Link>
                    ))}
                </div>

            </div>
        </section >
    )
}

export default Categories;