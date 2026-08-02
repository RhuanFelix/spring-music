import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { jwtDecode } from "jwt-decode";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { apiFetchSemToken } from "../services/api";

function Main() {
  const navigate = useNavigate();
  const [eventos, setEventos] = useState([]);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState("");

  const abrirVotacao = (evento) => {
    const token = localStorage.getItem("token");

    if (!token) {
      toast.info("Faça login primeiro para poder votar.");
      return;
    }

    try {
      const { role } = jwtDecode(token);

      if (role !== "ESPECTADOR") {
        toast.info("Apenas usuários espectadores podem votar.");
        return;
      }
    } catch {
      localStorage.removeItem("token");
      toast.info("Faça login novamente para poder votar.");
      return;
    }

    navigate("/votar", { state: { evento } });
  };

  // Buscar eventos abertos assim que a página carregar
  useEffect(() => {
    const carregarEventos = async () => {
      try {
        setCarregando(true);
        const data = await apiFetchSemToken("/evento", { method: "GET" });
        if (data) {
          setEventos(data);
        }
      } catch (err) {
        setErro("Não foi possível carregar os eventos: " + err.message);
      } finally {
        setCarregando(false);
      }
    };

    carregarEventos();
  }, []);

  return (
    <main style={{ padding: "40px 20px", backgroundColor: "#f8f7fc", minHeight: "80vh" }}>
      <ToastContainer />
      <div style={{ maxWidth: "1000px", margin: "0 auto" }}>
        
        {/* Cabeçalho da Seção */}
        <div style={{ textAlign: "center", marginBottom: "40px" }}>
          <h1 style={{ fontSize: "2.2rem", fontWeight: "800", color: "#111", marginBottom: "8px" }}>
            Próximos Festivais
          </h1>
          <p style={{ color: "#666", fontSize: "1rem" }}>
            Confira os eventos abertos e participe das votações dos seus artistas favoritos!
          </p>
        </div>

        {/* Mensagens de Feedback */}
        {carregando && <p style={{ color: "#666" }}>Carregando eventos...</p>}
        
        {erro && (
          <div style={{ backgroundColor: "#fee2e2", color: "#991b1b", padding: "12px", borderRadius: "8px", marginBottom: "20px" }}>
            {erro}
          </div>
        )}

        {!carregando && eventos.length === 0 && (
          <p style={{ color: "#666" }}>Nenhum festival com votação aberta no momento.</p>
        )}

        {/* Grid de Eventos */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
            gap: "24px",
          }}
        >
          {eventos.map((ev) => (
            <div
              key={ev.uuid}
              style={{
                backgroundColor: "#ffffff",
                borderRadius: "16px",
                padding: "24px",
                border: "1px solid #e5e7eb",
                textAlign: "left",
                boxShadow: "0 4px 12px rgba(0,0,0,0.03)",
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
              }}
            >
              <div>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "12px" }}>
                  <span
                    style={{
                      backgroundColor: "#d1fae5",
                      color: "#065f46",
                      fontSize: "0.75rem",
                      fontWeight: "700",
                      padding: "4px 10px",
                      borderRadius: "12px",
                    }}
                  >
                    {ev.status}
                  </span>
                  <span style={{ fontSize: "0.8rem", color: "#666" }}>
                    🗓️ {new Date(ev.dataEvento).toLocaleDateString("pt-BR")}
                  </span>
                </div>

                <h3 style={{ fontSize: "1.2rem", fontWeight: "700", color: "#111", margin: "0 0 8px 0" }}>
                  {ev.nome}
                </h3>

                <p style={{ fontSize: "0.85rem", color: "#666", marginBottom: "12px", lineHeight: "1.4" }}>
                  📍 {ev.logradouro}, {ev.bairro} - {ev.cidade}/{ev.estado}
                </p>

                <p style={{ fontSize: "0.85rem", color: "#4b5563", marginBottom: "20px" }}>
                  {ev.descricao}
                </p>
              </div>

              <button
                type="button"
                onClick={() => abrirVotacao(ev)}
                style={{
                  width: "100%",
                  backgroundColor: "var(--purple-primary, #6b21a8)",
                  color: "#fff",
                  border: "none",
                  padding: "10px 0",
                  borderRadius: "10px",
                  fontWeight: "600",
                  fontSize: "0.9rem",
                  cursor: "pointer",
                }}
              >
                🗳️ Ver Artistas e Votar
              </button>
            </div>
          ))}
        </div>

      </div>
    </main>
  );
}

export default Main;
