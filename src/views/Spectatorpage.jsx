import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { apiFetch } from "../services/api";
import { jwtDecode } from "jwt-decode";

function SpectatorPage() {
  const navigate = useNavigate();
  const token = localStorage.getItem("token")
  const tokenDecodificado = jwtDecode(token)

  // Dados do usuário obtidos do localStorage
  const [usuario] = useState({
    nome: tokenDecodificado.nome || "Espectador",
    email: tokenDecodificado.sub || "espectador@email.com",
  });

  const [eventos, setEventos] = useState([]);
  const [meusVotos, setMeusVotos] = useState([]);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState("");

  // Carregar Eventos e Historico de Votos
  useEffect(() => {
    const carregarDados = async () => {
      try {
        setCarregando(true);

        // 1. Buscar histórico de votos do usuário logado
        let votosData = [];
        try {
          votosData = await apiFetch("/voto", { method: "GET" });
          if (votosData) setMeusVotos(votosData);
        } catch (e) {
          console.warn("Não foi possível carregar os votos do usuário:", e);
        }

        // 2. Buscar eventos abertos
        const eventosData = await apiFetch("/evento/abertos", { method: "GET" });
        if (eventosData) {
          // Mapeia cada evento verificando se existe um voto registrado para ele
          const eventosComVotos = eventosData.map((ev) => {
            const votoEncontrado = votosData.find(
              (v) => v.eventoUuid === ev.uuid || v.eventoId === ev.id
            );
            return {
              ...ev,
              meuVoto: votoEncontrado ? votoEncontrado.nomeArtistico : null,
            };
          });
          setEventos(eventosComVotos);
        }
      } catch (err) {
        setErro("Erro ao carregar os dados do painel: " + err.message);
      } finally {
        setCarregando(false);
      }
    };

    carregarDados();
  }, []);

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
            <div
              style={{
                width: "68px",
                height: "68px",
                borderRadius: "50%",
                backgroundColor: "#f1f0f7",
                color: "var(--purple-primary, #6b21a8)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "1.8rem",
                fontWeight: "700",
                border: "2px solid var(--purple-primary, #6b21a8)",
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
                    color: "var(--purple-primary, #6b21a8)",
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
              backgroundColor: "var(--purple-primary, #6b21a8)",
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

        {/* Cards de Estatísticas */}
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
            <div style={{ fontSize: "1.8rem", fontWeight: "800", color: "var(--purple-primary, #6b21a8)" }}>
              {meusVotos.length}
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
            <div style={{ fontSize: "1.8rem", fontWeight: "800", color: "var(--purple-primary, #6b21a8)" }}>
              {eventos.length}
            </div>
            <div style={{ fontSize: "0.85rem", color: "#666", marginTop: "4px", fontWeight: "500" }}>
              Festivais Disponíveis 🎵
            </div>
          </div>
        </div>

        {/* Seção de Eventos */}
        <div style={{ textAlign: "left", marginBottom: "16px" }}>
          <h3 style={{ fontSize: "1.2rem", fontWeight: "800", color: "#111", margin: 0 }}>
            Festivais e Minhas Participações
          </h3>
          <p style={{ color: "#666", fontSize: "0.85rem", margin: "4px 0 0 0" }}>
            Acompanhe o status das votações dos eventos disponíveis
          </p>
        </div>

        {erro && (
          <div style={{ backgroundColor: "#fee2e2", color: "#991b1b", padding: "12px", borderRadius: "8px", marginBottom: "20px", textAlign: "left" }}>
            {erro}
          </div>
        )}

        {/* Lista de Eventos */}
        {carregando ? (
          <p style={{ color: "#666" }}>Carregando dados dos eventos...</p>
        ) : eventos.length === 0 ? (
          <p style={{ color: "#666" }}>Nenhum festival com votação aberta no momento.</p>
        ) : (
          <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
            {eventos.map((ev) => (
              <div
                key={ev.uuid}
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
                      color: "var(--purple-primary, #6b21a8)",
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
                        {ev.nome}
                      </h4>
                      <span
                        style={{
                          backgroundColor: ev.status === "ABERTO" ? "#d1fae5" : "#f3f4f6",
                          color: ev.status === "ABERTO" ? "#065f46" : "#6b7280",
                          fontSize: "0.72rem",
                          fontWeight: "600",
                          padding: "2px 8px",
                          borderRadius: "10px",
                        }}
                      >
                        {ev.status === "ABERTO" ? "Votação Aberta" : ev.status}
                      </span>
                    </div>

                    <div style={{ fontSize: "0.8rem", color: "#666", display: "flex", gap: "12px", flexWrap: "wrap" }}>
                      <span>📍 {ev.cidade}/{ev.estado} - {ev.logradouro}</span>
                      <span>📅 {new Date(ev.dataEvento).toLocaleDateString("pt-BR")}</span>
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
                      Voto registrado: <span style={{ color: "var(--purple-primary, #6b21a8)" }}>{ev.meuVoto}</span> ✅
                    </div>
                  ) : (
                    <button
                      onClick={() => navigate("/votar", { state: { evento: ev } })}
                      style={{
                        backgroundColor: "var(--purple-primary, #6b21a8)",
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
        )}

      </div>
    </div>
  );
}

export default SpectatorPage;