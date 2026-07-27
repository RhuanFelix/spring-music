import { useState, useEffect } from "react";
import { apiFetch } from "../services/api";
import { jwtDecode } from "jwt-decode";

function ArtistPage() {
  const [eventosInscritos, setEventosInscritos] = useState([]);
  const [eventosDisponiveis, setEventosDisponiveis] = useState([]);
  const [carregando, setCarregando] = useState(true);

  // Formulário
  const [nomeArtista, setNomeArtista] = useState("");
  const [descricao, setDescricao] = useState("");
  const [eventoSelecionadoUuid, setEventoSelecionadoUuid] = useState("");
  const [mensagem, setMensagem] = useState("");
  const [erro, setErro] = useState("");

  // Nome do usuário logado (pode ser recuperado do localStorage se salvo no Login)
  const token = localStorage.getItem("token") || "Artista";
  const nomeUsuario = jwtDecode(token)


  // Carregar dados iniciais do Backend
  const carregarDados = async () => {
    try {
      setCarregando(true);

      // 1. Buscar Eventos Abertos para o <select>
      const eventosData = await apiFetch("/evento/abertos", { method: "GET" });
      if (eventosData) {
        setEventosDisponiveis(eventosData);
      }

      // 2. Buscar Inscrições do Artista Logado
      // (Ajuste a rota abaixo conforme definida no Spring Boot controller: ex: /inscricao/minhas)
      const inscricoesData = await apiFetch("/artista/eventos", { method: "GET" });
      if (inscricoesData) {
        setEventosInscritos(inscricoesData);
      }
    } catch (err) {
      console.error("Erro ao carregar dados do artista:", err);
    } finally {
      setCarregando(false);
    }
  };

  useEffect(() => {
    carregarDados();
  }, []);

  const handleInscricao = async (e) => {
    e.preventDefault();
    setMensagem("");
    setErro("");

    if (!nomeArtista || !descricao || !eventoSelecionadoUuid) {
      setErro("Por favor, preencha todos os campos.");
      return;
    }

    const payload = {
      nomeGrupo: nomeArtista,
      descricaoApresentacao: descricao,
      idEvento: eventoSelecionadoUuid
    };

    try {
      await apiFetch("/artista", {
        method: "POST",
        body: JSON.stringify(payload),
      });

      setMensagem("Inscrição realizada com sucesso!");
      setNomeArtista("");
      setDescricao("");
      setEventoSelecionadoUuid("");

      // Atualizar dados da tela
      carregarDados();
    } catch (err) {
      setErro("Erro ao realizar inscrição: " + err.message);
    }
  };

  return (
    <div style={{ backgroundColor: "#f5f3ff", minHeight: "100vh", paddingBottom: "60px" }}>
      
      {/* Banner Superior */}
      <section
        className="hero-section"
        style={{
          padding: "40px 20px 60px 20px",
          textAlign: "center",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: "var(--purple-primary, #6b21a8)",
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
          style={{
            fontSize: "2.2rem",
            fontWeight: "800",
            margin: "0 0 6px 0",
            color: "#ffffff",
          }}
        >
          {nomeUsuario.nome}
        </h1>
        <p
          style={{
            margin: 0,
            opacity: 0.95,
            color: "#ffffff",
            fontSize: "0.95rem",
            fontWeight: "500",
          }}
        >
          Painel do Artista • Spring Music
        </p>
      </section>

      {/* Conteúdo Centralizado */}
      <div style={{ maxWidth: "800px", margin: "-25px auto 0 auto", padding: "0 20px" }}>
        
        {/* Cards de Estatísticas */}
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
            <div style={{ fontSize: "1.5rem", fontWeight: "800", color: "#111" }}>
              {eventosInscritos.reduce((total, item) => total + (item.quantidadeVotos || 0), 0)}
            </div>
            <div style={{ fontSize: "0.75rem", color: "#666" }}>Total de votos acumulados</div>
          </div>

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
          <h3 style={{ fontSize: "1.1rem", fontWeight: "700", color: "#111", marginBottom: "16px" }}>
            Minhas Inscrições
          </h3>

          {carregando ? (
            <p style={{ color: "#666" }}>Carregando suas inscrições...</p>
          ) : eventosInscritos.length === 0 ? (
            <p style={{ color: "#666" }}>Você ainda não está inscrito em nenhum evento.</p>
          ) : (
            <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
              {eventosInscritos.map((item) => {
                const artista = item.artista;
                const evento = item.evento;
                return (
                  <div
                    key={artista.uuid} // ou evento.uuid, mas use um que seja único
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
                        flexWrap: "wrap",
                        gap: "8px",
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
                          {artista.nomeGrupo}
                        </span>
                        {evento.cidade && (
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
                            {evento.cidade}
                          </span>
                        )}
                      </div>
                      {/* Se não houver votos, remova ou mostre 0 */}
                      <span style={{ fontSize: "0.85rem", fontWeight: "600", color: "#555" }}>
                        {0} votos
                      </span>
                    </div>

                    <div style={{ fontSize: "0.85rem", fontWeight: "600", color: "#444" }}>
                      {evento.nome}
                    </div>
                    <p style={{ fontSize: "0.8rem", color: "#666", margin: "6px 0 12px 0", lineHeight: "1.4" }}>
                      {artista.descricaoApresentacao}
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
                );
              })}
            </div>
          )}
        </div>

        {/* Seção: Formulário de Inscrição */}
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
          <h3 style={{ fontSize: "1.1rem", fontWeight: "700", color: "#111", marginBottom: "20px" }}>
            Inscrever-se em outro evento
          </h3>

          {mensagem && (
            <div
              style={{
                backgroundColor: "#d1fae5",
                color: "#065f46",
                padding: "10px 14px",
                borderRadius: "8px",
                fontSize: "0.85rem",
                marginBottom: "16px",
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
                padding: "10px 14px",
                borderRadius: "8px",
                fontSize: "0.85rem",
                marginBottom: "16px",
              }}
            >
              {erro}
            </div>
          )}

          <form onSubmit={handleInscricao} style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
            {/* Nome Artístico */}
            <div>
              <label style={{ display: "block", fontSize: "0.85rem", fontWeight: "600", color: "#333", marginBottom: "6px" }}>
                Nome artístico / Nome do grupo
              </label>
              <input
                type="text"
                placeholder="Como você quer ser conhecido no evento"
                value={nomeArtista}
                onChange={(e) => setNomeArtista(e.target.value)}
                required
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
              <label style={{ display: "block", fontSize: "0.85rem", fontWeight: "600", color: "#333", marginBottom: "6px" }}>
                Descrição da apresentação
              </label>
              <textarea
                rows={3}
                placeholder="Descreva brevemente o que você vai apresentar..."
                value={descricao}
                onChange={(e) => setDescricao(e.target.value)}
                required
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

            {/* Seleção de Evento Dinâmico */}
            <div>
              <label style={{ display: "block", fontSize: "0.85rem", fontWeight: "600", color: "#333", marginBottom: "6px" }}>
                Evento
              </label>
              <select
                value={eventoSelecionadoUuid}
                onChange={(e) => setEventoSelecionadoUuid(e.target.value)}
                required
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
                <option value="">Selecione um evento disponível</option>
                {eventosDisponiveis.map((ev) => (
                  <option key={ev.uuid} value={ev.uuid}>
                    {ev.nome} ({ev.cidade}/{ev.estado})
                  </option>
                ))}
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

            {/* Botão de Submit */}
            <button
              type="submit"
              style={{
                width: "100%",
                backgroundColor: "var(--purple-primary, #6b21a8)",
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