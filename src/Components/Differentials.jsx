import { HandHeart, Sparkles, Gem, MessageCircleHeart } from "lucide-react";

const diferenciais = [
    { titulo: "Produção artesanal", texto: "Cada peça é feita à mão com cuidado e atenção aos detalhes.", icone: HandHeart },
    { titulo: "Peças exclusivas", texto: "Designs autorais criados para destacar sua personalidade.", icone: Sparkles },
    { titulo: " Materiais nobres", texto: "Materiais selecionados para unir beleza, qualidade e durabilidade.", icone: Gem },
    { titulo: "Atendimento pessoal", texto: "Um atendimento próximo para ajudar você a encontrar a peça ideal.", icone: MessageCircleHeart }
]


function Differentials() {

    return (

        <section className=" bg-[#3A2118] px-6 py-16 md:px-10">

            <div className="mx-auto max-w-7xl">

                <div className="flex items-center justify-center gap-3" >

                    <span className="h-px w-7 bg-[#A87400]" />
                    <h3 className="text-xs tracking-[0.3em] text-[#A87400]">DIFERENCIAIS</h3>
                    <span className="h-px w-7 bg-[#A87400]" />

                </div>

                <h2 className="text-center mt-5 font-serif text-4xl text-white">Por que escolher a
                    <span className="text-[#D4A72C]"> ORU</span>
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mt-12">

                    {diferenciais.map((diferencial) => {

                        const Icone = diferencial.icone;

                        return (

                            <div key={diferencial.titulo} className="border border-[#A87400]/40 rounded-2xl p-6" >
                                <Icone className="mx-auto mb-4 h-8 w-8 text-[#D4A72C]" aria-hidden="true" />
                                <h3 className="text-center font-serif text-xl text-white">{diferencial.titulo}</h3>
                                <p className="text-center mt-3 text-sm leading-relaxed text-white/70">{diferencial.texto}</p>
                            </div>
                            
                        );
                    })}

                </div>

            </div>
        </section>
    )
}

export default Differentials;
