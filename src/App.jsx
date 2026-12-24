import Home from "./Pages/Home";
import Product from "./Pages/Product";

import Header from "./Components/Header";
import Hero from "./Components/Hero";

import Login from "./Pages/Login/Login";
import Cadastro from "./Pages/Cadastro/Cadastro";

import Collection from "./Pages/Coleção/Collection";
import About from "./Pages/Sobre/About";
import Contact from "./Pages/Contato/Contact";

import { CartProvider } from "./context/CartContext";
import CartDrawer from "./Components/CartDrawer";

import { BrowserRouter } from 'react-router-dom';
import { Routes } from 'react-router-dom';
import { Route } from 'react-router-dom';

function App() {


  return (
    <>

      <CartProvider >

        <BrowserRouter>

        <CartDrawer></CartDrawer>

          <Routes>

            <Route path="/" element={<Home />} />

            <Route path="/login" element={<Login />} />

            <Route path="/cadastro" element={<Cadastro />} />

            <Route path="/produto/:id" element={<Product />} />

            <Route path="/colecao" element={<Collection />} />

            <Route path="/sobre" element={<About />} />

            <Route path="/contato" element={<Contact />} />

          </Routes>

        </BrowserRouter>


      </CartProvider>
    </>
  )
}

export default App
