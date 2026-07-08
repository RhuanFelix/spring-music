import React, { useState } from "react";
import { Container, Row, Col, Button, Form, Card, Alert } from "react-bootstrap";
import { Link } from "react-router-dom";

function AdminPage() {
  const [eventos, setEventos] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [mensagem, setMensagem] = useState("");

  // Campos do formulário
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

    const novoEvento = {
      nomeEvento,
      cidade,
      local,
      dataEvento,
      prazoVotacao,
      descricao,
    };

    setEventos([...eventos, novoEvento]);
    setMensagem("Evento criado com sucesso!");
    setShowForm(false);

    // Limpar campos
    setNomeEvento("");
    setCidade("");
    setLocal("");
    setDataEvento("");
    setPrazoVotacao("");
    setDescricao("");
  };

  return (
    <Container className="mt-4">
      <Row className="justify-content-center">
        <Col xs={12} md={10} lg={8}>
          <div className="p-4 rounded shadow" style={{ backgroundColor: "#f9f9f9" }}>
            <h2 className="text-center mb-4" style={{ color: "#6a0dad" }}>
              Olá senhor admin, gerencie seus eventos
            </h2>

            {mensagem && <Alert variant="info">{mensagem}</Alert>}

            {/* Botão para abrir formulário */}
            {!showForm && (
              <Button
                className="mb-3"
                style={{ backgroundColor: "#6a0dad", border: "none" }}
                onClick={() => setShowForm(true)}
              >
                Criar evento
              </Button>
            )}

            {/* Formulário de criação */}
            {showForm && (
              <Form onSubmit={handleCriarEvento} className="mb-4">
                <Form.Group className="mb-3">
                  <Form.Label>Nome do evento</Form.Label>
                  <Form.Control
                    type="text"
                    value={nomeEvento}
                    onChange={(e) => setNomeEvento(e.target.value)}
                  />
                </Form.Group>

                <Row>
                  <Col>
                    <Form.Group className="mb-3">
                      <Form.Label>Cidade</Form.Label>
                      <Form.Control
                        type="text"
                        value={cidade}
                        onChange={(e) => setCidade(e.target.value)}
                      />
                    </Form.Group>
                  </Col>
                  <Col>
                    <Form.Group className="mb-3">
                      <Form.Label>Local</Form.Label>
                      <Form.Control
                        type="text"
                        value={local}
                        onChange={(e) => setLocal(e.target.value)}
                      />
                    </Form.Group>
                  </Col>
                </Row>

                <Row>
                  <Col>
                    <Form.Group className="mb-3">
                      <Form.Label>Data do evento</Form.Label>
                      <Form.Control
                        type="date"
                        value={dataEvento}
                        onChange={(e) => setDataEvento(e.target.value)}
                      />
                    </Form.Group>
                  </Col>
                  <Col>
                    <Form.Group className="mb-3">
                      <Form.Label>Prazo de votação</Form.Label>
                      <Form.Control
                        type="date"
                        value={prazoVotacao}
                        onChange={(e) => setPrazoVotacao(e.target.value)}
                      />
                    </Form.Group>
                  </Col>
                </Row>

                <Form.Group className="mb-3">
                  <Form.Label>Descrição</Form.Label>
                  <Form.Control
                    as="textarea"
                    rows={3}
                    value={descricao}
                    onChange={(e) => setDescricao(e.target.value)}
                  />
                </Form.Group>

                <div className="d-flex justify-content-between">
                  <Button
                    variant="secondary"
                    onClick={() => setShowForm(false)}
                  >
                    Cancelar
                  </Button>
                  <Button
                    type="submit"
                    style={{ backgroundColor: "#6a0dad", border: "none" }}
                  >
                    Criar evento
                  </Button>
                </div>
              </Form>
            )}

            {/* Lista de eventos criados */}
            <h4 style={{ color: "#6a0dad" }}>Eventos criados</h4>
            <Row>
              {eventos.map((evento, index) => (
                <Col key={index} md={6} className="mb-3">
                  <Card>
                    <Card.Body>
                      <Card.Title>{evento.nomeEvento}</Card.Title>
                      <Card.Subtitle className="mb-2 text-muted">
                        {evento.cidade} – {evento.local}
                      </Card.Subtitle>
                      <Card.Text>
                        <strong>Data:</strong> {evento.dataEvento} <br />
                        <strong>Prazo de votação:</strong> {evento.prazoVotacao} <br />
                        {evento.descricao}
                      </Card.Text>
                    </Card.Body>
                  </Card>
                </Col>
              ))}
            </Row>

            {/* Botões extras de navegação */}
            <div className="d-flex justify-content-between mt-3">
              <Button as={Link} to="/" style={{ backgroundColor: "#6a0dad", border: "none" }}>
                ← Home
              </Button>
              <Button as={Link} to="/login" style={{ backgroundColor: "#6a0dad", border: "none" }}>
                ← Login
              </Button>
            </div>
          </div>
        </Col>
      </Row>
    </Container>
  );
}

export default AdminPage;
