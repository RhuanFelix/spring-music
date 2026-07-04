import React from "react";
import { Link } from "react-router-dom";

function Header() {
  return (
    <header className="header">
      {/* Abraçamos o h1 com o Link apontando para a raiz "/" */}
      <Link to="/" style={{ textDecoration: 'none', color: 'inherit' }}>
        <h1>Spring Music</h1>
      </Link>
      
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