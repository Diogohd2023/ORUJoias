import Header from "../../Components/Header";
import Footer from "../../Components/Footer";

import imagem from '../../Images/oru-login-lateral.webp'

import { Mail, Eye, Sparkle } from "lucide-react";

import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";

import { supabase } from "../../lib/supabase";



function Login() {

    const [email, setEmail] = useState("");
    const [senha, setSenha] = useState("");
    const [mostrarSenha, setMostrarSenha] = useState(false);
    const [erro, setErro] = useState("");

    const navigateLogin = useNavigate();

    async function enviarFormulario(e) {

        e.preventDefault()

        if (email.trim().length === 0 || senha.length === 0) {
            setErro("Preencha os campos!")

            return;
        }

        if (!email.includes("@")) {
            setErro("Digite um e-mail válido!");

            return
        }

        setErro("");


        const { error } = await supabase.auth.signInWithPassword({
            email: email.trim(),
            password: senha
        });

        if (error) {
            setErro(error.message);

            return;
        }

        console.log(email);
        console.log(senha);
        console.log("Logado com sucesso!");

        navigateLogin("/");
    }


    return (
        <>

            <Header />

            <section className="bg-[#FFF9F0] px-6 py-16 md:px-10">

                <div className="mx-auto max-w-7xl grid grid-cols-1 md:grid-cols-2 justify-center ">

                    <form onSubmit={enviarFormulario} noValidate className="bg-[#FFF9F0] border border-[#D8C5A3] p-10 text-left mx-auto w-full max-w-xl rounded-xl ">

                        <div className="flex justify-center items-center gap-4 mb-3">

                            <span className="h-px w-16 bg-[#E5D5B8]"></span>
                            <Sparkle className="h-5 w-5 text-[#A87400]" />
                            <span className="h-px w-16 bg-[#E5D5B8]"></span>

                        </div>

                        <div className="text-center " >
                            <h1 className="text-4xl md:text-5xl font-serif italic text-[#2F1A13]">Que bom te ver de volta</h1>
                            <p className="text-base mt-2 text-[#6B4634]">Entre para acompanhar suas peças favoritas</p>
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
                                autoComplete="current-password"
                                className="w-full rounded-xl border border-[#E5D5B8] bg-white py-3 pl-4 pr-11 outline-none focus:border-[#A87400] "
                            />
                            <button onClick={() => setMostrarSenha(!mostrarSenha)} type="button" aria-label="Mostrar senha" className="absolute right-4 top-1/2 -translate-y-1/2">
                                <Eye className="h-5 w-5 text-[#A87400] cursor-pointer" />
                            </button>

                        </div>

                        <Link
                            to="/"
                            className="mt-2 block text-right text-sm text-[#6B4634] hover:text-[#A87400]" >
                            Esqueci a senha
                        </Link>

                        {erro && <p className="text-red-600 text-sm mt-2 text-center">{erro}</p>}

                        <button type="submit" className="w-full bg-gradient-to-r from-[#8A651F] via-[#C99700] to-[#8A651F] mt-5 text-white p-3 rounded-md transition hover:brightness-95">
                            Entrar
                        </button>

                        <div className="flex items-center justify-center gap-4 mt-8">

                            <span className="h-px w-60 bg-[#D8C5A3]" />
                            <span>ou</span>
                            <span className="h-px w-60 bg-[#D8C5A3]" />

                        </div>

                        <p className="flex justify-center mt-6 gap-2">

                            Ainda não tem conta?
                            <span>

                                <Link
                                    to="/cadastro"
                                    className="text-[#A87400]" >
                                    Cadastre-se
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

export default Login;