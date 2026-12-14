import Header from "../../Components/Header";
import Footer from "../../Components/Footer";

import fundoHero from '../../Images/oru-sobre-hero-fundo.png';
import FotoHistoria from '../../Images/oru-historia-artesa.png';

import { Feather, HeartHandshake, Sparkles } from "lucide-react";


function About() {

    return (

        <>
            <Header />

            <section className="relative grid place-items-center overflow-hidden bg-[#F7F1E8] md:min-h-[420px] lg:min-h-[450px] border border-[#D8C5A3]">

                <img src={fundoHero} alt="" className="absolute inset-0 h-auto w-full object-cover object-[70%_center] md:object-center" />

                {/* Degradê para dar leitura ao texto */}
                <div className="absolute inset-0 bg-gradient-to-r from-[#F7F1E8]/90 via-[#F7F1E8]/60 to-transparent flex items-center"
                />

                <div className="relative z-10 w-full max-w-2xl flex-col gap-6 px-6 py-16 text-center">

                    <h1 className="text-5xl font-serif">Sobre a ORU</h1>
                    <p className="text-center font-serif mt-2">
                        Peças delicadas, feitas para
                        <br />
                        acompanhar a sua história
                    </p>
                </div>

            </section >

            <section className="bg-[#F7F1E8] px-6 py-10">


                <div className="mx-auto grid max-w-6xl items-center gap-8 md:grid-cols-2">

                    <img
                        src={FotoHistoria}
                        alt="Artesãs trabalhando em uma peça da ORU"
                        className="aspect-[4/3] w-full rounded-xl object-cover max-w-md mx-auto"
                    />

                    <div>

                        <h2 className=" font-serif text-3xl font-medium text-[#2F1A13]">Nossa história</h2>

                        <p className="mt-4 max-w-xl leading-relaxed text-[#3A2118]">
                            A ORU nasceu do desejo de criar acessórios delicados, com cuidado em cada detalhe. Cada peça é escolhida para acompanhar momentos especiais e o dia a dia.
                        </p>

                    </div>

                </div>

                <div className="mx-auto mt-10 max-w-6xl">

                    <h2 className="mb-6 text-center font-serif text-3xl text-[#2F1A13]">
                        O que nos inspira
                    </h2>

                    <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3">

                        <div className="rounded-2xl border border-[#D8C5A3] bg-[#FFF9F0] p-8 text-center">

                            <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-[#F3E7D3] text-[#A87400]">
                                <Feather className="h-6 w-6" />
                            </div>

                            <h3 className="font-serif text-lg font-medium text-[#2F1A13]">Delicadeza</h3>
                            <p className="mt-2 text-sm leading-relaxed text-[#6B4634]">
                                Peças delicadas, com atenção a cada detalhe.
                            </p>

                        </div>

                        <div className="rounded-2xl border border-[#D8C5A3] bg-[#FFF9F0] p-8 text-center">

                            <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-[#F3E7D3] text-[#A87400]">
                                <HeartHandshake className="h-6 w-6" />
                            </div>

                            <h3 className="font-serif text-lg font-medium text-[#2F1A13]">Cuidado</h3>
                            <p className="text-sm mt-2 leading-relaxed text-[#6B4634]">
                                Cada peça é escolhida com carinho.</p>

                        </div>

                        <div className="rounded-2xl border border-[#D8C5A3] bg-[#FFF9F0] p-8 text-center">

                            <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-[#F3E7D3] text-[#A87400]">
                                <Sparkles className="h-6 w-6 " />
                            </div>

                            <h3 className="font-serif text-lg font-medium text-[#2F1A13]">Autenticidade</h3>
                            <p className="text-sm mt-2 leading-relaxed text-[#6B4634]">Acessórios que expressam o seu estilo.</p>

                        </div>

                    </div>

                </div>

            </section >

            <section className="bg-[#3A2118] px-6 py-10 md:px-10 text-center">

                <h2 className="text-white text-3xl font-serif">
                    Conheça nossas peças
                </h2>

                <a
                    href="/colecao"
                    className="mt-6 inline-block rounded-full bg-[#FFF9F0] px-8 py-3 text-[#2F1A13] hover:bg-[#F2EBE0] "
                >
                    Ver coleção
                </a>
            </section>



            <Footer />

        </>
    )

}


export default About;