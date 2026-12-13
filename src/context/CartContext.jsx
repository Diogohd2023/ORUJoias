// Importando o mecanismo que permite compartilhar o estado do carrinho
import { createContext } from "react";
//importando o hook useState para armazenar o estado do carrinho
import { useState } from "react";

//Variavel que cria o contexto do carrinho
const CartContext = createContext()

//Função que disponibiliza o estado do carrinho aos componentes filhos pelo Context API
function CartProvider ({children}) {

//Estado inicial do carrinho
const [cart, setCart] = useState([])

return (
    
    // Disponibiliza o carrinho (cart) e a função para alterá-lo (setCart) aos componentes filhos 
    <CartContext.Provider value={ {cart , setCart} }>
        {children}
    </CartContext.Provider>
)

}

export default CartContext

export { CartProvider}