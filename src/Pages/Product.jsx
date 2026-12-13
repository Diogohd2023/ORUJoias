import { useParams, Link } from 'react-router-dom'
import { useContext } from 'react'
import { ShoppingBag } from 'lucide-react'
import produtos from '../data/Products'
import Favorite from '../Components/Favorite.jsx'
import CartContext from '../context/CartContext.jsx'

function Product() {
  const { setCart } = useContext(CartContext)
  const { id } = useParams()
  const resultado = produtos.find(p => p.id === Number(id))

  if (!resultado) {
    return (
      <main className="min-h-screen bg-[#F5EBDD] px-6 py-20 text-center text-[#3A2118]">
        <p>Produto não encontrado.</p>
        <Link to="/" className="mt-4 inline-block text-[#8A651F] underline">
          Voltar para a loja
        </Link>
      </main>
    )
  }

  const relacionados = produtos.filter(p => p.id !== resultado.id).slice(0, 3)

  function adicionarAoCarrinho() {
    // Ajuste conforme o formato do seu carrinho
    setCart(atual => [...atual, resultado])
  }

  const detalhes = [
    { label: 'Material', valor: resultado.material },
    { label: 'Cor', valor: resultado.cor },
    { label: 'Acabamento', valor: resultado.acabamento },
  ]

  return (
    <main className="min-h-screen bg-[#F5EBDD] px-6 py-8 md:px-10">
      <div className="mx-auto max-w-7xl">
        {/* Breadcrumb */}
        <nav className="text-sm text-[#8A6A55]">
          <Link to="/" className="transition hover:text-[#8A651F]">Coleção</Link>
          {' / '}
          <span>{resultado.nome}</span>
        </nav>

        {/* Produto */}
        <div className="mt-6 flex flex-col gap-10 md:flex-row md:items-start">
          <div className="w-full md:w-1/2">
            <div className="aspect-[4/5] overflow-hidden rounded-lg border border-[#6B4634]/20">
              <img
                src={resultado.imagem}
                alt={resultado.nome}
                className="h-full w-full object-cover"
              />
            </div>
          </div>

          <div className="w-full space-y-4 md:w-1/2">
            <p className="text-xs uppercase tracking-widest text-[#8A6A55]">
              {resultado.categoria}
            </p>
            <h1 className="text-3xl font-medium text-[#8A651F] md:text-4xl">
              {resultado.nome}
            </h1>
            <p className="text-2xl text-[#3A2118]">{resultado.preco}</p>
            <p className="leading-relaxed text-stone-700">{resultado.descricao}</p>

            <div className="flex items-center gap-4 pt-2">
              <button
                onClick={adicionarAoCarrinho}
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
                <p className="mt-2 text-lg font-medium text-[#3A2118]">{valor}</p>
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
                <div className="aspect-[4/5] overflow-hidden rounded-t-xl">
                  <img
                    src={p.imagem}
                    alt={p.nome}
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="p-4">
                  <p className="text-xs text-[#8A6A55]">{p.categoria}</p>
                  <h3 className="text-xl font-medium text-[#3A2118]">{p.nome}</h3>
                  <p className="text-lg text-[#3A2118]">{p.preco}</p>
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
  )
}

export default Product