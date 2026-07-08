import React, { useState } from "react";
import { Form, Button, Alert, Container, Row, Col } from "react-bootstrap";
import { Link } from "react-router-dom";

function ArtistPage() {
  const [eventosInscritos, setEventosInscritos] = useState([]);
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
    setEventosInscritos([...eventosInscritos, { nomeArtista, descricao, eventoSelecionado }]);
    setMensagem("Inscrição realizada com sucesso!");
    setNomeArtista("");
    setDescricao("");
    setEventoSelecionado("");
  };

  return (
    <Container className="mt-4">
      <Row className="justify-content-center">
        <Col xs={12} md={8} lg={6}>
          <div
            className="p-4 rounded shadow"
            style={{ backgroundColor: "#f9f9f9" }}
          >
            <h2 className="text-center mb-4" style={{ color: "#6a0dad" }}>
              Área do Artista
            </h2>

            {eventosInscritos.length > 0 ? (
              <div className="eventos-lista mb-4">
                <h4 style={{ color: "#6a0dad" }}>Meus eventos inscritos</h4>
                <ul>
                  {eventosInscritos.map((evento, index) => (
                    <li key={index} className="mb-2">
                      <strong>{evento.nomeArtista}</strong> – {evento.eventoSelecionado}
                      <p>{evento.descricao}</p>
                    </li>
                  ))}
                </ul>
              </div>
            ) : (
              <p className="text-center">Você ainda não está inscrito em nenhum evento.</p>
            )}

            <h4 className="mt-4" style={{ color: "#6a0dad" }}>
              Inscrever-se em um evento
            </h4>
            {mensagem && <Alert variant="info">{mensagem}</Alert>}
            <Form onSubmit={handleInscricao}>
              <Form.Group className="mb-3">
                <Form.Label>Nome do artista ou grupo</Form.Label>
                <Form.Control
                  type="text"
                  value={nomeArtista}
                  onChange={(e) => setNomeArtista(e.target.value)}
                />
              </Form.Group>

              <Form.Group className="mb-3">
                <Form.Label>Descrição da apresentação</Form.Label>
                <Form.Control
                  as="textarea"
                  rows={3}
                  value={descricao}
                  onChange={(e) => setDescricao(e.target.value)}
                />
              </Form.Group>

              <Form.Group className="mb-3">
                <Form.Label>Evento</Form.Label>
                <Form.Select
                  value={eventoSelecionado}
                  onChange={(e) => setEventoSelecionado(e.target.value)}
                >
                  <option value="">Selecione um evento</option>
                  <option value="Spring Music Festival 2025 – São Paulo">
                    Spring Music Festival 2025 – São Paulo
                  </option>
                  <option value="Spring Music Festival 2025 – Rio de Janeiro">
                    Spring Music Festival 2025 – Rio de Janeiro
                  </option>
                </Form.Select>
              </Form.Group>

              <Button
                type="submit"
                className="w-100 mb-3"
                style={{ backgroundColor: "#6a0dad", border: "none" }}
              >
                Inscrever
              </Button>
            </Form>

            {/* Botões extras de navegação */}
            <div className="d-flex justify-content-between">
              <Button
                as={Link}
                to="/"
                style={{ backgroundColor: "#6a0dad", border: "none" }}
              >
                ← Home
              </Button>
              <Button
                as={Link}
                to="/login"
                style={{ backgroundColor: "#6a0dad", border: "none" }}
              >
                ← Login
              </Button>
            </div>
          </div>
        </Col>
      </Row>
    </Container>
  );
}

export default ArtistPage;
