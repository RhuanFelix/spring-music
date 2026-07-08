import React, { useState } from "react";
import { Container, Row, Col, Form, Button, Alert } from "react-bootstrap";
import { Link } from "react-router-dom";

function SpectatorPage() {
  const [eventoSelecionado, setEventoSelecionado] = useState("");
  const [mensagem, setMensagem] = useState("");

  const handleEscolhaEvento = (e) => {
    e.preventDefault();
    if (!eventoSelecionado) {
      setMensagem("Por favor, selecione um evento.");
      return;
    }
    setMensagem(`Você escolheu o evento: ${eventoSelecionado}`);
    setEventoSelecionado("");
  };

  return (
    <Container className="mt-4">
      <Row className="justify-content-center">
        <Col xs={12} md={8} lg={6}>
          <div className="p-4 rounded shadow" style={{ backgroundColor: "#f9f9f9" }}>
            <h2 className="text-center mb-4" style={{ color: "#6a0dad" }}>
              Área do Espectador
            </h2>
            <p className="text-center">
              Escolha um evento para ver os artistas participantes e votar.
            </p>

            {mensagem && <Alert variant="info">{mensagem}</Alert>}

            <Form onSubmit={handleEscolhaEvento}>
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
                Confirmar evento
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

export default SpectatorPage;
