import React, { useState } from "react";
import { Link } from "react-router-dom";

function Raking() {
  const [filtro, setFiltro] = useState("todas");

  // Dados mockados estruturados conforme o protótipo
  const eventosRanking = [
    {
      id: 1,
      titulo: "Spring Music Festival 2025 – São Paulo",
      subtitulo: "São Paulo • 1 votos totais",
      status: "Resultado final",
      artistas: [
        { posicao: "🏆", nome: "Fernanda Lima", votos: "1 voto", destaque: true },
        { posicao: "#2", nome: "Carlos Mendes", votos: "0 votos", destaque: false }
      ]
    },
    {
      id: 2,
      titulo: "Spring Music Festival 2025 – Rio de Janeiro",
      subtitulo: "Rio de Janeiro • 0 votos totais",
      status: "Resultado final",
      artistas: [
        { posicao: "#1", nome: "Carlos Mendes", votos: "0 votos", destaque: false }
      ]
    },
    {
      id: 3,
      titulo: "Spring Music Festival 2025 – Curitiba",
      subtitulo: "Curitiba • 0 votos totais",
      status: "Resultado final",
      artistas: [] // Nenhum artista inscrito
    }
  ];

  return (
    <div>
      {/* Hero / Banner Roxo do Ranking */}
      <section className="hero-section">
        <div style={{ fontSize: "2rem", marginBottom: "8px" }}>🏆</div>
        <h1 className="hero-title" style={{ fontSize: "2.2rem", margin: "0 0 8px 0" }}>
          Ranking dos Artistas
        </h1>
        <p className="hero-subtitle" style={{ margin: 0 }}>
          Acompanhe a votação em tempo real
        </p>
      </section>

      {/* Conteúdo Principal do Ranking */}
      <div style={{ maxWidth: "1000px", margin: "40px auto", padding: "0 20px" }}>
        
        {/* Filtro por cidade */}
        <div style={{ marginBottom: "30px" }}>
          <p style={{ fontSize: "0.85rem", color: "#666", marginBottom: "8px" }}>
            Filtrar por cidade:
          </p>
          <div style={{ display: "flex", gap: "10px", alignItems: "center" }}>
            <button 
              onClick={() => setFiltro("todas")}
              style={{
                backgroundColor: filtro === "todas" ? "var(--purple-primary)" : "#f0f0f0",
                color: filtro === "todas" ? "#fff" : "#333",
                border: "none",
                padding: "8px 16px",
                borderRadius: "20px",
                fontSize: "0.85rem",
                fontWeight: "600",
                cursor: "pointer"
              }}
            >
              Todas as cidades
            </button>
            <select 
              style={{
                padding: "8px 12px",
                borderRadius: "8px",
                border: "1px solid #ccc",
                backgroundColor: "#fff",
                fontSize: "0.85rem",
                color: "#333"
              }}
            >
              <option>Selecionar cidade</option>
              <option>São Paulo</option>
              <option>Rio de Janeiro</option>
              <option>Curitiba</option>
            </select>
          </div>
        </div>

        {/* Lista de Eventos e Seus Rankings */}
        <div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
          {eventosRanking.map((evento) => (
            <div 
              key={evento.id}
              style={{
                background: "#fff",
                border: "1px solid #e5e5e5",
                borderRadius: "12px",
                overflow: "hidden",
                boxShadow: "0 2px 6px rgba(0,0,0,0.02)"
              }}
            >
              {/* Cabeçalho do Card do Evento */}
              <div 
                style={{
                  backgroundColor: "#faf9fc",
                  padding: "16px 20px",
                  borderBottom: "1px solid #eee",
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center"
                }}
              >
                <div>
                  <h3 style={{ fontSize: "1rem", fontWeight: "700", margin: "0 0 4px 0", color: "#111" }}>
                    {evento.titulo}
                  </h3>
                  <span style={{ fontSize: "0.8rem", color: "#666" }}>
                    {evento.subtitulo}
                  </span>
                </div>
                <span 
                  style={{
                    backgroundColor: "#fef3c7",
                    color: "#92400e",
                    fontSize: "0.75rem",
                    fontWeight: "600",
                    padding: "4px 10px",
                    borderRadius: "12px",
                    border: "1px solid #fde68a"
                  }}
                >
                  🔒 Resultado final
                </span>
              </div>

              {/* Corpo com a lista de artistas ou mensagem de vazio */}
              <div style={{ padding: "16px 20px" }}>
                {evento.artistas.length > 0 ? (
                  <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
                    {evento.artistas.map((art, index) => (
                      <div 
                        key={index}
                        style={{
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "space-between",
                          padding: "10px 14px",
                          borderRadius: "8px",
                          backgroundColor: art.destaque ? "var(--purple-light)" : "#f9f9f9",
                          border: art.destaque ? "1px solid #d8b4fe" : "1px solid #eee"
                        }}
                      >
                        <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                          <span style={{ fontWeight: "700", fontSize: "0.95rem", color: "var(--purple-primary)" }}>
                            {art.posicao}
                          </span>
                          <span style={{ fontSize: "0.9rem", color: "#333" }}>🎵</span>
                          <span style={{ fontWeight: "600", fontSize: "0.9rem", color: "#111" }}>
                            {art.nome}
                          </span>
                        </div>
                        <span style={{ fontSize: "0.85rem", fontWeight: "600", color: "#555" }}>
                          {art.votos}
                        </span>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p style={{ textAlign: "center", color: "#888", fontSize: "0.85rem", padding: "10px 0" }}>
                    Nenhum artista inscrito ainda.
                  </p>
                )}
              </div>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
}

export default Raking;