import logo from '../Images/Logo.png';
import { Search, Heart, ShoppingBag, Menu, X } from 'lucide-react';
import { useState } from 'react';

import { Link } from 'react-router-dom';

const links = [
  { label: 'Início', href: '/' },
  { label: 'Coleção', href: '/colecao' },
  { label: 'Sobre', href: '/sobre' },
  { label: 'Contato', href: '/contato' },
]

const acoes = [
  { label: 'Buscar', Icon: Search },
  { label: 'Favoritos', Icon: Heart },
  { label: 'Sacola', Icon: ShoppingBag },

]

function Header() {
  const [menuAberto, setMenuAberto] = useState(false)

  const toggleMenu = () => setMenuAberto(!menuAberto)

  return (
    <>
      <header className="flex items-center justify-between bg-[#F7F1E8] px-6 py-4 md:px-10">
        <div className="flex items-center gap-3">
          <a
            href="/"
            className="shrink-0 rounded-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#A87400]"
          >
            <img className="h-14 w-auto object-contain md:h-12" src={logo} alt="ORU" />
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

        <div className="hidden items-center gap-2 md:flex">
          {acoes.map(({ label, Icon }) => (
            <a
              key={label}
              href="#"
              aria-label={label}
              className="p-2 text-[#6B4634] transition-colors hover:text-[#A87400]"
            >
              <Icon className="size-6" />
            </a>
          ))}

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
        </div>

        <button
          onClick={toggleMenu}
          aria-label={menuAberto ? 'Fechar menu' : 'Abrir menu'}
          aria-expanded={menuAberto}
          className="p-2 text-[#302B28] md:hidden"
        >
          {menuAberto ? <X /> : <Menu />}
        </button>
      </header>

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
      )}
    </>
  )
}

export default Header