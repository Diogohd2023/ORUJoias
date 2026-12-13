import Header from "../../Components/Header";
import Footer from "../../Components/Footer";

import fundoHeroColecao from '../../Images/Fundo Hero Coleção.png'

import Colares from '../../Images/colares.png';
import Brincos from '../../Images/brincos.png';
import Aneis from '../../Images/aneis.png';

import ColarAurora from '../../Images/oru-colar-medalhao.jpg';
import BrincoDuna from '../../Images/oru-brincos-argola.jpg';
import ColarPerola from '../../Images/oru-colar-perola.png';
import AnelOndas from '../../Images/oru-anel-dourado-perola.png';
import PulseiraEssencia from '../../Images/oru-pulseira-dourada.png';
import AnelLuz from '../../Images/oru-anel-floral-perolas.png';
import ColarCoração from '../../Images/oru-colar-pingente-coracao.png';
import BrincoGota from '../../Images/oru-brincos-dourados-perola.png';

import { Link } from "react-router-dom";

import { FaChevronCircleRight, FaGem, FaStar, FaRing } from "react-icons/fa";

function Collection() {

    return (

        <>
            <Header />

            <section
                id="inicio"
                className="relative flex items-center overflow-hidden bg-[#F7F1E8] md:min-h-[420px] lg:min-h-[400px] border border-[#D8C5A3]"
            >

                <img
                    src={fundoHeroColecao}
                    alt="Joias artesanais da ORU"
                    className="absolute inset-0 h-auto w-full  object-cover object-[70%_center] md:object-center "
                />

                {/* Degradê para dar leitura ao texto */}
                <div className="absolute inset-0 bg-gradient-to-r from-[#F7F1E8]/90 via-[#F7F1E8]/60 to-transparent" />

                <div className="relative z-10 flex w-full flex-col items-start gap-6 px-6 py-16 md:w-1/2 md:px-20">

                    <h1 className="text-4xl font-semibold leading-tight tracking-tight text-[#2F1A13] md:text-5xl">
                        Nossa Coleção
                    </h1>

                    <p className="max-w-md text-lg leading-relaxed text-[#3A2118] md:text-xl">
                        Peças feitas à mão, criadas para eternizar momentos e revelar a sua essência.
                    </p>

                    <span className="h-px w-20 bg-[#A87400] "></span>

                </div>

            </section >

            <section className="bg-[#F7F1E8] px-6 py-10">

                <h2 className=" mt-2 font-semibold mb-6 text-center font-serif text-3xl text-[#2F1A13]">Explore por categoria</h2>

                <ul className="mx-auto max-w-3xl grid grid-cols-2 lg:grid-cols-3 gap-3 mt-3 ">

                    <li className="w-full">
                        <Link to="/colecao?cat=colares" className="flex flex-col items-center bg-white " >
                            <img src={Colares} alt="Colares ORU" className="w-full object-cover aspect-video" />

                            <div className="flex items-center justify-between gap-1 py-2 px-9 ">
                                <FaGem className="shrink-0 text-sm" />
                                <p className="min-w-0 flex-1 text-center leading-tight">Colares</p>
                                <FaChevronCircleRight className="text-[#A87400] shrink-0 text-sm" />
                            </div>

                        </Link>
                    </li>

                    <li className="w-full">
                        <Link to="/colecao?cat=brincos" className="flex flex-col items-center bg-white"  >
                            <img src={Brincos} alt="Brincos ORU" className="w-full object-cover aspect-video" />

                            <div className="flex items-center justify-between gap-1 py-2 px-9">
                                <FaStar className="shrink-0 text-sm" />
                                <p className="min-w-0 flex-1 text-center leading-tight">Brincos</p>
                                <FaChevronCircleRight className="text-[#A87400] shrink-0 text-sm" />
                            </div>

                        </Link>
                    </li>

                    <li className="col-span-2 w-[calc(50%-0.375rem)] justify-self-center lg:col-span-1 lg:w-auto lg:justify-self-stretch">
                        <Link to="/colecao?cat=aneis" className="flex flex-col items-center bg-white" >
                            <img src={Aneis} alt="Anéis ORU" className="w-full object-cover aspect-video" />

                            <div className="flex items-center justify-between gap-1 py-2 px-9">
                                <FaRing className="shrink-0 text-sm " />
                                <p className="min-w-0 flex-1 text-center leading-tight">Anéis</p>
                                <FaChevronCircleRight className="text-[#A87400] shrink-0 text-sm" />
                            </div>

                        </Link>
                    </li>

                </ul>

            </section>

            <section className="w-full bg-[#F7F1E8] px-4 md:px-6 py-10">

                <div className="mx-auto max-w-3xl">
                    <h2 className="mb-6 text-center font-serif text-3xl text-[#2F1A13]">
                        Explore nossas peças
                    </h2>

                    <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
                        <div className="flex flex-wrap gap-4">
                            <div className="flex flex-col gap-1">
                                <label htmlFor="categoria" className="text-sm text-[#6B4634]">
                                    Categoria
                                </label>
                                <select
                                    id="categoria"
                                    className="rounded-md border border-[#D8C5A3] bg-white px-3 py-2"
                                >
                                    <option value="todas">Todas</option>
                                    <option value="aneis">Anéis</option>
                                    <option value="brincos">Brincos</option>
                                    <option value="colares">Colares</option>
                                </select>
                            </div>

                            <div className="flex flex-col gap-1">
                                <label htmlFor="preco" className="text-sm text-[#6B4634]">
                                    Preço
                                </label>
                                <select
                                    id="preco"
                                    className="rounded-md border border-[#D8C5A3] bg-white px-3 py-2"
                                >
                                    <option value="todos">Todos</option>
                                    <option value="ate100">Até R$ 100</option>
                                    <option value="100a200">R$ 100 a R$ 200</option>
                                    <option value="acima200">Acima de R$ 200</option>
                                </select>
                            </div>

                            <div className="flex flex-col gap-1">
                                <label htmlFor="ordem" className="text-sm text-[#6B4634]">
                                    Ordenar por
                                </label>
                                <select
                                    id="ordem"
                                    className="rounded-md border border-[#D8C5A3] bg-white px-3 py-2"
                                >
                                    <option value="padrao">Padrão</option>
                                    <option value="menor">Menor preço</option>
                                    <option value="maior">Maior preço</option>
                                </select>
                            </div>
                        </div>

                        <div className="flex flex-col gap-1">
                            <label htmlFor="busca" className="text-sm text-[#6B4634]">
                                Buscar
                            </label>
                            <input
                                id="busca"
                                type="search"
                                placeholder="Buscar peça..."
                                className="rounded-md border border-[#D8C5A3] bg-white px-3 py-2"
                            />
                        </div>
                    </div>
                </div>

                <div className="w-full bg-[#F7F1E8] px-6 py-10">

                    <div className="mx-auto w-full">

                        <div>

                            <ul className="mx-auto  max-w-5xl grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">

                                <li className="flex flex-col w-full border border-[#D8C5A3] rounded-xl overflow-hidden bg-white text-center transition hover:-translate-y-1 hover:shadow-md">
                                    <img src={ColarAurora} alt="Colar Aurora" className="w-full object-cover aspect-[7/5] " />

                                    <div className="flex flex-1 flex-col gap-2 p-3">
                                        <h3 className="min-h-[3rem] font-medium">Colar Aurora</h3>
                                        <p className="font-semibold ">R$ 149,90</p>

                                        <Link
                                            to="/produto/1"
                                            className="mt-auto block w-full rounded-lg bg-[#6B4634] py-2 text-center text-white"
                                        >
                                            Ver detalhes
                                        </Link>
                                    </div>

                                </li>



                                <li className="flex flex-col w-full border border-[#D8C5A3] rounded-xl overflow-hidden bg-white text-center transition hover:-translate-y-1 hover:shadow-md">

                                    <img src={BrincoDuna} alt="BrincoDuna" className="w-full object-cover aspect-[7/5]" />

                                    <div className="flex flex-1 flex-col gap-2 p-3">
                                        <h3 className="min-h-[3rem] font-medium">Brinco Duna</h3>
                                        <p className="font-semibold">R$ 129,90</p>

                                        <Link
                                            to="/produto/2"
                                            className="mt-auto block w-full rounded-lg bg-[#6B4634] py-2 text-center text-white"
                                        >
                                            Ver detalhes
                                        </Link>
                                    </div>

                                </li>

                                <li className="flex flex-col w-full border border-[#D8C5A3] rounded-xl overflow-hidden bg-white text-center transition hover:-translate-y-1 hover:shadow-md">

                                    <img src={ColarPerola} alt="ColarPerola" className="w-full object-cover aspect-[7/5]" />

                                    <div className="flex flex-1 flex-col gap-2 p-3">
                                        <h3 className="min-h-[3rem] font-medium">Colar Pérola</h3>
                                        <p className="font-semibold">R$ 159,90</p>

                                        <Link
                                            to="/produto/3"
                                            className="mt-auto block w-full rounded-lg bg-[#6B4634] py-2 text-center text-white"
                                        >
                                            Ver detalhes
                                        </Link>
                                    </div>

                                </li>

                                <li className=" flex flex-col w-full border border-[#D8C5A3] rounded-xl overflow-hidden bg-white text-center transition hover:-translate-y-1 hover:shadow-md">

                                    <img src={AnelOndas} alt="AnelOndas" className="w-full object-cover aspect-[7/5]" />

                                    <div className="flex flex-1 flex-col gap-2 p-3">
                                        <h3 className="min-h-[3rem] font-medium">Anel Ondas</h3>
                                        <p className="font-semibold">R$ 179,90</p>

                                        <Link
                                            to="/produto/1"
                                            className="mt-auto block w-full rounded-lg bg-[#6B4634] py-2 text-center text-white"
                                        >
                                            Ver detalhes
                                        </Link>
                                    </div>

                                </li>

                                <li className=" flex flex-col w-full border border-[#D8C5A3] rounded-xl overflow-hidden bg-white text-center transition hover:-translate-y-1 hover:shadow-md">

                                    <img src={PulseiraEssencia} alt="PulseiraEssencia" className="w-full object-cover aspect-[7/5]" />

                                    <div className="flex flex-1 flex-col gap-2 p-3">
                                        <h3 className="min-h-[3rem] font-medium">Pulseira Esseñcia</h3>
                                        <p className="font-semibold">R$ 139,90</p>

                                        <Link
                                            to="/produto/1"
                                            className="mt-auto block w-full rounded-lg bg-[#6B4634] py-2 text-center text-white"
                                        >
                                            Ver detalhes
                                        </Link>
                                    </div>

                                </li>

                                <li className="flex flex-col w-full border border-[#D8C5A3] rounded-xl overflow-hidden bg-white text-center transition hover:-translate-y-1 hover:shadow-md">

                                    <img src={AnelLuz} alt="AnelLuz" className="w-full object-cover aspect-[7/5]" />

                                    <div className="flex flex-1 flex-col gap-2 p-3">
                                        <h3 className="min-h-[3rem] font-medium">Anel Luz</h3>
                                        <p className="font-semibold">R$ 129,90</p>

                                        <Link
                                            to="/produto/2"
                                            className=" mt-auto block w-full rounded-lg bg-[#6B4634] py-2 text-center text-white "
                                        >
                                            Ver detalhes
                                        </Link>
                                    </div>

                                </li>

                                <li className="w-full border border-[#D8C5A3] rounded-xl overflow-hidden bg-white text-center transition hover:-translate-y-1 hover:shadow-md">

                                    <img src={ColarCoração} alt="ColarCoração" className="w-full object-cover aspect-[7/5]" />

                                    <div className="flex flex-1 flex-col gap-2 p-3">
                                        <h3 className="min-h-[3rem] font-medium">Colar Coração</h3>
                                        <p className="font-semibold">R$ 149,90</p>

                                        <Link
                                            to="/produto/3"
                                            className=" mt-auto block w-full rounded-lg bg-[#6B4634] py-2 text-center text-white"
                                        >
                                            Ver detalhes
                                        </Link>
                                    </div>

                                </li>

                                <li className="w-full border border-[#D8C5A3] rounded-xl overflow-hidden bg-white text-center transition hover:-translate-y-1 hover:shadow-md">

                                    <img src={BrincoGota} alt="BrincoGota" className="w-full object-cover aspect-[7/5]" />

                                    <div className="flex flex-1 flex-col gap-2 p-3">
                                        <h3 className="min-h-[3rem] font-medium">Brinco Gota</h3>
                                        <p className="font-semibold">R$ 179,90</p>

                                        <Link
                                            to="/produto/2"
                                            className="mt-auto block w-full rounded-lg bg-[#6B4634] py-2 text-center text-white"
                                        >
                                            Ver detalhes
                                        </Link>
                                    </div>

                                </li>

                            </ul>

                        </div>

                    </div>

                </div>

            </section>

            <Footer />


        </>

    )
}

export default Collection;