import React, { useState } from "react";
import { Link } from "react-router-dom";

function ArtistPage() {
  // Dados iniciais baseados no protótipo
  const [eventosInscritos, setEventosInscritos] = useState([
    {
      id: 1,
      nomeArtista: "Carlos Mendes",
      cidade: "São Paulo",
      posicaoRanking: "#2 no ranking",
      evento: "Spring Music Festival 2025 – São Paulo",
      descricao: "Show de MPB e jazz brasileiro com arranjos exclusivos para o evento.",
      votos: "0 votos",
    },
    {
      id: 2,
      nomeArtista: "Carlos Mendes",
      cidade: "Rio de Janeiro",
      posicaoRanking: "#1 no ranking",
      evento: "Spring Music Festival 2025 – Rio de Janeiro",
      descricao: "Set especial com músicas inéditas e releituras clássicas.",
      votos: "0 votos",
    },
  ]);

  const [nomeArtista, setNomeArtista] = useState("");
  const [descricao, setDescricao] = useState("");
  const [eventoSelecionado, setEventoSelecionado] = useState("");
  const [mensagem, setMensagem] = useState("");

  const handleInscricao = (e) => {
    e.preventDefault();
    if (!nomeArtista || !descricao || !eventoSelecionado) {
      setMensagem("Por favor, preencha todos os campos.");
      return;
    }

    const novoEvento = {
      id: Date.now(),
      nomeArtista,
      cidade: eventoSelecionado.includes("São Paulo")
        ? "São Paulo"
        : eventoSelecionado.includes("Rio")
        ? "Rio de Janeiro"
        : "Curitiba",
      posicaoRanking: "Em breve",
      evento: eventoSelecionado,
      descricao,
      votos: "0 votos",
    };

    setEventosInscritos([...eventosInscritos, novoEvento]);
    setMensagem("Inscrição realizada com sucesso!");
    setNomeArtista("");
    setDescricao("");
    setEventoSelecionado("");
  };

  return (
    
    <div style={{ backgroundColor: "#f5f3ff", minHeight: "100vh", paddingBottom: "60px" }}>
      
      {/* Banner Superior Roxo Corrido e Centralizado */}
      <section
        className="hero-section"
        style={{
          padding: "40px 20px 60px 20px", // Aumentamos o padding inferior para dar respiro
          textAlign: "center", // Garante que TUDO dentro do banner fique no centro
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <div
          style={{
            backgroundColor: "rgba(255, 255, 255, 0.2)",
            width: "56px",
            height: "56px",
            borderRadius: "50%",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: "1.6rem",
            marginBottom: "12px",
            color: "#fff",
          }}
        >
          🎵
        </div>
        <h1
          className="hero-title"
          style={{
            fontSize: "2.2rem",
            fontWeight: "800",
            margin: "0 0 6px 0",
            color: "#ffffff",
            textAlign: "center",
          }}
        >
          Carlos Mendes
        </h1>
        <p
          className="hero-subtitle"
          style={{
            margin: 0,
            opacity: 0.95,
            color: "#ffffff",
            fontSize: "0.95rem",
            textAlign: "center",
            fontWeight: "500",
          }}
        >
          Artista • Spring Music
        </p>
      </section>

      {/* Conteúdo Centralizado (Cards descidos com margem suave) */}
      <div style={{ maxWidth: "800px", margin: "-25px auto 0 auto", padding: "0 20px" }}>
        
        {/* 3 Cards de Estatísticas */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
            gap: "16px",
            marginBottom: "32px",
          }}
        >
          {/* Total de Votos */}
          <div
            style={{
              background: "#fff",
              borderRadius: "12px",
              padding: "20px",
              textAlign: "center",
              boxShadow: "0 4px 12px rgba(0,0,0,0.04)",
              border: "1px solid #eee",
            }}
          >
            <div
              style={{
                backgroundColor: "#f3ebff",
                color: "var(--purple-primary)",
                width: "36px",
                height: "36px",
                borderRadius: "50%",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                margin: "0 auto 8px auto",
                fontSize: "1rem",
              }}
            >
              👥
            </div>
            <div style={{ fontSize: "1.5rem", fontWeight: "800", color: "#111" }}>0</div>
            <div style={{ fontSize: "0.75rem", color: "#666" }}>Total de votos</div>
          </div>

          {/* Melhor Posição */}
          <div
            style={{
              background: "#fff",
              borderRadius: "12px",
              padding: "20px",
              textAlign: "center",
              boxShadow: "0 4px 12px rgba(0,0,0,0.04)",
              border: "1px solid #eee",
            }}
          >
            <div
              style={{
                backgroundColor: "#fef3c7",
                color: "#d97706",
                width: "36px",
                height: "36px",
                borderRadius: "50%",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                margin: "0 auto 8px auto",
                fontSize: "1rem",
              }}
            >
              🏆
            </div>
            <div style={{ fontSize: "1.5rem", fontWeight: "800", color: "#111" }}>#2</div>
            <div style={{ fontSize: "0.75rem", color: "#666" }}>Melhor posição</div>
          </div>

          {/* Eventos Inscritos */}
          <div
            style={{
              background: "#fff",
              borderRadius: "12px",
              padding: "20px",
              textAlign: "center",
              boxShadow: "0 4px 12px rgba(0,0,0,0.04)",
              border: "1px solid #eee",
            }}
          >
            <div
              style={{
                backgroundColor: "#d1fae5",
                color: "#059669",
                width: "36px",
                height: "36px",
                borderRadius: "50%",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                margin: "0 auto 8px auto",
                fontSize: "1rem",
              }}
            >
              ⭐
            </div>
            <div style={{ fontSize: "1.5rem", fontWeight: "800", color: "#111" }}>
              {eventosInscritos.length}
            </div>
            <div style={{ fontSize: "0.75rem", color: "#666" }}>Eventos inscritos</div>
          </div>
        </div>

        {/* Seção: Minhas Inscrições */}
        <div style={{ marginBottom: "32px", textAlign: "left" }}>
          <h3
            style={{
              fontSize: "1.1rem",
              fontWeight: "700",
              color: "#111",
              marginBottom: "16px",
            }}
          >
            Minhas inscrições
          </h3>

          <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
            {eventosInscritos.map((item) => (
              <div
                key={item.id}
                style={{
                  background: "#fff",
                  borderRadius: "12px",
                  padding: "20px",
                  border: "1px solid #eee",
                  boxShadow: "0 2px 6px rgba(0,0,0,0.02)",
                }}
              >
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    marginBottom: "8px",
                  }}
                >
                  <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                    <div
                      style={{
                        backgroundColor: "#f1f0f7",
                        width: "32px",
                        height: "32px",
                        borderRadius: "50%",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        fontSize: "0.9rem",
                      }}
                    >
                      🎵
                    </div>
                    <span style={{ fontWeight: "700", fontSize: "0.95rem", color: "#111" }}>
                      {item.nomeArtista}
                    </span>
                    <span
                      style={{
                        backgroundColor: "#e0f2fe",
                        color: "#0369a1",
                        fontSize: "0.72rem",
                        fontWeight: "600",
                        padding: "2px 8px",
                        borderRadius: "10px",
                      }}
                    >
                      {item.cidade}
                    </span>
                    <span
                      style={{
                        backgroundColor: "#fef3c7",
                        color: "#b45309",
                        fontSize: "0.72rem",
                        fontWeight: "600",
                        padding: "2px 8px",
                        borderRadius: "10px",
                      }}
                    >
                      {item.posicaoRanking}
                    </span>
                  </div>
                  <span style={{ fontSize: "0.85rem", fontWeight: "600", color: "#555" }}>
                    {item.votos}
                  </span>
                </div>

                <div style={{ fontSize: "0.85rem", fontWeight: "600", color: "#444" }}>
                  {item.evento}
                </div>
                <p
                  style={{
                    fontSize: "0.8rem",
                    color: "#666",
                    margin: "6px 0 12px 0",
                    lineHeight: "1.4",
                  }}
                >
                  {item.descricao}
                </p>

                <div
                  style={{
                    fontSize: "0.75rem",
                    color: "#10b981",
                    display: "flex",
                    alignItems: "center",
                    gap: "4px",
                  }}
                >
                  ✔ Inscrição confirmada • Não é possível editar ou excluir
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Seção: Inscrever-se em outro evento */}
        <div
          style={{
            background: "#fff",
            borderRadius: "16px",
            padding: "28px",
            border: "1px solid #eee",
            textAlign: "left",
            boxShadow: "0 2px 10px rgba(0,0,0,0.02)",
          }}
        >
          <h3
            style={{
              fontSize: "1.1rem",
              fontWeight: "700",
              color: "#111",
              marginBottom: "20px",
            }}
          >
            Inscrever-se em outro evento
          </h3>

          {mensagem && (
            <div
              style={{
                backgroundColor: mensagem.includes("sucesso") ? "#d1fae5" : "#fee2e2",
                color: mensagem.includes("sucesso") ? "#065f46" : "#991b1b",
                padding: "10px 14px",
                borderRadius: "8px",
                fontSize: "0.85rem",
                marginBottom: "16px",
              }}
            >
              {mensagem}
            </div>
          )}

          <form onSubmit={handleInscricao} style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
            {/* Nome Artístico */}
            <div>
              <label
                style={{
                  display: "block",
                  fontSize: "0.85rem",
                  fontWeight: "600",
                  color: "#333",
                  marginBottom: "6px",
                }}
              >
                Nome artístico / Nome do grupo
              </label>
              <input
                type="text"
                placeholder="Como você quer ser conhecido no evento"
                value={nomeArtista}
                onChange={(e) => setNomeArtista(e.target.value)}
                style={{
                  width: "100%",
                  padding: "12px 14px",
                  borderRadius: "8px",
                  border: "none",
                  backgroundColor: "#f1f0f7",
                  fontSize: "0.9rem",
                  outline: "none",
                  boxSizing: "border-box",
                }}
              />
            </div>

            {/* Descrição */}
            <div>
              <label
                style={{
                  display: "block",
                  fontSize: "0.85rem",
                  fontWeight: "600",
                  color: "#333",
                  marginBottom: "6px",
                }}
              >
                Descrição da apresentação
              </label>
              <textarea
                rows={3}
                placeholder="Descreva brevemente o que você vai apresentar..."
                value={descricao}
                onChange={(e) => setDescricao(e.target.value)}
                style={{
                  width: "100%",
                  padding: "12px 14px",
                  borderRadius: "8px",
                  border: "none",
                  backgroundColor: "#f1f0f7",
                  fontSize: "0.9rem",
                  outline: "none",
                  resize: "vertical",
                  boxSizing: "border-box",
                }}
              />
            </div>

            {/* Seleção do Evento */}
            <div>
              <label
                style={{
                  display: "block",
                  fontSize: "0.85rem",
                  fontWeight: "600",
                  color: "#333",
                  marginBottom: "6px",
                }}
              >
                Evento
              </label>
              <select
                value={eventoSelecionado}
                onChange={(e) => setEventoSelecionado(e.target.value)}
                style={{
                  width: "100%",
                  padding: "12px 14px",
                  borderRadius: "8px",
                  border: "none",
                  backgroundColor: "#f1f0f7",
                  fontSize: "0.9rem",
                  outline: "none",
                  boxSizing: "border-box",
                  color: "#333",
                }}
              >
                <option value="">Selecione um evento</option>
                <option value="Spring Music Festival 2025 – São Paulo">
                  Spring Music Festival 2025 – São Paulo
                </option>
                <option value="Spring Music Festival 2025 – Rio de Janeiro">
                  Spring Music Festival 2025 – Rio de Janeiro
                </option>
                <option value="Spring Music Festival 2025 – Curitiba">
                  Spring Music Festival 2025 – Curitiba
                </option>
              </select>
            </div>

            {/* Alerta de Confirmação */}
            <div
              style={{
                backgroundColor: "#fef3c7",
                border: "1px solid #fde68a",
                color: "#92400e",
                padding: "10px 14px",
                borderRadius: "8px",
                fontSize: "0.8rem",
                display: "flex",
                alignItems: "center",
                gap: "6px",
              }}
            >
              ⚠️ Após o envio, não será possível editar ou excluir sua participação.
            </div>

            {/* Botão de Confirmação */}
            <button
              type="submit"
              style={{
                width: "100%",
                backgroundColor: "var(--purple-primary)",
                color: "#fff",
                border: "none",
                padding: "12px 0",
                borderRadius: "8px",
                fontWeight: "600",
                fontSize: "0.95rem",
                cursor: "pointer",
                marginTop: "4px",
              }}
            >
              Confirmar inscrição
            </button>
          </form>
        </div>

      </div>
    </div>
  );
}

export default ArtistPage;