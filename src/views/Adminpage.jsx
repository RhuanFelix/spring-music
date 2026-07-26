import React, { useState } from "react";

function AdminPage() {
  // Lista inicial de eventos baseada no protótipo do Figma
  const [eventos, setEventos] = useState([
    {
      id: 1,
      nomeEvento: "Spring Music Festival 2025 – São Paulo",
      status: "Encerrado",
      local: "Parque Villa-Lobos, São Paulo",
      dataEvento: "14/11/2025",
      artistasCount: 2,
      votosCount: 1,
      descricao: "O maior festival de música da primavera! Artistas locais e nacionais se apresentam ao ar livre.",
    },
    {
      id: 2,
      nomeEvento: "Spring Music Festival 2025 – Rio de Janeiro",
      status: "Encerrado",
      local: "Parque Flamengo, Rio de Janeiro",
      dataEvento: "21/11/2025",
      artistasCount: 1,
      votosCount: 0,
      descricao: "A beleza do Rio encontra a melhor música em um evento inesquecível.",
    },
    {
      id: 3,
      nomeEvento: "Spring Music Festival 2025 – Curitiba",
      status: "Encerrado",
      local: "Ópera de Arame, Curitiba",
      dataEvento: "05/12/2025",
      artistasCount: 0,
      votosCount: 0,
      descricao: "Um cenário único para descobrir novos talentos da música brasileira.",
    },
  ]);

  const [showModal, setShowModal] = useState(false);
  const [mensagem, setMensagem] = useState("");

  // Estado dos campos do formulário
  const [nomeEvento, setNomeEvento] = useState("");
  const [cidade, setCidade] = useState("");
  const [local, setLocal] = useState("");
  const [dataEvento, setDataEvento] = useState("");
  const [prazoVotacao, setPrazoVotacao] = useState("");
  const [descricao, setDescricao] = useState("");

  const handleCriarEvento = (e) => {
    e.preventDefault();
    if (!nomeEvento || !cidade || !local || !dataEvento || !prazoVotacao || !descricao) {
      setMensagem("Por favor, preencha todos os campos.");
      return;
    }

    const novo = {
      id: Date.now(),
      nomeEvento,
      status: "Aberto",
      local: `${local}, ${cidade}`,
      dataEvento,
      artistasCount: 0,
      votosCount: 0,
      descricao,
    };

    setEventos([...eventos, novo]);
    setMensagem("Evento criado com sucesso!");
    setShowModal(false);

    // Resetar campos
    setNomeEvento("");
    setCidade("");
    setLocal("");
    setDataEvento("");
    setPrazoVotacao("");
    setDescricao("");
  };

  const handleExcluir = (id) => {
    setEventos(eventos.filter((ev) => ev.id !== id));
  };

  // Cálculo dos totais para os cards
  const totalArtistas = eventos.reduce((acc, curr) => acc + curr.artistasCount, 0);
  const totalVotos = eventos.reduce((acc, curr) => acc + curr.votosCount, 0);

  return (
    <div style={{ backgroundColor: "#f8f7fc", minHeight: "100vh", padding: "40px 20px" }}>
      <div style={{ maxWidth: "900px", margin: "0 auto" }}>
        
        {/* Topo do Painel */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-start",
            marginBottom: "32px",
            flexWrap: "wrap",
            gap: "16px",
          }}
        >
          <div style={{ textAlign: "left" }}>
            <h1 style={{ fontSize: "1.8rem", fontWeight: "800", color: "#111", margin: "0 0 4px 0" }}>
              Painel Admin
            </h1>
            <p style={{ color: "#666", fontSize: "0.9rem", margin: 0 }}>
              Gerencie os eventos do Spring Music Festival
            </p>
          </div>

          <button
            onClick={() => setShowModal(true)}
            style={{
              backgroundColor: "var(--purple-primary)",
              color: "#fff",
              border: "none",
              padding: "10px 20px",
              borderRadius: "10px",
              fontWeight: "600",
              fontSize: "0.9rem",
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              gap: "6px",
            }}
          >
            + Novo evento
          </button>
        </div>

        {mensagem && (
          <div
            style={{
              backgroundColor: mensagem.includes("sucesso") ? "#d1fae5" : "#fee2e2",
              color: mensagem.includes("sucesso") ? "#065f46" : "#991b1b",
              padding: "12px 16px",
              borderRadius: "8px",
              fontSize: "0.85rem",
              marginBottom: "24px",
              textAlign: "left",
            }}
          >
            {mensagem}
          </div>
        )}

        {/* 3 Cards de Estatísticas Resumidas */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
            gap: "16px",
            marginBottom: "32px",
          }}
        >
          <div
            style={{
              backgroundColor: "#ffffff",
              borderRadius: "12px",
              padding: "24px",
              textAlign: "center",
              border: "1px solid #e5e7eb",
              boxShadow: "0 2px 6px rgba(0,0,0,0.02)",
            }}
          >
            <div style={{ fontSize: "1.8rem", fontWeight: "800", color: "var(--purple-primary)" }}>
              {eventos.length}
            </div>
            <div style={{ fontSize: "0.8rem", color: "#666", marginTop: "4px" }}>Eventos</div>
          </div>

          <div
            style={{
              backgroundColor: "#ffffff",
              borderRadius: "12px",
              padding: "24px",
              textAlign: "center",
              border: "1px solid #e5e7eb",
              boxShadow: "0 2px 6px rgba(0,0,0,0.02)",
            }}
          >
            <div style={{ fontSize: "1.8rem", fontWeight: "800", color: "var(--purple-primary)" }}>
              {totalArtistas}
            </div>
            <div style={{ fontSize: "0.8rem", color: "#666", marginTop: "4px" }}>Artistas inscritos</div>
          </div>

          <div
            style={{
              backgroundColor: "#ffffff",
              borderRadius: "12px",
              padding: "24px",
              textAlign: "center",
              border: "1px solid #e5e7eb",
              boxShadow: "0 2px 6px rgba(0,0,0,0.02)",
            }}
          >
            <div style={{ fontSize: "1.8rem", fontWeight: "800", color: "var(--purple-primary)" }}>
              {totalVotos}
            </div>
            <div style={{ fontSize: "0.8rem", color: "#666", marginTop: "4px" }}>Votos totais</div>
          </div>
        </div>

        {/* Lista de Eventos */}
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
                alignItems: "flex-start",
              }}
            >
              {/* Ícone Lateral de Calendário */}
              <div
                style={{
                  backgroundColor: "#f1f0f7",
                  color: "var(--purple-primary)",
                  width: "44px",
                  height: "44px",
                  borderRadius: "12px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: "1.2rem",
                  flexShrink: 0,
                }}
              >
                📅
              </div>

              {/* Informações do Evento */}
              <div style={{ flexGrow: 1 }}>
                <div style={{ display: "flex", alignItems: "center", gap: "8px", flexWrap: "wrap", marginBottom: "6px" }}>
                  <h3 style={{ fontSize: "1.05rem", fontWeight: "700", color: "#111", margin: 0 }}>
                    {ev.nomeEvento}
                  </h3>
                  <span
                    style={{
                      backgroundColor: "#f3f4f6",
                      color: "#6b7280",
                      fontSize: "0.72rem",
                      fontWeight: "600",
                      padding: "2px 8px",
                      borderRadius: "10px",
                    }}
                  >
                    {ev.status}
                  </span>
                </div>

                <div
                  style={{
                    fontSize: "0.8rem",
                    color: "#666",
                    display: "flex",
                    gap: "12px",
                    flexWrap: "wrap",
                    marginBottom: "8px",
                  }}
                >
                  <span>📍 {ev.local}</span>
                  <span>📅 {ev.dataEvento}</span>
                  <span>👥 {ev.artistasCount} artistas · {ev.votosCount} votos</span>
                </div>

                <p style={{ fontSize: "0.82rem", color: "#666", margin: 0, lineHeight: "1.4" }}>
                  {ev.descricao}
                </p>
              </div>

              {/* Botões de Ação */}
              <div style={{ display: "flex", gap: "8px", flexShrink: 0 }}>
                <button
                  style={{
                    backgroundColor: "#f3ebff",
                    color: "var(--purple-primary)",
                    border: "none",
                    padding: "6px 14px",
                    borderRadius: "8px",
                    fontSize: "0.8rem",
                    fontWeight: "600",
                    cursor: "pointer",
                  }}
                >
                  ✏️ Editar
                </button>
                <button
                  onClick={() => handleExcluir(ev.id)}
                  style={{
                    backgroundColor: "#fef2f2",
                    color: "#dc2626",
                    border: "none",
                    padding: "6px 14px",
                    borderRadius: "8px",
                    fontSize: "0.8rem",
                    fontWeight: "600",
                    cursor: "pointer",
                  }}
                >
                  🗑️ Excluir
                </button>
              </div>
            </div>
          ))}
        </div>

      </div>

      {/* MODAL POP-UP (NOVO EVENTO) */}
      {showModal && (
        <div
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            width: "100vw",
            height: "100vh",
            backgroundColor: "rgba(15, 12, 29, 0.45)",
            backdropFilter: "blur(4px)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            zIndex: 1000,
            padding: "20px",
            boxSizing: "border-box",
          }}
        >
          <div
            style={{
              backgroundColor: "#ffffff",
              borderRadius: "20px",
              padding: "32px",
              width: "100%",
              maxWidth: "520px",
              boxShadow: "0 20px 40px rgba(0, 0, 0, 0.15)",
              textAlign: "left",
              position: "relative",
              animation: "fadeIn 0.2s ease-out",
            }}
          >
            {/* Header do Modal */}
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "20px" }}>
              <h2 style={{ fontSize: "1.3rem", fontWeight: "700", color: "#111", margin: 0 }}>
                Novo Evento
              </h2>
              <button
                onClick={() => setShowModal(false)}
                style={{
                  background: "none",
                  border: "none",
                  fontSize: "1.2rem",
                  color: "#9ca3af",
                  cursor: "pointer",
                  padding: "4px",
                }}
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleCriarEvento} style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
              {/* Nome do Evento */}
              <div>
                <label style={{ display: "block", fontSize: "0.85rem", fontWeight: "600", color: "#374151", marginBottom: "6px" }}>
                  Nome do evento
                </label>
                <input
                  type="text"
                  placeholder="Spring Music Festival..."
                  value={nomeEvento}
                  onChange={(e) => setNomeEvento(e.target.value)}
                  style={{
                    width: "100%",
                    padding: "12px 14px",
                    borderRadius: "10px",
                    border: "none",
                    backgroundColor: "#f1f0f7",
                    fontSize: "0.9rem",
                    outline: "none",
                    boxSizing: "border-box",
                  }}
                />
              </div>

              {/* Cidade e Local */}
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px" }}>
                <div>
                  <label style={{ display: "block", fontSize: "0.85rem", fontWeight: "600", color: "#374151", marginBottom: "6px" }}>
                    Cidade
                  </label>
                  <input
                    type="text"
                    placeholder="São Paulo"
                    value={cidade}
                    onChange={(e) => setCidade(e.target.value)}
                    style={{
                      width: "100%",
                      padding: "12px 14px",
                      borderRadius: "10px",
                      border: "none",
                      backgroundColor: "#f1f0f7",
                      fontSize: "0.9rem",
                      outline: "none",
                      boxSizing: "border-box",
                    }}
                  />
                </div>
                <div>
                  <label style={{ display: "block", fontSize: "0.85rem", fontWeight: "600", color: "#374151", marginBottom: "6px" }}>
                    Local
                  </label>
                  <input
                    type="text"
                    placeholder="Parque..."
                    value={local}
                    onChange={(e) => setLocal(e.target.value)}
                    style={{
                      width: "100%",
                      padding: "12px 14px",
                      borderRadius: "10px",
                      border: "none",
                      backgroundColor: "#f1f0f7",
                      fontSize: "0.9rem",
                      outline: "none",
                      boxSizing: "border-box",
                    }}
                  />
                </div>
              </div>

              {/* Data do Evento e Prazo de Votação */}
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px" }}>
                <div>
                  <label style={{ display: "block", fontSize: "0.85rem", fontWeight: "600", color: "#374151", marginBottom: "6px" }}>
                    Data do evento
                  </label>
                  <input
                    type="date"
                    value={dataEvento}
                    onChange={(e) => setDataEvento(e.target.value)}
                    style={{
                      width: "100%",
                      padding: "12px 14px",
                      borderRadius: "10px",
                      border: "none",
                      backgroundColor: "#f1f0f7",
                      fontSize: "0.85rem",
                      outline: "none",
                      boxSizing: "border-box",
                      color: "#374151",
                    }}
                  />
                </div>
                <div>
                  <label style={{ display: "block", fontSize: "0.85rem", fontWeight: "600", color: "#374151", marginBottom: "6px" }}>
                    Prazo de votação
                  </label>
                  <input
                    type="date"
                    value={prazoVotacao}
                    onChange={(e) => setPrazoVotacao(e.target.value)}
                    style={{
                      width: "100%",
                      padding: "12px 14px",
                      borderRadius: "10px",
                      border: "none",
                      backgroundColor: "#f1f0f7",
                      fontSize: "0.85rem",
                      outline: "none",
                      boxSizing: "border-box",
                      color: "#374151",
                    }}
                  />
                </div>
              </div>

              {/* Descrição */}
              <div>
                <label style={{ display: "block", fontSize: "0.85rem", fontWeight: "600", color: "#374151", marginBottom: "6px" }}>
                  Descrição
                </label>
                <textarea
                  rows={3}
                  placeholder="Descrição do evento..."
                  value={descricao}
                  onChange={(e) => setDescricao(e.target.value)}
                  style={{
                    width: "100%",
                    padding: "12px 14px",
                    borderRadius: "10px",
                    border: "none",
                    backgroundColor: "#f1f0f7",
                    fontSize: "0.9rem",
                    outline: "none",
                    resize: "vertical",
                    boxSizing: "border-box",
                  }}
                />
              </div>

              {/* Botões Inferiores */}
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px", marginTop: "12px" }}>
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  style={{
                    backgroundColor: "#f1f0f7",
                    color: "#374151",
                    border: "none",
                    padding: "12px 0",
                    borderRadius: "10px",
                    fontWeight: "600",
                    fontSize: "0.9rem",
                    cursor: "pointer",
                  }}
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  style={{
                    backgroundColor: "var(--purple-primary)",
                    color: "#fff",
                    border: "none",
                    padding: "12px 0",
                    borderRadius: "10px",
                    fontWeight: "600",
                    fontSize: "0.9rem",
                    cursor: "pointer",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    gap: "6px",
                  }}
                >
                  💾 Criar evento
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
}

export default AdminPage;