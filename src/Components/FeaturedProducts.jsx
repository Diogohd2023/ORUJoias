import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'

import { supabase } from '../lib/supabase'

import Favorite from '../Components/Favorite'

function Featured() {

  const [produtos, setProdutos] = useState([]);

  useEffect(() => {

    async function buscarProdutos() {

      const { data, error } = await supabase.from("products").select("*");

      setProdutos(data ?? []);

    }

    buscarProdutos();

  }, [])

  const destaques = produtos.filter((produto) => produto.featured).slice(0, 3)



  return (
    <section id="colecao" className="bg-[#F7F1E8] px-6 py-16 md:px-10">
      <div className="mx-auto max-w-7xl">
        <div className="flex items-center gap-3">
          <span className="h-px w-8 bg-[#A87400]"></span>
          <span className="text-xs tracking-[0.3em] text-[#A87400]">COLEÇÃO</span>
        </div>

        <div className="flex items-end justify-between">
          <h2 className="font-serif text-4xl leading-tight text-[#6B4634] md:text-5xl">
            Peças em <br />
            <span className="italic text-[#A87400]">destaque</span>
          </h2>

          <Link to="/colecao"
            className="font-medium text-[#6B4634] transition hover:text-[#A87400]"
          >
            Ver todos →
          </Link>

        </div>

        <div className="mt-10 grid grid-cols-1 justify-center gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {destaques.map(produto => (
            <article
              key={produto.id}
              className="group rounded-xl bg-[#F7F1E8] transition hover:shadow-lg"
            >
              <div className="relative aspect-[5/4] overflow-hidden rounded-t-xl">
                <img
                  src={produto.image_url}
                  alt={produto.name}
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                />
                <Favorite />
              </div>

              <div className="p-4">
                <p className="text-xs capitalize text-[#8A6A55]">{produto.category}</p>
                <h3 className="mt-2 text-2xl font-medium text-[#8A651F]">
                  {produto.name}
                </h3>

                <div className="mt-4 flex items-center justify-between">
                  <p className="text-xl text-[#3A2118]">{Number(produto.price).toLocaleString("pt-BR", { style: "currency", currency: "BRL" })}</p>

                  <Link to={`/produto/${produto.id}`}
                    className="border border-[#A87400] px-5 py-3 text-sm font-medium text-[#8A651F] transition hover:bg-[#A87400] hover:text-[#F7F1E8]"
                  >
                    Ver produto
                  </Link>

                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Featured