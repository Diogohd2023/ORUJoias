// Importando o mecanismo que permite compartilhar o estado do carrinho
import { createContext } from "react";
//importando o hook useState para armazenar o estado do carrinho
import { useState } from "react";
import produtos from "../data/Products";
import { Filter } from "lucide-react";

//Variavel que cria o contexto do carrinho
const CartContext = createContext() //Cria o "canal" do carrinho — um lugar compartilhado que qualquer componente pode acessar, sem passar props de pai pra filho.

//Função que disponibiliza o estado do carrinho aos componentes filhos pelo Context API
function CartProvider({ children }) { // {children} é tudo que fica dentro do Provider no App — ou seja, o site inteiro.

    //Estado inicial do carrinho
    const [cart, setCart] = useState([]);

    const [cartAberto, setCartAberto] = useState(false);

    function alterarQuantidade(id, delta) { // delta -> É o "quanto muda"
        //  Botão + manda delta = 1
        //  Botão - manda delta = -1

        setCart(
            cart.map((item) =>
                item.id === id
                    ? { ...item, quantidade: item.quantidade + delta }
                    : item
            )
            .filter((item) => item.quantidade > 0)
        );

    }

    function adicionarAoCarrinho(produto) {

        //Se o produto ja estiver no carrinho
        const produtoExistente = cart.find((item) => item.id === produto.id)

        //Se o produto ja existir
        if (produtoExistente) {

            //setCart -> função que troca o estado do carrinho
            setCart(cart.map((item) =>   //map cria um novo array com a quantidade atualizada

                item.id === produto.id
                    // Se já está no carrinho, só aumenta a quantidade
                    ? { ...item, quantidade: item.quantidade + 1 }
                    // os outros itens voltam iguais
                    : item
            ))
        }
        //Senão
        else {

            //...cart -> espalha os itens que já estavam
            setCart([...cart, { ...produto, quantidade: 1 }]); //{ ...produto, quantidade: 1 } -> copia o produto e acrescenta o campo quantidade
        }

        setCartAberto(true);

    }

    function removerItem(id) {

        setCart(cart.filter((item) => (

             item.id !== id 
        )))
        
    }

    return (

        // Disponibiliza o carrinho (cart) e a função para alterá-lo (setCart) aos componentes filhos 
        <CartContext.Provider value={{ cart, adicionarAoCarrinho, cartAberto, setCartAberto, alterarQuantidade, removerItem}}>
            {children}
        </CartContext.Provider>
    )

}

export default CartContext;

export { CartProvider };