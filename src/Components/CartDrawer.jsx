import { useContext, useEffect } from "react";
import CartContext from "../context/CartContext";

function CartDrawer() {
  const { cart, cartAberto, setCartAberto, alterarQuantidade, removerItem } = useContext(CartContext);

  const subtotal = cart.reduce((soma, item) => soma + Number(item.price) * item.quantidade, 0);
  const mensagem = cart.map((item) => `${item.quantidade} x ${item.name}`).join("\n");

  useEffect(() => {

    document.body.style.overflow = cartAberto ? "hidden" : "";

    return () => {

      document.body.style.overflow = "";

    };

  }, [cartAberto])

  return (
    <>
      {cartAberto && (
        <>
          <div className="fixed inset-0 z-40 bg-black/40" onClick={() => setCartAberto(false)} />
          <aside className="fixed right-0 top-0 z-50 flex h-full w-full max-w-[28rem] flex-col overflow-x-hidden bg-[#FFF9F0]">
            <div className="flex items-center justify-between border-b border-[#E5D5B8] px-6 pb-4 pt-6">
              <h2 className="font-serif text-3xl text-[#2F1A13]">Seu carrinho ({cart.length})</h2>
              <button className="size-6" onClick={() => setCartAberto(false)}>X</button>
            </div>

            {cart.length === 0 ? (
              <p className="py-10 text-center text-[#6B4634]">Seu carrinho está vazio</p>
            ) : (
              <>
                <div className="flex flex-1 flex-col overflow-y-auto px-6">
                  {cart.map((item) => (
                    <div key={item.id} className="flex gap-4 border-b border-[#E5D5B8] py-4">
                      <img src={item.image_url} alt={item.name} className="h-24 w-24 rounded-xl object-cover" />
                      <div className="flex-1">
                        <p className="font-serif text-xl text-[#2F1A13]">{item.name}</p>
                        <p className="pt-2 text-lg text-[#2F1A13]">
                          {Number(item.price).toLocaleString("pt-BR", { style: "currency", currency: "BRL" })}
                        </p>
                        <div className="flex flex-col items-end gap-1 pt-3">
                          <div className="flex items-center gap-4 rounded-lg border border-[#E5D5B8] px-4 py-1">
                            <button onClick={() => alterarQuantidade(item.id, -1)} className="text-[#6B4634]">-</button>
                            <p>{item.quantidade}x</p>
                            <button onClick={() => alterarQuantidade(item.id, 1)} className="text-[#6B4634]">+</button>
                          </div>
                          <button onClick={() => removerItem(item.id)} className="cursor-pointer text-sm text-[#6B4634] underline">
                            Remover
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="border-t border-[#E5D5B8] bg-[#F7F1E8] px-6 pb-6 pt-4">
                  <div className="flex items-center justify-between">
                    <span className="text-lg font-medium text-[#2F1A13]">Subtotal:</span>
                    <span className="text-lg font-semibold text-[#A87400]">
                      {Number(subtotal).toLocaleString("pt-BR", { style: "currency", currency: "BRL" })}
                    </span>
                  </div>
                  <p className="mt-2 text-center">Frete calculado no atendimento.</p>
                  <a
                    href={`https://wa.me/5521969003147?text=${encodeURIComponent(`Olá! Quero pedir:\n${mensagem}`)}`}
                    target="_blank"
                    className="mt-4 block w-full rounded-xl bg-gradient-to-r from-[#8A651F] via-[#C99700] to-[#8A651F] py-3 text-center font-medium text-white hover:brightness-95"
                  >
                    Finalizar pelo WhatsApp
                  </a>
                  <button onClick={() => setCartAberto(false)} className="mt-3 w-full cursor-pointer text-center text-sm text-[#6B4634] underline">
                    ou continue comprando
                  </button>
                </div>
              </>
            )}
          </aside>
        </>
      )}
    </>
  );
}

export default CartDrawer;