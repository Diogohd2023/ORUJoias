import Header from "../../Components/Header";
import Footer from "../../Components/Footer";

import { MessageCircle, Mail } from "lucide-react";

import { FaInstagram, } from "react-icons/fa";

function Contact() {

    return (

        <>

            <Header />

            <section className="bg-[#F2EBE0] px-6 py-12 md:px-10 text-center">

                <div className="mx-auto gap-6 md:min-h-[180px] md:grid-cols-2 " >

                    <h1 className="font-serif text-4xl font-medium text-[#2F1A13]">Fale com a gente</h1>

                    <p className="mt-4 text-[#6B4634]">
                        Tem dúvidas sobre uma peça ou quer fazer uma encomenda?
                        <br />
                        Será um prazer atender você.
                    </p>

                </div>

                <div className="mx-auto grid max-w-5xl grid-cols-1 gap-8 text-center md:grid-cols-2">

                    <div>
                        <h3 className="font-serif text-2xl text-[#A87400]">Nossos canais</h3>

                        <a
                            href="https://wa.me/5521969003147"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="mt-3 flex items-center gap-3 rounded-xl bg-[#F3E7D3] border border-[#D8C5A3] p-4 text-left transition hover:shadow-md"
                        >
                            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-[#E8D9C8] bg-[#F8F2E9] text-[#A87400]">
                                <MessageCircle size={22} />
                            </span>

                            <span>
                                <span className="block font-semibold text-[#2F1A13]">WhatsApp</span>
                                <span className="block text-sm text-[#6B4634]">Converse conosco</span>
                            </span>
                        </a>

                        <a
                            href="https://www.instagram.com/oru.joias/"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="mt-3 flex items-center gap-3 rounded-xl bg-[#FFF9F0] border border-[#D8C5A3] p-4 text-left transition hover:shadow-md"
                        >
                            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-[#E8D9C8] bg-[#F8F2E9] text-[#A87400]">
                                <FaInstagram size={22} />
                            </span>

                            <span>
                                <span className="block font-semibold text-[#2F1A13]">Instagram</span>
                                <span className="block text-sm text-[#6B4634]">@oru.joias</span>
                            </span>
                        </a>

                        <a
                            href=""
                            className="mt-3 flex items-center gap-3 rounded-xl bg-[#FFF9F0] border border-[#D8C5A3] p-4 text-left transition hover:shadow-md"
                        >
                            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-[#E8D9C8] bg-[#F8F2E9] text-[#A87400]">
                                <Mail size={22} />
                            </span>

                            <span>
                                <span className="block font-semibold text-[#2F1A13]">E-mail</span>
                                <span className="block text-sm text-[#6B4634]">Envie sua mensagem</span>
                            </span>
                        </a>
                    </div>

                    <form action="" className="rounded-md bg-[#FFF9F0] border border-[#D8C5A3] p-5 text-left">

                        <h2 className="mb-4 text-center font-serif text-2xl text-[#A87400]">Envie uma mensagem</h2>

                        {/* campos do formulário */}

                        <label htmlFor="nome" className="mb-1 block text-sm font-medium text-[#6B4634]">Nome</label>

                        <input
                            id="nome"
                            type="text"
                            className="mb-3 block w-full rounded-md bg-[#FFF9F0] border border-[#D8C5A3] focus:border-[#A87400] focus:outline-none px-3 py-2"
                        />

                        <label htmlFor="email" className="mb-1 block text-sm font-medium text-[#6B4634]">E-mail</label>

                        <input
                            id="email"
                            type="email"
                            className="mb-3 block w-full rounded-md bg-[#FFF9F0] border border-[#D8C5A3] focus:border-[#A87400] focus:outline-none px-3 py-2"
                        />

                        <label htmlFor="Mensagem" className="mb-1 block text-sm font-medium text-[#6B4634]">Mensagem</label>
                        <textarea
                            id="mensagem"
                            rows="4"
                            className="mb-3 block w-full rounded-md bg-[#FFF9F0] border border-[#D8C5A3] focus:border-[#A87400] focus:outline-none px-3 py-2"
                        />

                        <button
                            type="submit"
                            className="w-fill rounded-md bg-[#A87400] px-4 py-2 text-white w-full py-3"
                        >
                            Enviar mensagem
                        </button>


                    </form>

                </div>

            </section>

            <section className="bg-[#3A2118] px-6 py-10 md:px-10 text-center">

                <h2 className="text-white text-3xl font-serif">
                    Conheça nossas peças
                </h2>

                <a
                    href="/colecao"
                    className="mt-6 inline-block rounded-full bg-[#FFF9F0] px-8 py-3 text-[#2F1A13] hover:bg-[#F2EBE0]"
                >
                    Ver coleção
                </a>
            </section>

            <Footer />

        </>
    )
}

export default Contact;