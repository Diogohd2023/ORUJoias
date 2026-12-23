import { useParams, Link } from 'react-router-dom'
import { useContext, useState, useEffect } from 'react'

import { ShoppingBag } from 'lucide-react'

import Header from '../Components/Header.jsx'
import Footer from '../Components/Footer.jsx'
import Favorite from '../Components/Favorite.jsx'
import CartContext from '../context/CartContext.jsx'

import { supabase } from '../lib/supabase.js'

function Product() {

  const [produtos, setProdutos] = useState([]);

  const { adicionarAoCarrinho } = useContext(CartContext);

  useEffect(() => {

    async function buscarProdutos() {

      const { data, error } = await supabase.from("products").select("*");

      setProdutos(data ?? []);

    }

    buscarProdutos();

  }, [])

  const { id } = useParams();

  const resultado = produtos.find((produto) => produto.id === id);

  if (produtos.length === 0) {

    return (
      <main className="min-h-screen bg-[#F5EBDD] px-6 py-20 text-center text-[#3A2118]">
        <p>Carregando...</p>
      </main>
    )

  }

  if (!resultado) {

    return (
      <main className="min-h-screen bg-[#F5EBDD] px-6 py-20 text-center text-[#3A2118]">
        <p>Produto não encontrado!</p>

        <Link
          to="/colecao"
          className='mt-4 inline-block text-[#8A651F] underline'
        >
          Voltar para a coleção
        </Link>

      </main>
    )

  }

  const relacionados = produtos.filter((produto) => produto.id !== resultado.id && produto.category === resultado.category).slice(0, 3);

  const detalhes = [
    { label: "Material", valor: resultado.material || "A confirmar" },
    { label: "Categoria", valor: resultado.category },
    { label: "Tamanho", valor: resultado.sizes.join(", ") || "A confirmar" }
  ]

  return (

    <>

      <Header />

      <main className="min-h-screen bg-[#F5EBDD] px-6 py-8 md:px-10">
        <div className="mx-auto max-w-7xl">
          {/* Breadcrumb */}
          <nav className="text-sm text-[#8A6A55]">
            <Link to="/colecao" className="transition hover:text-[#8A651F]">Coleção</Link>
            {' / '}
            <span>{resultado.name}</span>
          </nav>

          {/* Produto */}
          <div className="mt-6 flex flex-col gap-10 md:flex-row md:items-start">
            <div className="w-full md:w-2/5">
              <div className="aspect-[4/5] overflow-hidden rounded-lg border border-[#6B4634]/20">
                <img
                  src={resultado.image_url}
                  alt={resultado.name}
                  className="h-full w-full object-cover"
                />
              </div>
            </div>

            <div className="w-full space-y-4 md:w-3/5">
              <p className="text-xs uppercase tracking-widest text-[#8A6A55]">
                {resultado.category}
              </p>
              <h1 className="text-3xl font-medium text-[#8A651F] md:text-4xl">
                {resultado.name}
              </h1>
              <p className="text-2xl text-[#3A2118]">{Number(resultado.price).toLocaleString("pt-BR", { style: "currency", currency: "BRL" })}</p>
              <p className="leading-relaxed text-stone-700">{resultado.description || "Peça artesanal feita à mão, com acabamento delicado para acompanhar você no dia a dia e em ocasiões especiais."}</p>

              <div className="flex items-center gap-4 pt-2">
                <button
                  onClick={() => adicionarAoCarrinho(resultado)}
                  className="flex cursor-pointer items-center gap-3 rounded-md bg-[#A87400] px-6 py-3 text-sm font-medium text-[#F7F1E8] transition hover:bg-[#8A651F]"
                >
                  Adicionar ao carrinho
                  <ShoppingBag className="size-5" />
                </button>
                <Favorite variant="produto" />
              </div>
            </div>
          </div>

          {/* Detalhes */}
          <section className="mt-16">
            <h2 className="text-3xl font-medium text-[#8A651F]">Detalhes da peça</h2>
            <div className="mt-5 grid grid-cols-1 gap-6 md:grid-cols-3">
              {detalhes.map(({ label, valor }) => (
                <div key={label} className="rounded-lg border border-[#A87400]/50 bg-white/50 p-5">
                  <span className="text-xs uppercase tracking-wider text-[#8A6A55]">{label}</span>
                  <p className="mt-2 text-lg font-medium capitalize text-[#3A2118]">{valor}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Relacionados */}
          <section className="mt-16">
            <h2 className="text-3xl font-medium text-[#8A651F]">Você também pode gostar</h2>
            <div className="mt-5 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {relacionados.map(p => (
                <article key={p.id} className="group rounded-xl bg-[#F7F1E8] transition hover:shadow-lg">
                  <div className="aspect-square overflow-hidden rounded-t-xl">
                    <img
                      src={p.image_url}
                      alt={p.name}
                      className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="p-4">
                    <p className="text-xs capitalize text-[#8A6A55]">{p.category}</p>
                    <h3 className="text-xl font-medium text-[#3A2118]">{p.name}</h3>
                    <p className="text-lg text-[#3A2118]">{Number(p.price).toLocaleString("pt-BR", { style: "currency", currency: "BRL" })}</p>
                    <Link
                      to={`/produto/${p.id}`}
                      className="mt-4 inline-block border border-[#A87400] px-5 py-3 text-sm font-medium text-[#8A651F] transition hover:bg-[#A87400] hover:text-[#F7F1E8]"
                    >
                      Ver produto
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          </section>
        </div>
      </main>

      <Footer />

    </>
  )
}


export default Product;