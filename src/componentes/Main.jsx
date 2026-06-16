import React from "react";
import { Link } from "react-router-dom";

function Main() {
  return (
    <main className="main">
      <h2>Temporada 2025</h2>
      <h1>Spring Music Festival</h1>
      <p>
        Vote nos seus artistas favoritos e ajude a decidir quem vai subir ao
        palco!
      </p>

      <div className="buttons">
        <Link to="/ranking" className="btn btn-ranking">
          Ver Ranking
        </Link>
        <Link to="/participar" className="btn btn-participar">
          Participar agora
        </Link>
      </div>

      <div className="stats">
        <div>
          <span className="number">3</span>
          <span>Eventos</span>
        </div>
        <div>
          <span className="number">3</span>
          <span>Artistas</span>
        </div>
        <div>
          <span className="number">1</span>
          <span>Votos</span>
        </div>
      </div>
    </main>
  );
}

export default Main;
