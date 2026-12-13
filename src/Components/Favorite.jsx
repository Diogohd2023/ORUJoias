//Importando o icone de coração
import { Heart } from "lucide-react"

import { useState } from "react"

function Favorite({ variant }) {

    // Estado para coração preenchido
    const [Favorited, setFavorited] = useState(false)

    // Função de coração clicado
    function ClickedHeart() {
      setFavorited(!Favorited)
    }

    return (
      <button
        onClick={ClickedHeart}
        className={`${variant === "produto" ? "" : "absolute top-3 right-3"} rounded-full bg-white/80 hover:bg-white transition cursor-pointer`}
      >
        
        <Heart
          fill={Favorited ? "#ef4444" : "none"}
          size={30}
          className={Favorited ? "text-red-500" : "text-[#6B4634]"}
        />
      </button>
    )
  }


  export default Favorite