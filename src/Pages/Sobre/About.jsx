import Header from "../../Components/Header";
import Footer from "../../Components/Footer";

import fundoHero from '../../Images/oru-sobre-hero-fundo.png';
import FotoHistoria from '../../Images/oru-historia-artesa.png';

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
                        Peças delicadadas, feitas para
                        <br />
                        acompanhar a sua história
                    </p>
                </div>

            </section >

            <section className="bg-[#F7F1E8] px-6 py-10">


                <div className="mx-auto grid max-w-6xl items-center md:grid-cols-2 gap-8">

                    <img
                        src={FotoHistoria}
                        alt="Artesãs trabalhando em uma peça da ORU"
                        className="aspect-[4/3] w-full rounded-xl object-cover max-w-[400px] mx-auto"
                    />

                    <div className="mt-15">

                        <h2 className="mb-2 font-serif text-3xl text-[#2F1A13]">Nossa história</h2>

                        <p className="font-serif mt-2">
                            A ORU nasceu do desejo de criar
                            <br />
                            acessórios delicados, com
                            <br />
                            cuidado em cada detalhe. Cada
                            <br />
                            peça é escolhida para acompanhar
                            <br />
                            momentos especiais e o dia a dia.
                        </p>

                    </div>

                </div>

                <div className="mx-auto mt-10 max-w-6xl">

                    <h2 className="mb-6 text-center font-serif text-3xl text-[#2F1A13]">
                        O que nos inspira
                    </h2>

                    <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3">

                        <div className="rounded-xl bg-white/80 p-5 text-center">

                            <h3 className="font-serif text-lg text-[#2F1A13]">Delicadeza</h3>

                            <p className="text-sm">Peças delicadas, com atenção a cada detalhe.</p>

                        </div>

                        <div className="rounded-xl bg-white/80 p-5 text-center">

                            <h3 className="font-serif text-lg text-[#2F1A13]">Cuidado</h3>

                            <p className="text-sm">Cada peça e escolhida com carinho.</p>

                        </div>

                        <div className="rounde-xl bg-white/80 p-5 text-center">

                            <h3 className="font-serif text-lg text-[#2F1A13]">Autenticidade</h3>

                            <p className="text-sm">Acessorios que expressam o seu estilo.</p>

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
                    className="mt-6 inline-block rounded-full bg-white px-8 py-3 text-[#2F1A13] hover:bg-[#F2EBE0]"
                >
                    Ver coleçao
                </a>
            </section>


            
            <Footer />

        </>
    )

}


export default About;