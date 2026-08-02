import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { apiFetch } from "../services/api";

const formatarData = (data) => {
  if (!data) return "Data não informada";

  const dataFormatada = new Date(data);
  return Number.isNaN(dataFormatada.getTime())
    ? data
    : dataFormatada.toLocaleDateString("pt-BR");
};

function Votarpage() {
  const navigate = useNavigate();
  const location = useLocation();
  const eventoDaNavegacao = location.state?.evento || null;
  const [evento, setEvento] = useState(eventoDaNavegacao);
  const [artistas, setArtistas] = useState([]);
  const [artistaSelecionado, setArtistaSelecionado] = useState(null);
  const [artistasVotadosUuids, setArtistasVotadosUuids] = useState(new Set());
  const [carregando, setCarregando] = useState(true);
  const [confirmando, setConfirmando] = useState(false);
  const [erro, setErro] = useState("");

  useEffect(() => {
    const carregarDados = async () => {
      const eventoUuid = eventoDaNavegacao?.uuid;

      if (!eventoUuid) {
        setErro("Não foi possível identificar o evento da votação.");
        setCarregando(false);
        return;
      }

      try {
        setCarregando(true);
        setErro("");

        const [artistasData, votosData] = await Promise.all([
          apiFetch(`/evento/${eventoUuid}/artistas`, { method: "GET" }),
          apiFetch("/voto", { method: "GET" }),
        ]);

        setEvento(eventoDaNavegacao);
        const listaArtistas = Array.isArray(artistasData)
          ? artistasData
          : artistasData?.artistas || [];
        setArtistas(listaArtistas);

        const votosDoEvento = (votosData || []).filter(
          (voto) => voto.nomeEvento === eventoDaNavegacao.nome
        );
        setArtistasVotadosUuids(new Set(votosDoEvento.map((voto) => voto.artista)));
      } catch (err) {
        setErro(`Não foi possível carregar a votação: ${err.message}`);
      } finally {
        setCarregando(false);
      }
    };

    carregarDados();
  }, [eventoDaNavegacao]);

  const confirmarVoto = async () => {
    if (!artistaSelecionado) return;

    try {
      setConfirmando(true);
      setErro("");
      await apiFetch("/voto", {
        method: "POST",
        body: JSON.stringify({
          uuidArtista: artistaSelecionado.uuidArtista,
          uuidEvento: evento.uuid,
        }),
      });

      const uuidArtista = artistaSelecionado.uuidArtista;
      setArtistasVotadosUuids((artistasVotadosAtuais) =>
        new Set(artistasVotadosAtuais).add(uuidArtista)
      );
      setArtistas((artistasAtuais) =>
        artistasAtuais.map((item) => {
          const itemUuid = item.uuidArtista;
          return itemUuid === uuidArtista
            ? { ...item, qtdVoto: item.qtdVoto + 1 }
            : item;
        })
      );
      setArtistaSelecionado(null);
    } catch (err) {
      setErro(`Não foi possível confirmar o voto: ${err.message}`);
    } finally {
      setConfirmando(false);
    }
  };

  const container = { maxWidth: "1000px", margin: "0 auto", padding: "32px 20px 56px" };
  const card = {
    background: "#fff",
    border: "1px solid #e5e7eb",
    borderRadius: "16px",
    padding: "22px",
    boxShadow: "0 3px 12px rgba(0,0,0,0.04)",
  };

  return (
    <section style={{ minHeight: "80vh", background: "#f8f7fc" }}>
      <div style={container}>
        <button
          type="button"
          onClick={() => navigate("/")}
          style={{ border: "none", background: "transparent", color: "var(--purple-primary)", cursor: "pointer", fontWeight: "700", fontSize: "0.95rem", padding: "0 0 22px" }}
        >
          ← Voltar aos eventos
        </button>

        {erro && <div style={{ background: "#fee2e2", color: "#991b1b", borderRadius: "10px", padding: "12px 16px", marginBottom: "20px" }}>{erro}</div>}

        {evento && (
          <div style={{ background: "linear-gradient(135deg, var(--purple-primary), var(--purple-dark))", color: "#fff", borderRadius: "18px", padding: "28px", marginBottom: "28px", boxShadow: "0 8px 22px rgba(138,43,226,.2)" }}>
            <h1 style={{ margin: "0 0 18px", fontSize: "2rem", fontWeight: "800" }}>{evento.nome}</h1>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "14px 28px", fontSize: "0.95rem" }}>
              <span>📍 {evento.logradouro || "Rua não informada"}, {evento.cidade || "Cidade não informada"}</span>
              <span>📅 {formatarData(evento.dataEvento)}</span>
              <span>🕒 Votação até {formatarData(evento.prazoVotacao)}</span>
              <span>👤 {artistas.length} {artistas.length === 1 ? "artista" : "artistas"}</span>
            </div>
          </div>
        )}

        <div style={{ marginBottom: "18px" }}>
          <h2 style={{ margin: 0, color: "#222", fontSize: "1.4rem" }}>Artistas participantes</h2>
          <p style={{ color: "#666", margin: "6px 0 0" }}>Escolha um artista para registrar seu voto.</p>
        </div>

        {carregando ? (
          <p style={{ color: "#666" }}>Carregando artistas...</p>
        ) : artistas.length === 0 ? (
          <p style={{ color: "#666" }}>Ainda não há artistas cadastrados neste evento.</p>
        ) : (
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: "18px" }}>
            {artistas.map((item) => {
              const artista = item;
              const uuidArtista = artista.uuidArtista;
              const votado = artistasVotadosUuids.has(uuidArtista);
              const votos = artista.qtdVoto;

              return (
                <article key={uuidArtista} style={{ ...card, display: "flex", flexDirection: "column", gap: "14px" }}>
                  <div>
                    <h3 style={{ margin: "0 0 8px", color: "#222", fontSize: "1.15rem" }}>{artista.nomeGrupo || artista.nome}</h3>
                    <p style={{ margin: 0, color: "#666", lineHeight: 1.5, minHeight: "48px" }}>{artista.descricaoApresentacao || artista.descricao || "Descrição não informada."}</p>
                  </div>
                  <span style={{ color: "#555", fontWeight: "600", fontSize: "0.9rem" }}>🗳️ {votos} {votos === 1 ? "voto" : "votos"}</span>
                  {votado ? (
                    <span style={{ alignSelf: "flex-start", background: "#d1fae5", color: "#065f46", fontWeight: "700", borderRadius: "999px", padding: "8px 14px", fontSize: "0.85rem" }}>✓ Votado</span>
                  ) : (
                    <button type="button" onClick={() => setArtistaSelecionado(artista)} style={{ border: "none", borderRadius: "10px", padding: "10px 14px", background: "var(--purple-primary)", color: "#fff", fontSize: "0.9rem", fontWeight: "700", cursor: "pointer" }}>
                      👍 Votar
                    </button>
                  )}
                </article>
              );
            })}
          </div>
        )}
      </div>

      {artistaSelecionado && (
        <div role="presentation" onMouseDown={() => !confirmando && setArtistaSelecionado(null)} style={{ position: "fixed", inset: 0, zIndex: 10, background: "rgba(17, 24, 39, .52)", display: "grid", placeItems: "center", padding: "20px" }}>
          <div role="dialog" aria-modal="true" aria-labelledby="titulo-confirmar-voto" onMouseDown={(event) => event.stopPropagation()} style={{ width: "min(100%, 460px)", background: "#fff", borderRadius: "16px", padding: "28px", boxShadow: "0 18px 40px rgba(0,0,0,.25)" }}>
            <h2 id="titulo-confirmar-voto" style={{ margin: "0 0 14px", color: "#222" }}>Confirmar voto</h2>
            <p style={{ margin: "0 0 12px", color: "#444" }}>Você está votando em <strong>{artistaSelecionado.nomeGrupo || artistaSelecionado.nome}</strong>.</p>
            <p style={{ margin: "0 0 24px", color: "#9a3412", lineHeight: 1.45 }}>Atenção: após votar, não será possível retirar o seu voto.</p>
            <div style={{ display: "flex", justifyContent: "flex-end", gap: "10px", flexWrap: "wrap" }}>
              <button type="button" onClick={() => setArtistaSelecionado(null)} disabled={confirmando} style={{ padding: "10px 16px", borderRadius: "9px", border: "1px solid #d1d5db", background: "#fff", color: "#374151", fontWeight: "700", cursor: "pointer" }}>Cancelar</button>
              <button type="button" onClick={confirmarVoto} disabled={confirmando} style={{ padding: "10px 16px", borderRadius: "9px", border: "none", background: "var(--purple-primary)", color: "#fff", fontWeight: "700", cursor: "pointer" }}>{confirmando ? "Confirmando..." : "Confirmar voto"}</button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

export default Votarpage;
