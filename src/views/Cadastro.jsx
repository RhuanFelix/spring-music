import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Form, Button, Alert, Container, Row, Col } from "react-bootstrap";

function Cadastro() {
  const [nome, setNome] = useState("");
  const [cpf, setCpf] = useState("");
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [tipoConta, setTipoConta] = useState("");
  const [erro, setErro] = useState("");

  const navigate = useNavigate();

  const handleCadastro = (e) => {
    e.preventDefault();

    if (!nome.trim() || !cpf.trim() || !email.trim() || !senha.trim()) {
      setErro("Por favor, preencha todos os campos obrigatórios.");
      return;
    }
    if (senha.length < 6) {
      setErro("A senha deve conter pelo menos 6 caracteres.");
      return;
    }
    if (!tipoConta) {
      setErro("Por favor, selecione o tipo de conta.");
      return;
    }

    setErro("");
    alert("Conta criada com sucesso! Redirecionando para o login...");
    navigate("/login");
  };

  return (
    <Container>
      <Row className="justify-content-center">
        <Col xs={12} md={6} lg={5}>
          <div className="form-container">
            <div className="form-header text-center mb-4">
              <span className="icon" style={{ fontSize: "30px", color: "#6a0dad" }}>
                🎵
              </span>
              <h2>Criar conta</h2>
              <p>Junte-se ao Spring Music</p>
            </div>

            {erro && (
              <Alert variant="danger" className="text-center">
                {erro}
              </Alert>
            )}

            <Form onSubmit={handleCadastro}>
              <Form.Group className="mb-3">
                <Form.Label>Nome completo</Form.Label>
                <Form.Control
                  type="text"
                  placeholder="Seu nome completo"
                  value={nome}
                  onChange={(e) => setNome(e.target.value)}
                />
              </Form.Group>

              <Form.Group className="mb-3">
                <Form.Label>CPF</Form.Label>
                <Form.Control
                  type="text"
                  placeholder="000.000.000-00"
                  value={cpf}
                  onChange={(e) => setCpf(e.target.value)}
                />
              </Form.Group>

              <Form.Group className="mb-3">
                <Form.Label>Email</Form.Label>
                <Form.Control
                  type="email"
                  placeholder="seu@email.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </Form.Group>

              <Form.Group className="mb-3">
                <Form.Label>Senha</Form.Label>
                <Form.Control
                  type="password"
                  placeholder="Mínimo 6 caracteres"
                  value={senha}
                  onChange={(e) => setSenha(e.target.value)}
                />
              </Form.Group>

              {/* Dropdown para selecionar tipo de conta */}
              <Form.Group className="mb-3 text-center">
                <Form.Label className="fw-bold">Tipo de conta</Form.Label>
                <Form.Select
                  value={tipoConta}
                  onChange={(e) => setTipoConta(e.target.value)}
                  className="w-75 mx-auto"
                >
                  <option value="">Selecione...</option>
                  <option value="espectador">Espectador – Quero votar nos artistas</option>
                  <option value="artista">Artista – Quero me apresentar</option>
                </Form.Select>
              </Form.Group>

              <Button
                type="submit"
                className="w-100"
                style={{ backgroundColor: "#6a0dad", border: "none" }}
              >
                Criar conta
              </Button>
            </Form>

            <div className="text-center mt-3">
              <Button
                as={Link}
                to="/"
                style={{ backgroundColor: "#6a0dad", border: "none", width: "200px" }}
              >
                ← Voltar para Home
              </Button>
            </div>

            <p className="form-footer text-center mt-3">
              Já tem conta? <Link to="/login">Entrar</Link>
            </p>
          </div>
        </Col>
      </Row>
    </Container>
  );
}

export default Cadastro;
