import logo from '../Images/Logo.png';
import { Search, Heart, ShoppingBag, Menu, X, User } from 'lucide-react';

//useState -> Guarda um valor. Quando esse valor muda, a tela redesenha pra mostrar o novo.
//useEffect -> Roda um código depois que a tela desenhou — e de novo quando algo que você listar no array final mudar. Array vazio = só na abertura.
import { useState, useEffect, useContext } from 'react';

import { Link } from 'react-router-dom';

import { supabase } from '../lib/supabase';

import CartContext from '../context/CartContext';

const links = [
  { label: 'Início', href: '/' },
  { label: 'Coleção', href: '/colecao' },
  { label: 'Sobre', href: '/sobre' },
  { label: 'Contato', href: '/contato' },
]

const acoes = [
  { label: 'Buscar', Icon: Search },
  { label: 'Favoritos', Icon: Heart },
]

function Header() {
  const [menuAberto, setMenuAberto] = useState(false)

  const toggleMenu = () => setMenuAberto(!menuAberto)

  const [usuario, setUsuario] = useState(null);

  const { setCartAberto } = useContext(CartContext);

  useEffect(() => {

    async function verificarSessao() {

      const { data } = await supabase.auth.getSession(); // getSession() pergunta ao Supabase: “tem alguém logado nesse navegador?”
      setUsuario(data.session?.user ?? null) //A resposta vem em data.session — se tiver login, dentro dela tem o user; se não tiver, session é null.
    }

    // O ?. significa “se existir, pega; se não, não quebra”. 
    // O ?? null garante que o estado fica null quando não há ninguém.

    verificarSessao();

  }, []) //O array vazio no fim significa “roda uma vez, quando a tela abre”.


  async function Sair() {

    await supabase.auth.signOut();

    setUsuario(null);
  }

  return (
    <>
      <header className="flex items-center justify-between bg-[#F7F1E8] px-4 py-4 md:px-10">
        <div className="flex items-center gap-3">
          <a
            href="/"
            className="shrink-0 rounded-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#A87400]"
          >
            <img className="h-10 w-auto object-contain md:h-12" src={logo} alt="ORU" />
          </a>
        </div>

        <ul className="hidden items-center gap-10 md:flex">
          {links.map(({ label, href }) => (
            <li key={label}>
              <a
                href={href}
                className="text-xl font-medium text-[#A87400] transition-colors hover:text-[#6B4634]"
              >
                {label}
              </a>
            </li>
          ))}
        </ul>

        <div className="ml-auto flex items-center gap-2 md:ml-0">
          {acoes.map(({ label, Icon }) => (
            <a
              key={label}
              href="#"
              aria-label={label}
              className="hidden p-2 text-[#6B4634] transition-colors hover:text-[#A87400] md:block"
            >
              <Icon className="size-6" />
            </a>
          ))}
          <button
            onClick={() => setCartAberto(true)}
            aria-label="Sacola"
            className="p-2 text-[#6B4634] transition-colors hover:text-[#A87400]"
          >
            <ShoppingBag className="size-6" />
          </button>

          {/* Header para usuario logado e deslogado */}
          {usuario ? (

            <>
              <div className='flex items-center gap-3 bg-[#2F1A13] border-[#E5D5B8] rounded-full px-3 py-1'>

                {/*h-7 w-7 + rounded-full = círculo*/}
                {/*flex items-center justify-center = letra no centro*/}
                <div className="flex h-7 w-7 items-center justify-center rounded-full bg-[#A87400] text-sm font-medium text-white">
                  {(usuario.user_metadata.nome ?? usuario.email)[0].toUpperCase()} {/*[0] pega a primeira letra, toUpperCase() deixa maiúscula*/}
                </div>

                <p className=" hidden text-sm text-white sm:block">{usuario.user_metadata.nome ?? usuario.email} </p>

                <span className="hidden h-4 w-px bg-white/30 sm:block"></span>

                <button onClick={Sair} className='font-medium text-white transition hover:text-[#C99700]'>
                  Sair
                </button>

              </div>

            </>

          ) : (

            <>
              <Link
                to="/login"
                className="font-medium text-[#2F1A13] transition hover:text-[#A87400]"
              >
                Entrar
              </Link>

              <Link to="/cadastro"
                className="rounded-full bg-[#A87400] px-5 py-2 font-medium text-white transition hover:bg-[#8A651F]"
              >
                Cadastrar
              </Link>
            </>
          )}

        </div>

        <button
          onClick={toggleMenu}
          aria-label={menuAberto ? 'Fechar menu' : 'Abrir menu'}
          aria-expanded={menuAberto}
          className="p-2 text-[#302B28] md:hidden"
        >
          {menuAberto ? <X /> : <Menu />}
        </button>
      </header >

      {menuAberto && (
        <nav className="bg-[#F7F1E8] p-6 md:hidden">
          <ul className="flex flex-col items-center gap-5">
            {links.map(({ label, href }) => (
              <li key={label}>
                <a
                  href={href}
                  onClick={toggleMenu}
                  className="block py-2 text-xl text-[#A87400] hover:text-[#6B4634]"
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      )
      }
    </>
  )
}

export default Header