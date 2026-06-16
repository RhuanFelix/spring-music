import React from "react";
import { Link } from "react-router-dom";

function Header() {
  return (
    <header className="header">
      <h1>Spring Music</h1>
      <nav>
        <Link to="/ranking">Ranking</Link>
        <Link to="/login">Entrar</Link>
        <Link to="/cadastro" className="btn-cadastrar">
          Cadastrar
        </Link>
      </nav>
    </header>
  );
}

export default Header;
