import Header from "../../Components/Header";

import { Sparkle, Eye, Mail, User } from "lucide-react";

import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";

import imagem from "../../Images/oru-login-lateral.webp";
import Footer from "../../Components/Footer";

import { supabase } from "../../lib/supabase";

function Cadastro() {

    const [nome, setNome] = useState("");
    const [email, setEmail] = useState("");
    const [senha, setSenha] = useState("");
    const [confirmarSenha, setConfirmarSenha] = useState("");
    const [mostrarSenha, setMostrarSenha] = useState(false);
    const [mostrarConfirmarSenha, setMostrarConfirmarSenha] = useState(false);

    const [erro, setErro] = useState("");
    const [sucesso, setSucesso] = useState("");

    const navigateCadastro = useNavigate();

    async function Cadastrar(e) {

        e.preventDefault()

        if (nome.trim().length === 0 || email.trim().length === 0 || senha.length === 0 || confirmarSenha.length === 0) {
            setErro("Preencha todos os campos!")

            return;
        }

        if (nome.trim().length < 2) {
            setErro("Insira um nome válido com pelo menos 2 caracteres!");

            return;
        }

        if (email.trim().length === 0 || !email.includes("@")) {
            setErro("Digite um e-mail válido!");

            return;
        }

        if (senha.length < 6) {
            setErro("A senha deve ter pelo menos 6 caracteres!");

            return;
        }


        if (senha !== confirmarSenha) {

            setErro("As senhas não coincidem!");

            return;
        }


        setErro("");

        const { error } = await supabase.auth.signUp({
            email: email.trim(),
            password: senha,
            
            options: {
                data: 
                {
                    nome: nome.trim()
                }
            }
        });

        if (error) {
            setErro(error.message);

            return;
        }

        setSucesso("Conta criada! Confirme pelo link que enviamos pro seu e-mail.");

        setTimeout(() => {
            navigateCadastro('/login');
        }, 3000);

    }


    return (
        <>

            <Header />

            <section className="bg-[#FFF9F0] px-6 py-16 md:px-10">

                <div className="mx-auto max-w-7xl grid grid-cols-1 md:grid-cols-2 justify-center ">

                    <form onSubmit={Cadastrar} noValidate className="bg-[#FFF9F0] border border-[#D8C5A3] p-10 text-left mx-auto w-full max-w-xl rounded-xl ">

                        <div className="flex justify-center items-center gap-4 mb-3">

                            <span className="h-px w-16 bg-[#E5D5B8]"></span>
                            <Sparkle className="h-5 w-5 text-[#A87400]" />
                            <span className="h-px w-16 bg-[#E5D5B8]"></span>

                        </div>

                        <div className="text-center " >
                            <h1 className="text-4xl md:text-5xl font-serif italic text-[#2F1A13]">Criar Conta</h1>
                            <p className="text-base mt-2 text-[#6B4634]">Preencha seus dados para criar sua conta</p>
                        </div>

                        <label htmlFor="nome" className="block mb-1 mt-6">Nome</label>

                        <div className="relative">

                            <User className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-[#A87400]" />
                            <input
                                value={nome}
                                onChange={(e) => setNome(e.target.value)}
                                id="nome"
                                type="text"
                                autoComplete="name"
                                placeholder="Seu nome"
                                className="w-full rounded-xl border border-[#E5D5B8] bg-white py-3 pl-11 pr-4 outline-none focus:border-[#A87400] "
                            />

                        </div>


                        <label htmlFor="email" className="block mb-1 mt-6">E-mail</label>

                        <div className="relative">

                            <Mail className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-[#A87400]" />
                            <input
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                id="email"
                                type="email"
                                autoComplete="email"
                                placeholder="seu@email.com"
                                className="w-full rounded-xl border border-[#E5D5B8] bg-white py-3 pl-11 pr-4 outline-none focus:border-[#A87400] "
                            />

                        </div>

                        <label htmlFor="senha" className="block mb-1 mt-6">Senha</label>

                        <div className="relative">

                            <input
                                value={senha}
                                onChange={(e) => setSenha(e.target.value)}
                                id="senha"
                                type={mostrarSenha ? 'text' : 'password'}
                                autoComplete="new-password"
                                className="w-full rounded-xl border border-[#E5D5B8] bg-white py-3 pl-4 pr-11 outline-none focus:border-[#A87400] "
                            />
                            <button onClick={() => setMostrarSenha(!mostrarSenha)} type="button" aria-label="Mostrar senha" className="absolute right-4 top-1/2 -translate-y-1/2">
                                <Eye className="h-5 w-5 text-[#A87400] cursor-pointer" />
                            </button>

                        </div>

                        <label htmlFor="confirmar-senha" className="block mb-1 mt-6">Confirmar Senha</label>

                        <div className="relative">

                            <input
                                value={confirmarSenha}
                                onChange={(e) => setConfirmarSenha(e.target.value)}
                                id="confirmar-senha"
                                type={mostrarConfirmarSenha ? 'text' : 'password'}
                                autoComplete="new-password"
                                className="w-full rounded-xl border border-[#E5D5B8] bg-white py-3 pl-4 pr-11 outline-none focus:border-[#A87400] "
                            />
                            <button onClick={() => setMostrarConfirmarSenha(!mostrarConfirmarSenha)} type="button" aria-label="Mostrar senha" className="absolute right-4 top-1/2 -translate-y-1/2">
                                <Eye className="h-5 w-5 text-[#A87400] cursor-pointer" />
                            </button>

                        </div>

                        {erro && <p className="text-red-600 text-sm mt-2 text-center">{erro}</p>}
                        {sucesso && <p className="text-green-700 text-sm mt-2 text-center">{sucesso}</p>}

                        <button type="submit" className="w-full bg-gradient-to-r from-[#8A651F] via-[#C99700] to-[#8A651F] mt-5 text-white p-3 rounded-md transition hover:brightness-95">
                            Cadastrar
                        </button>

                        <p className="flex justify-center mt-6 gap-2">

                            Já tenho conta?
                            <span>

                                <Link
                                    to="/login"
                                    className="text-[#A87400]" >
                                    Entrar
                                </Link>

                            </span>
                        </p>

                    </form>

                    <img src={imagem} alt="Colar dourado artesanal ORU" className="hidden h-full w-full rounded-xl object-cover md:block" />

                </div>

            </section>

            <Footer />

        </>
    )
}

export default Cadastro;