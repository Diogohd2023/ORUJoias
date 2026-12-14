import logo from '../Images/Logo.png'

import { FaWhatsapp, FaInstagram } from 'react-icons/fa';


function Footer() {

    return (

        <footer className="bg-[#2F1A13] text-[#B8A99A] border-t border-[#A87400]/40">

            <div className="mx-auto max-w-7xl grid grid-cols-1 gap-8 px-6 py-12 md:grid-cols-2 md:px-10 lg:grid-cols-[2fr_1fr_1fr_1.2fr] ">

                <div className="flex flex-col items-start gap-3">
                    <a href="/" className="shrink-0">
                        <img
                            className="h-12 w-auto object-contain md:h-12 "
                            src={logo}
                            alt="ORU" />
                    </a>
                    <p className="max-w-xs font-serif text-base leading-relaxed text-[#F2EBE0]">
                        O significado tem valor inestimável
                    </p>

                    <p className='max-w-xs text-sm leading-relaxed text-[#B8A99A]'>
                        Bijuterias feitas à mão com amor e materiais nobres para quem valoriza o
                        artesanal e o exclusivo.
                    </p>

                    <div className='flex items-center gap-3'>

                        <a
                            href='https://wa.me/5521969003147'
                            target='_blank'
                            rel='noopener noreferrer'
                            aria-label='WhatsApp da ORU'
                            className='flex h-11 w-11 items-center justify-center rounded-full border border-[#6B4634]/60 text-[#B8A99A] transition hover:border-[#D4A72C] hover:text-[#F2D77A]'
                        >
                            <FaWhatsapp />
                        </a>

                        <a
                            href='https://www.instagram.com/oru.joias/'
                            target='_blank'
                            rel='noopener noreferrer'
                            aria-label='Instagram da ORU'
                            className='flex h-11 w-11 items-center justify-center rounded-full border border-[#6B4634]/60 text-[#B8A99A] transition hover:border-[#D4A72C] hover:text-[#F2D77A]'
                        >
                            <FaInstagram />
                        </a>

                    </div>

                </div>

                <div>

                    <h3 className='text-[#D4A72C]'>NAVEGAÇÃO</h3>

                    <ul className='mt-3 flex flex-col gap-3'>
                        <li><a href="/" className="hover:text-[#F2D77A]">Início</a></li>
                        <li><a href="/colecao" className="hover:text-[#F2D77A]">Coleção</a></li>
                        <li><a href="/sobre" className="hover:text-[#F2D77A]">Sobre nós</a></li>
                        <li><a href="/contato" className="hover:text-[#F2D77A]">Contato</a></li>
                    </ul>

                </div>

                <div>

                    <h3 className='text-[#D4A72C]'>CATEGORIAS </h3>

                    <ul className='mt-3 flex flex-col gap-3'>
                        <li><a href="/colecao?cat=colares" className="hover:text-[#F2D77A]">Colares</a></li>
                        <li><a href="/colecao?cat=brincos" className="hover:text-[#F2D77A]">Brincos</a></li>
                        <li><a href="/colecao?cat=aneis" className="hover:text-[#F2D77A]">Anéis</a></li>
                        <li><a href="/colecao?cat=pulseiras" className="hover:text-[#F2D77A]">Pulseiras</a></li>
                    </ul>

                </div>

                <div>

                    <h3 className='text-[#D4A72C]'>CONTATO</h3>

                    <p className='mt-3'>WHATSAPP</p>

                    <a
                        href="https://wa.me/5521969003147"
                        target="_blank"
                        rel="noopener noreferrer"
                        className='mt-2 flex items-center gap-2 hover:text-[#F2D77A]'
                    >
                        <FaWhatsapp className='h-6 w-6' />
                        <span>(21) 96900-3147</span>
                    </a>

                    <p className='mt-3'>E-MAIL</p>

                    <a
                        href="mailto:contato@orubijuterias.com.br"
                        className='hover:text-[#F2D77A]'
                    >
                        contato@orubijuterias.com.br
                    </a>

                    <p className='mt-3'>ATENDIMENTO</p>

                    <p>Seg a Sex, das 9h às 18h</p>

                </div>

            </div>

            <div className='border-t border-[#A87400]/30'>

                <div className='mx-auto flex max-w-7xl items-center justify-between px-6 py-5 md:px-10'>

                    <p>© 2026 ORU. Todos os direitos reservados.</p>

                    <div className='flex gap-6'>

                        <a
                            href="/privacidade"
                            className='hover:text-[#F2D77A]'
                        >
                            Privacidade
                        </a>

                        <a
                            href="/termos"
                            className='hover:text-[#F2D77A]'
                        >
                            Termos
                        </a>

                    </div>

                </div>

            </div>

        </footer >
    )
}

export default Footer;