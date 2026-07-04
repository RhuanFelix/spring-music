import React from "react";
import { Outlet } from "react-router-dom"; // Importamos o Outlet
import Header from "../componentes/Header";
import Footer from "../componentes/Footer";

function Layout() {
  return (
    <div id="layout">
      <Header />
      
      {/* O Outlet vai renderizar dinamicamente Main, Cadastro ou Login aqui dentro */}
      <main>
        <Outlet />
      </main>
      
      <Footer />
    </div>
  );
}

export default Layout;