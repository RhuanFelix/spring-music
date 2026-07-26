import React from "react";
import { Link } from "react-router-dom";

function Main() {
  const eventos = [
    {
      id: 1,
      titulo: "Spring Music Festival 2025 – São Paulo",
      local: "Parque Villa-Lobos, São Paulo",
      data: "14 de novembro de 2025",
      inscritos: "2 artistas inscritos",
      descricao: "O maior festival de música da primavera! Artistas locais e nacionais se apresentam ao ar livre.",
      status: "Encerrado",
    },
    {
      id: 2,
      titulo: "Spring Music Festival 2025 – Rio de Janeiro",
      local: "Parque Flamengo, Rio de Janeiro",
      data: "21 de novembro de 2025",
      inscritos: "1 artistas inscritos",
      descricao: "A beleza do Rio encontra a melhor música em um evento inesquecível.",
      status: "Encerrado",
    },
    {
      id: 3,
      titulo: "Spring Music Festival 2025 – Curitiba",
      local: "Ópera de Arame, Curitiba",
      data: "05 de dezembro de 2025",
      inscritos: "0 artistas inscritos",
      descricao: "Um cenário único para descobrir novos talentos da música brasileira.",
      status: "Encerrado",
    },
  ];

  return (
    <main>
      {/* Hero / Banner Roxo */}
      <section className="hero-section">
        <div className="badge-temporada">🎵 Temporada 2025</div>
        <h1 className="hero-title">Spring Music Festival</h1>
        <p className="hero-subtitle">
          Vote nos seus artistas favoritos e ajude a decidir quem vai subir ao palco!
        </p>
        <div className="hero-buttons">
          <Link to="/ranking" className="btn-hero-white">
            🏆 Ver Ranking
          </Link>
          <Link to="/cadastro" className="btn-hero-outline">
            Participar agora →
          </Link>
        </div>
      </section>

      {/* Métricas */}
      <section className="stats-container">
        <div className="stat-item">
          <div className="stat-icon">📅</div>
          <div className="stat-number">3</div>
          <div className="stat-label">Eventos</div>
        </div>
        <div className="stat-item">
          <div className="stat-icon">🎵</div>
          <div className="stat-number">3</div>
          <div className="stat-label">Artistas</div>
        </div>
        <div className="stat-item">
          <div className="stat-icon">👥</div>
          <div className="stat-number">1</div>
          <div className="stat-label">Votos</div>
        </div>
      </section>

      {/* Próximos Eventos */}
      <section className="events-container">
        <div className="events-header">
          <h2 style={{ fontSize: "1.4rem", margin: 0 }}>Próximos Eventos</h2>
          <Link to="/ranking" style={{ color: "var(--purple-primary)", textDecoration: "none", fontWeight: "600" }}>
            Ver ranking →
          </Link>
        </div>

        <div className="events-grid">
          {eventos.map((ev) => (
            <div className="event-card" key={ev.id}>
              <div className="card-banner">
                <span className="card-badge">{ev.status}</span>
                🎵
              </div>
              <div className="card-content">
                <h3 className="card-title">{ev.titulo}</h3>
                <div className="card-info">📍 {ev.local}</div>
                <div className="card-info">📅 {ev.data}</div>
                <div className="card-info">👥 {ev.inscritos}</div>
                <p className="card-description">{ev.descricao}</p>
                <Link to="/login" style={{ textDecoration: 'none' }}>
                  <button className="btn-card-votar">Entrar para votar →</button>
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}

export default Main;