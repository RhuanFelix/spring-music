import { useState, useEffect } from "react";
import { apiFetch } from "../services/api";

function AdminPage() {
  const [eventos, setEventos] = useState([]);
  const [carregando, setCarregando] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [mensagem, setMensagem] = useState("");
  const [erro, setErro] = useState("");

  // Estado para controle de edição
  const [eventoEditando, setEventoEditando] = useState(null); // null = criação, objeto = edição

  // Estado dos campos do formulário
  const [nome, setNome] = useState("");
  const [descricao, setDescricao] = useState("");
  const [estado, setEstado] = useState("SP");
  const [cidade, setCidade] = useState("");
  const [logradouro, setLogradouro] = useState("");
  const [bairro, setBairro] = useState("");
  const [dataEvento, setDataEvento] = useState("");
  const [prazoVotacao, setPrazoVotacao] = useState("");

  // Buscar eventos ao carregar a página
  const carregarEventos = async () => {
    try {
      setCarregando(true);
      const data = await apiFetch("/evento", { method: "GET" });
      if (data) {
        setEventos(data);
      }
    } catch (err) {
      setErro("Falha ao carregar eventos: " + err.message);
    } finally {
      setCarregando(false);
    }
  };

  useEffect(() => {
    carregarEventos();
  }, []);

  // Abrir modal para criar novo evento
  const handleAbrirModalCriar = () => {
    setEventoEditando(null);
    // Limpar campos
    setNome("");
    setDescricao("");
    setEstado("");
    setCidade("");
    setLogradouro("");
    setBairro("");
    setDataEvento("");
    setPrazoVotacao("");
    setErro("");
    setMensagem("");
    setShowModal(true);
  };

  // Abrir modal para editar evento existente
  const handleAbrirModalEditar = async (uuid) => {
    try {
      setCarregando(true);
      const evento = await apiFetch(`/evento/${uuid}`, { method: "GET" });
      // Preencher os campos com os dados do evento
      setEventoEditando(evento);
      setNome(evento.nome);
      setDescricao(evento.descricao);
      setEstado(evento.estado);
      setCidade(evento.cidade);
      setLogradouro(evento.logradouro);
      setBairro(evento.bairro);
      // dataEvento vem como "2026-11-14T20:00:00", extrair apenas a data
      const dataEventoStr = evento.dataEvento.split("T")[0];
      setDataEvento(dataEventoStr);
      // prazoVotacao é "2026-11-14"
      setPrazoVotacao(evento.prazoVotacao);
      setErro("");
      setMensagem("");
      setShowModal(true);
    } catch (err) {
      setErro("Erro ao carregar evento para edição: " + err.message);
    } finally {
      setCarregando(false);
    }
  };

  // Fechar modal e limpar estados
  const handleFecharModal = () => {
    setShowModal(false);
    setEventoEditando(null);
    // Campos serão limpos no próximo abrir, mas podemos resetar aqui
  };

  // Submissão do formulário (criação ou edição)
  const handleSubmitEvento = async (e) => {
    e.preventDefault();
    setMensagem("");
    setErro("");

    if (!nome || !descricao || !estado || !cidade || !logradouro || !bairro || !dataEvento || !prazoVotacao) {
      setErro("Por favor, preencha todos os campos.");
      return;
    }

    // Formata a data para ISO LocalDateTime (ex: "2026-11-14T20:00:00")
    const dataEventoFormatada = dataEvento.includes("T") ? dataEvento : `${dataEvento}T20:00:00`;

    const payload = {
      nome,
      descricao,
      estado,
      cidade,
      logradouro,
      bairro,
      dataEvento: dataEventoFormatada,
      prazoVotacao,
      status: eventoEditando ? eventoEditando.status : "ABERTO", // mantém o status atual se editando
    };

    try {
      let response;
      if (eventoEditando) {
        // Edição: PUT /evento/{uuid}
        response = await apiFetch(`/evento/${eventoEditando.uuid}`, {
          method: "PUT",
          body: JSON.stringify(payload),
        });
        setMensagem("Evento atualizado com sucesso!");
      } else {
        // Criação: POST /evento
        response = await apiFetch("/evento", {
          method: "POST",
          body: JSON.stringify(payload),
        });
        setMensagem("Evento criado com sucesso!");
      }

      setShowModal(false);
      // Limpar estados de edição
      setEventoEditando(null);
      // Recarregar a lista atualizada
      carregarEventos();
    } catch (err) {
      console.error(err);
      
    }
  };

  const handleExcluir = async (uuid) => {
    if (!window.confirm("Tem certeza que deseja excluir este evento?")) return;

    try {
      await apiFetch(`/evento/${uuid}`, { method: "DELETE" });
      setMensagem("Evento excluído com sucesso!");
      carregarEventos();
    } catch (err) {
      setErro("Erro ao excluir evento: " + err.message);
    }
  };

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
            onClick={handleAbrirModalCriar}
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
              backgroundColor: "#d1fae5",
              color: "#065f46",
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

        {erro && (
          <div
            style={{
              backgroundColor: "#fee2e2",
              color: "#991b1b",
              padding: "12px 16px",
              borderRadius: "8px",
              fontSize: "0.85rem",
              marginBottom: "24px",
              textAlign: "left",
            }}
          >
            {erro}
          </div>
        )}

        {/* Cards de Estatísticas Resumidas */}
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
            <div style={{ fontSize: "0.8rem", color: "#666", marginTop: "4px" }}>Eventos Abertos</div>
          </div>
        </div>

        {/* Lista de Eventos */}
        {carregando ? (
          <p>Carregando eventos...</p>
        ) : eventos.length === 0 ? (
          <p style={{ color: "#666" }}>Nenhum evento cadastrado no momento.</p>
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
                  alignItems: "flex-start",
                }}
              >
                {/* Ícone Lateral */}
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
                      {ev.nome}
                    </h3>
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
                    <span>📍 {ev.logradouro}, {ev.bairro} - {ev.cidade}/{ev.estado}</span>
                    <span>📅 {new Date(ev.dataEvento).toLocaleDateString("pt-BR")}</span>
                  </div>

                  <p style={{ fontSize: "0.82rem", color: "#666", margin: 0, lineHeight: "1.4" }}>
                    {ev.descricao}
                  </p>
                </div>

                {/* Botões de Ação */}
                <div style={{ display: "flex", gap: "8px", flexShrink: 0 }}>
                  <button
                    onClick={() => handleAbrirModalEditar(ev.uuid)}
                    style={{
                      backgroundColor: "#e0e7ff",
                      color: "#4f46e5",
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
                    onClick={() => handleExcluir(ev.uuid)}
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
        )}
      </div>

      {/* MODAL (criação/edição) */}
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
              maxHeight: "90vh",
              overflowY: "auto",
              boxShadow: "0 20px 40px rgba(0, 0, 0, 0.15)",
              textAlign: "left",
              position: "relative",
            }}
          >
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "20px" }}>
              <h2 style={{ fontSize: "1.3rem", fontWeight: "700", color: "#111", margin: 0 }}>
                {eventoEditando ? "Editar Evento" : "Novo Evento"}
              </h2>
              <button
                onClick={handleFecharModal}
                style={{ background: "none", border: "none", fontSize: "1.2rem", color: "#9ca3af", cursor: "pointer" }}
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleSubmitEvento} style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
              <div>
                <label style={{ display: "block", fontSize: "0.85rem", fontWeight: "600", color: "#374151", marginBottom: "6px" }}>
                  Nome do evento
                </label>
                <input
                  type="text"
                  placeholder="Spring Music Festival SP"
                  value={nome}
                  onChange={(e) => setNome(e.target.value)}
                  required
                  style={{ width: "100%", padding: "12px 14px", borderRadius: "10px", border: "none", backgroundColor: "#f1f0f7", outline: "none", boxSizing: "border-box" }}
                />
              </div>

              <div style={{ display: "grid", gridTemplateColumns: "1fr 2fr", gap: "12px" }}>
                <div>
                  <label style={{ display: "block", fontSize: "0.85rem", fontWeight: "600", color: "#374151", marginBottom: "6px" }}>
                    Estado (UF)
                  </label>
                  <input
                    type="text"
                    maxLength={2}
                    placeholder="SP"
                    value={estado}
                    onChange={(e) => setEstado(e.target.value.toUpperCase())}
                    required
                    style={{ width: "100%", padding: "12px 14px", borderRadius: "10px", border: "none", backgroundColor: "#f1f0f7", outline: "none", boxSizing: "border-box" }}
                  />
                </div>
                <div>
                  <label style={{ display: "block", fontSize: "0.85rem", fontWeight: "600", color: "#374151", marginBottom: "6px" }}>
                    Cidade
                  </label>
                  <input
                    type="text"
                    placeholder="São Paulo"
                    value={cidade}
                    onChange={(e) => setCidade(e.target.value)}
                    required
                    style={{ width: "100%", padding: "12px 14px", borderRadius: "10px", border: "none", backgroundColor: "#f1f0f7", outline: "none", boxSizing: "border-box" }}
                  />
                </div>
              </div>

              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px" }}>
                <div>
                  <label style={{ display: "block", fontSize: "0.85rem", fontWeight: "600", color: "#374151", marginBottom: "6px" }}>
                    Logradouro
                  </label>
                  <input
                    type="text"
                    placeholder="Av. Paulista, 1000"
                    value={logradouro}
                    onChange={(e) => setLogradouro(e.target.value)}
                    required
                    style={{ width: "100%", padding: "12px 14px", borderRadius: "10px", border: "none", backgroundColor: "#f1f0f7", outline: "none", boxSizing: "border-box" }}
                  />
                </div>
                <div>
                  <label style={{ display: "block", fontSize: "0.85rem", fontWeight: "600", color: "#374151", marginBottom: "6px" }}>
                    Bairro
                  </label>
                  <input
                    type="text"
                    placeholder="Bela Vista"
                    value={bairro}
                    onChange={(e) => setBairro(e.target.value)}
                    required
                    style={{ width: "100%", padding: "12px 14px", borderRadius: "10px", border: "none", backgroundColor: "#f1f0f7", outline: "none", boxSizing: "border-box" }}
                  />
                </div>
              </div>

              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px" }}>
                <div>
                  <label style={{ display: "block", fontSize: "0.85rem", fontWeight: "600", color: "#374151", marginBottom: "6px" }}>
                    Data do evento
                  </label>
                  <input
                    type="date"
                    value={dataEvento}
                    onChange={(e) => setDataEvento(e.target.value)}
                    required
                    style={{ width: "100%", padding: "12px 14px", borderRadius: "10px", border: "none", backgroundColor: "#f1f0f7", outline: "none", boxSizing: "border-box" }}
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
                    required
                    style={{ width: "100%", padding: "12px 14px", borderRadius: "10px", border: "none", backgroundColor: "#f1f0f7", outline: "none", boxSizing: "border-box" }}
                  />
                </div>
              </div>

              <div>
                <label style={{ display: "block", fontSize: "0.85rem", fontWeight: "600", color: "#374151", marginBottom: "6px" }}>
                  Descrição
                </label>
                <textarea
                  rows={3}
                  placeholder="Descrição do evento..."
                  value={descricao}
                  onChange={(e) => setDescricao(e.target.value)}
                  required
                  style={{ width: "100%", padding: "12px 14px", borderRadius: "10px", border: "none", backgroundColor: "#f1f0f7", outline: "none", resize: "vertical", boxSizing: "border-box" }}
                />
              </div>

              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px", marginTop: "12px" }}>
                <button
                  type="button"
                  onClick={handleFecharModal}
                  style={{ backgroundColor: "#f1f0f7", color: "#374151", border: "none", padding: "12px 0", borderRadius: "10px", fontWeight: "600", cursor: "pointer" }}
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  style={{ backgroundColor: "var(--purple-primary)", color: "#fff", border: "none", padding: "12px 0", borderRadius: "10px", fontWeight: "600", cursor: "pointer" }}
                >
                  {eventoEditando ? "💾 Salvar alterações" : "💾 Criar evento"}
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