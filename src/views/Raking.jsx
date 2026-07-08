import React, { useState } from "react";
import { Link } from "react-router-dom";

function Ranking({ artistas = [] }) {
  const estados = {
    PB: ["Conceição", "João Pessoa", "Campina Grande", "Patos"],
    RN: ["Natal", "Mossoró", "Caicó"],
    SP: ["São Paulo", "Campinas", "Guarulhos"],
    RJ: ["Rio de Janeiro", "Niterói", "Petrópolis"],
    // ... aqui você pode expandir com todos os estados e cidades do Brasil
  };

  const [estadoSelecionado, setEstadoSelecionado] = useState("");
  const [cidadesSelecionadas, setCidadesSelecionadas] = useState([]);

  const toggleCidade = (cidade) => {
    if (cidadesSelecionadas.includes(cidade)) {
      setCidadesSelecionadas(cidadesSelecionadas.filter((c) => c !== cidade));
    } else {
      setCidadesSelecionadas([...cidadesSelecionadas, cidade]);
    }
  };

  const toggleTodas = () => {
    const todasCidades = Object.values(estados).flat();
    if (cidadesSelecionadas.length === todasCidades.length) {
      setCidadesSelecionadas([]);
    } else {
      setCidadesSelecionadas(todasCidades);
    }
  };

  const artistasFiltrados = artistas
    .filter((a) =>
      cidadesSelecionadas.length === 0 ? true : cidadesSelecionadas.includes(a.cidade)
    )
    .sort((a, b) => b.votos - a.votos);

  return (
    <div className="ranking-container">
      <div className="ranking-header">
        <span className="icon">🏆</span>
        <h2>Ranking dos Artistas</h2>
        <p>Acompanhe a votação em tempo real</p>
      </div>

      {/* Filtro */}
      <div className="filter">
        <p>Filtrar por estado/cidade:</p>
        <button onClick={toggleTodas}>
          {cidadesSelecionadas.length === Object.values(estados).flat().length
            ? "Desmarcar todas"
            : "Selecionar todas"}
        </button>

        <select
          value={estadoSelecionado}
          onChange={(e) => {
            setEstadoSelecionado(e.target.value);
            setCidadesSelecionadas([]);
          }}
        >
          <option value="">Selecione um estado</option>
          {Object.keys(estados).map((sigla) => (
            <option key={sigla} value={sigla}>
              {sigla}
            </option>
          ))}
        </select>

        {estadoSelecionado && (
          <select
            multiple
            value={cidadesSelecionadas}
            onChange={(e) =>
              setCidadesSelecionadas(
                Array.from(e.target.selectedOptions, (opt) => opt.value)
              )
            }
          >
            {estados[estadoSelecionado].map((cidade) => (
              <option key={cidade} value={cidade}>
                {cidade}
              </option>
            ))}
          </select>
        )}
      </div>

      {/* Lista dinâmica */}
      {artistasFiltrados.length > 0 ? (
        <ul className="ranking-list">
          {artistasFiltrados.map((artista, index) => (
            <li key={artista.id} className="ranking-item">
              <span className="position">#{index + 1}</span>
              <span className="name">{artista.nome}</span>
              <span className="city">({artista.cidade})</span>
              <span className="votes">{artista.votos} votos</span>
            </li>
          ))}
        </ul>
      ) : (
        <p>Nenhum artista disponível no momento.</p>
      )}

      {/* Botão de voltar no rodapé */}
      <div className="back-button" style={{ marginTop: "40px", textAlign: "center" }}>
        <Link to="/" className="btn-voltar">
          ← Voltar para Home
        </Link>
      </div>
    </div>
  );
}

export default Ranking;
