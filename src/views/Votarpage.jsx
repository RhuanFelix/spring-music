import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { apiFetch } from "../services/api";

const NOME_VOZ_PREFERIDA = "Google português do Brasil";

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
  const [narracaoAtivada, setNarracaoAtivada] = useState(false);


  const falarTexto = (texto) => {
    if (narracaoAtivada && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const uttr = new SpeechSynthesisUtterance(texto);
      uttr.lang = 'pt-BR';
      uttr.rate = 1.0;
      uttr.pitch = 1;

      const vozesEmPortugues = window.speechSynthesis
        .getVoices()
        .filter((voz) => voz.lang.toLowerCase().startsWith('pt-br'));
      const vozPreferida = vozesEmPortugues.find((voz) =>
        NOME_VOZ_PREFERIDA && voz.name.toLowerCase() === NOME_VOZ_PREFERIDA.toLowerCase()
      ) || vozesEmPortugues.find((voz) =>
        /natural|google portugu[eê]s|microsoft francisca|microsoft antonio|luciana/i.test(voz.name)
      ) || vozesEmPortugues[0];

      if (vozPreferida) uttr.voice = vozPreferida;
      window.speechSynthesis.speak(uttr);
    }
  };

  const pararAudio = () => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
  };

  const lerInstrucoes = () => {
    const texto = `Você está na página de votação do evento ${evento?.nome || ''}. Escolha um dos artistas listados abaixo e clique no botão Votar. Uma tela de confirmação aparecerá antes de registrar seu voto.`;
    falarTexto(texto);
  };

  const alternarNarracao = () => {
    if (narracaoAtivada) {
      pararAudio();
      setNarracaoAtivada(false);
      return;
    }

    setNarracaoAtivada(true);
  };

  const selecionarArtistaParaVoto = (artista) => {
    setArtistaSelecionado(artista);
    const nome = artista.nomeGrupo || artista.nome;
    falarTexto(`Atenção: Você selecionou ${nome}. Deseja confirmar seu voto? Esta ação não poderá ser desfeita.`);
  };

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

  useEffect(() => () => pararAudio(), []);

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
      
      const nomeCompletado = artistaSelecionado.nomeGrupo || artistaSelecionado.nome;
      falarTexto(`Sucesso! Seu voto no artista ${nomeCompletado} foi confirmado com sucesso.`);
      
      setArtistaSelecionado(null);
    } catch (err) {
      setErro(`Não foi possível confirmar o voto: ${err.message}`);
      falarTexto("Erro ao confirmar o voto. Tente novamente.");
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
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "10px", paddingBottom: "22px" }}>
          <button
            type="button"
            onClick={() => { pararAudio(); navigate("/"); }}
            style={{ border: "none", background: "transparent", color: "var(--purple-primary)", cursor: "pointer", fontWeight: "700", fontSize: "0.95rem" }}
          >
            ← Voltar aos eventos
          </button>

          {/* BARRA DE FERRAMENTAS DE ACESSIBILIDADE */}
          <div style={{ display: "flex", gap: "8px" }}>
            <button
              type="button"
              onClick={alternarNarracao}
              aria-pressed={narracaoAtivada}
              style={{ background: narracaoAtivada ? "#15803d" : "#2563eb", color: "#fff", border: "none", borderRadius: "8px", padding: "8px 14px", fontWeight: "600", fontSize: "0.85rem", cursor: "pointer", display: "flex", alignItems: "center", gap: "6px" }}
              aria-label={narracaoAtivada ? "Desativar narração por voz" : "Ativar narração por voz"}
            >
              {narracaoAtivada ? "🔊 Narração ativada" : "🔇 Ativar narração"}
            </button>
            <button
              type="button"
              onClick={lerInstrucoes}
              disabled={!narracaoAtivada}
              style={{ background: "#2563eb", color: "#fff", border: "none", borderRadius: "8px", padding: "8px 14px", fontWeight: "600", fontSize: "0.85rem", cursor: narracaoAtivada ? "pointer" : "not-allowed", opacity: narracaoAtivada ? 1 : 0.55, display: "flex", alignItems: "center", gap: "6px" }}
              aria-label="Ouvir instruções da página em voz alta"
            >
              🔊 Ouvir instruções
            </button>
            <button
              type="button"
              onClick={pararAudio}
              disabled={!narracaoAtivada}
              style={{ background: "#4b5563", color: "#fff", border: "none", borderRadius: "8px", padding: "8px 12px", fontWeight: "600", fontSize: "0.85rem", cursor: narracaoAtivada ? "pointer" : "not-allowed", opacity: narracaoAtivada ? 1 : 0.55 }}
              title="Parar áudio"
            >
              🔇 Parar Áudio
            </button>
          </div>
        </div>

        {erro && <div role="alert" style={{ background: "#fee2e2", color: "#991b1b", borderRadius: "10px", padding: "12px 16px", marginBottom: "20px" }}>{erro}</div>}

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
              const nomeArtista = artista.nomeGrupo || artista.nome;
              const descArtista = artista.descricaoApresentacao || artista.descricao || "Descrição não informada.";

              return (
                <article key={uuidArtista} style={{ ...card, display: "flex", flexDirection: "column", gap: "14px" }}>
                  <div>
                    <h3 style={{ margin: "0 0 8px", color: "#222", fontSize: "1.15rem" }}>{nomeArtista}</h3>
                    <p style={{ margin: 0, color: "#666", lineHeight: 1.5, minHeight: "48px" }}>{descArtista}</p>
                  </div>
                  
                  {/* BOTÃO INDIVIDUAL DE ÁUDIO DO ARTISTA */}
                  <button
                    type="button"
                    onClick={() => falarTexto(`Artista ${nomeArtista}. Descrição: ${descArtista}`)}
                    disabled={!narracaoAtivada}
                    style={{ alignSelf: "flex-start", border: "1px solid #d1d5db", background: "#f3f4f6", color: "#374151", borderRadius: "6px", padding: "4px 10px", fontSize: "0.8rem", fontWeight: "600", cursor: narracaoAtivada ? "pointer" : "not-allowed", opacity: narracaoAtivada ? 1 : 0.55 }}
                  >
                    🔊 Ouvir sobre {nomeArtista}
                  </button>

                  <span style={{ color: "#555", fontWeight: "600", fontSize: "0.9rem" }}>🗳️ {votos} {votos === 1 ? "voto" : "votos"}</span>
                  
                  {votado ? (
                    <span style={{ alignSelf: "flex-start", background: "#d1fae5", color: "#065f46", fontWeight: "700", borderRadius: "999px", padding: "8px 14px", fontSize: "0.85rem" }}>✓ Votado</span>
                  ) : (
                    <button 
                      type="button" 
                      onClick={() => selecionarArtistaParaVoto(artista)} 
                      style={{ border: "none", borderRadius: "10px", padding: "12px 14px", background: "var(--purple-primary)", color: "#fff", fontSize: "1rem", fontWeight: "700", cursor: "pointer" }}
                    >
                      👍 Votar em {nomeArtista}
                    </button>
                  )}
                </article>
              );
            })}
          </div>
        )}
      </div>

      {artistaSelecionado && (
        <div role="presentation" onMouseDown={() => { if (!confirmando) { pararAudio(); setArtistaSelecionado(null); } }} style={{ position: "fixed", inset: 0, zIndex: 10, background: "rgba(17, 24, 39, .75)", display: "grid", placeItems: "center", padding: "20px" }}>
          <div role="dialog" aria-modal="true" aria-labelledby="titulo-confirmar-voto" onMouseDown={(event) => event.stopPropagation()} style={{ width: "min(100%, 480px)", background: "#fff", borderRadius: "16px", padding: "28px", boxShadow: "0 18px 40px rgba(0,0,0,.3)", border: "2px solid var(--purple-primary)" }}>
            <h2 id="titulo-confirmar-voto" style={{ margin: "0 0 14px", color: "#222", fontSize: "1.5rem" }}>⚠️ Confirmar seu voto</h2>
            <p style={{ margin: "0 0 12px", color: "#111", fontSize: "1.1rem" }}>
              Você está votando em: <strong style={{ color: "var(--purple-primary)", fontSize: "1.2rem" }}>{artistaSelecionado.nomeGrupo || artistaSelecionado.nome}</strong>.
            </p>
            <p style={{ margin: "0 0 24px", color: "#9a3412", lineHeight: 1.45, fontWeight: "600", background: "#ffedd5", padding: "10px", borderRadius: "8px" }}>
              Atenção: após confirmar, não será possível alterar ou retirar o seu voto.
            </p>
            <div style={{ display: "flex", justifyContent: "flex-end", gap: "10px", flexWrap: "wrap" }}>
              <button 
                type="button" 
                onClick={() => { pararAudio(); setArtistaSelecionado(null); }} 
                disabled={confirmando} 
                style={{ padding: "12px 18px", borderRadius: "9px", border: "1px solid #d1d5db", background: "#fff", color: "#374151", fontWeight: "700", cursor: "pointer" }}
              >
                Cancelar
              </button>
              <button 
                type="button" 
                onClick={confirmarVoto} 
                disabled={confirmando} 
                style={{ padding: "12px 20px", borderRadius: "9px", border: "none", background: "var(--purple-primary)", color: "#fff", fontWeight: "700", fontSize: "1rem", cursor: "pointer" }}
              >
                {confirmando ? "Confirmando..." : "Sim, confirmar voto"}
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

export default Votarpage;
