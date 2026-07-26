import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

function SpectatorPage() {
  const navigate = useNavigate();

  // Dados do perfil do usuário logado
  const [usuario] = useState({
    nome: "Ana Silva",
    email: "ana@email.com",
    votosRealizados: 3,
    eventosInscritos: 2,
  });

  // Lista de eventos interativos
  const [eventos] = useState([
    {
      id: 1,
      nomeEvento: "Spring Music Festival 2025 – São Paulo",
      status: "Votação Aberta",
      local: "Parque Villa-Lobos, São Paulo",
      dataEvento: "14/11/2025",
      meuVoto: "Banda Eco",
    },
    {
      id: 2,
      nomeEvento: "Spring Music Festival 2025 – Rio de Janeiro",
      status: "Votação Aberta",
      local: "Parque Flamengo, Rio de Janeiro",
      dataEvento: "21/11/2025",
      meuVoto: null,
    },
    {
      id: 3,
      nomeEvento: "Spring Music Festival 2025 – Curitiba",
      status: "Em Breve",
      local: "Ópera de Arame, Curitiba",
      dataEvento: "05/12/2025",
      meuVoto: null,
    },
  ]);

  return (
    <div style={{ backgroundColor: "#f8f7fc", minHeight: "100vh", padding: "40px 20px" }}>
      <div style={{ maxWidth: "900px", margin: "0 auto" }}>

        {/* Banner do Perfil do Espectador */}
        <div
          style={{
            backgroundColor: "#ffffff",
            borderRadius: "20px",
            padding: "28px 32px",
            border: "1px solid #e5e7eb",
            boxShadow: "0 4px 12px rgba(0,0,0,0.02)",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            flexWrap: "wrap",
            gap: "20px",
            marginBottom: "32px",
            textAlign: "left",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "20px" }}>
            {/* Avatar do Espectador */}
            <div
              style={{
                width: "68px",
                height: "68px",
                borderRadius: "50%",
                backgroundColor: "#f1f0f7",
                color: "var(--purple-primary)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "1.8rem",
                fontWeight: "700",
                border: "2px solid var(--purple-primary)",
              }}
            >
              👩‍🎤
            </div>

            <div>
              <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                <h1 style={{ fontSize: "1.6rem", fontWeight: "800", color: "#111", margin: 0 }}>
                  {usuario.nome}
                </h1>
                <span
                  style={{
                    backgroundColor: "#f3ebff",
                    color: "var(--purple-primary)",
                    fontSize: "0.75rem",
                    fontWeight: "700",
                    padding: "3px 10px",
                    borderRadius: "12px",
                  }}
                >
                  Espectador
                </span>
              </div>
              <p style={{ color: "#666", fontSize: "0.88rem", margin: "4px 0 0 0" }}>
                {usuario.email}
              </p>
            </div>
          </div>

          <button
            onClick={() => navigate("/")}
            style={{
              backgroundColor: "var(--purple-primary)",
              color: "#fff",
              border: "none",
              padding: "10px 20px",
              borderRadius: "10px",
              fontWeight: "600",
              fontSize: "0.9rem",
              cursor: "pointer",
            }}
          >
            🎧 Ir para Votações na Home
          </button>
        </div>

        {/* Cards de Estatísticas do Usuário */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
            gap: "16px",
            marginBottom: "32px",
          }}
        >
          <div
            style={{
              backgroundColor: "#ffffff",
              borderRadius: "16px",
              padding: "20px",
              textAlign: "center",
              border: "1px solid #e5e7eb",
              boxShadow: "0 2px 6px rgba(0,0,0,0.02)",
            }}
          >
            <div style={{ fontSize: "1.8rem", fontWeight: "800", color: "var(--purple-primary)" }}>
              {usuario.votosRealizados}
            </div>
            <div style={{ fontSize: "0.85rem", color: "#666", marginTop: "4px", fontWeight: "500" }}>
              Votos Registrados 🗳️
            </div>
          </div>

          <div
            style={{
              backgroundColor: "#ffffff",
              borderRadius: "16px",
              padding: "20px",
              textAlign: "center",
              border: "1px solid #e5e7eb",
              boxShadow: "0 2px 6px rgba(0,0,0,0.02)",
            }}
          >
            <div style={{ fontSize: "1.8rem", fontWeight: "800", color: "var(--purple-primary)" }}>
              {usuario.eventosInscritos}
            </div>
            <div style={{ fontSize: "0.85rem", color: "#666", marginTop: "4px", fontWeight: "500" }}>
              Festivais Acompanhados 🎵
            </div>
          </div>
        </div>

        {/* Seção de Eventos & Meus Votos */}
        <div style={{ textAlign: "left", marginBottom: "16px" }}>
          <h3 style={{ fontSize: "1.2rem", fontWeight: "800", color: "#111", margin: 0 }}>
            Festivais e Minhas Participações
          </h3>
          <p style={{ color: "#666", fontSize: "0.85rem", margin: "4px 0 0 0" }}>
            Acompanhe o status das votações dos eventos que você participa
          </p>
        </div>

        {/* Lista de Cards dos Eventos */}
        <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
          {eventos.map((ev) => (
            <div
              key={ev.id}
              style={{
                backgroundColor: "#ffffff",
                borderRadius: "16px",
                padding: "20px 24px",
                border: "1px solid #e5e7eb",
                textAlign: "left",
                boxShadow: "0 2px 8px rgba(0,0,0,0.02)",
                display: "flex",
                gap: "16px",
                alignItems: "center",
                flexWrap: "wrap",
                justifyContent: "space-between",
              }}
            >
              <div style={{ display: "flex", gap: "16px", alignItems: "center" }}>
                <div
                  style={{
                    backgroundColor: "#f1f0f7",
                    color: "var(--purple-primary)",
                    width: "48px",
                    height: "48px",
                    borderRadius: "12px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: "1.3rem",
                    flexShrink: 0,
                  }}
                >
                  🎉
                </div>

                <div>
                  <div style={{ display: "flex", alignItems: "center", gap: "8px", flexWrap: "wrap", marginBottom: "4px" }}>
                    <h4 style={{ fontSize: "1rem", fontWeight: "700", color: "#111", margin: 0 }}>
                      {ev.nomeEvento}
                    </h4>
                    <span
                      style={{
                        backgroundColor: ev.status === "Votação Aberta" ? "#d1fae5" : "#f3f4f6",
                        color: ev.status === "Votação Aberta" ? "#065f46" : "#6b7280",
                        fontSize: "0.72rem",
                        fontWeight: "600",
                        padding: "2px 8px",
                        borderRadius: "10px",
                      }}
                    >
                      {ev.status}
                    </span>
                  </div>

                  <div style={{ fontSize: "0.8rem", color: "#666", display: "flex", gap: "12px" }}>
                    <span>📍 {ev.local}</span>
                    <span>📅 {ev.dataEvento}</span>
                  </div>
                </div>
              </div>

              {/* Status do Voto do Usuário */}
              <div style={{ flexShrink: 0 }}>
                {ev.meuVoto ? (
                  <div
                    style={{
                      backgroundColor: "#f1f0f7",
                      padding: "8px 14px",
                      borderRadius: "10px",
                      fontSize: "0.82rem",
                      fontWeight: "600",
                      color: "#374151",
                    }}
                  >
                    Voto registrado: <span style={{ color: "var(--purple-primary)" }}>{ev.meuVoto}</span> ✅
                  </div>
                ) : (
                  <button
                    onClick={() => navigate("/")}
                    style={{
                      backgroundColor: "var(--purple-primary)",
                      color: "#fff",
                      border: "none",
                      padding: "8px 16px",
                      borderRadius: "8px",
                      fontSize: "0.82rem",
                      fontWeight: "600",
                      cursor: "pointer",
                    }}
                  >
                    Votar Agora
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
}

export default SpectatorPage;