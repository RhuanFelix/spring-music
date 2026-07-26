import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

function Login() {
  const [mostrarSenha, setMostrarSenha] = useState(false);
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [erro, setErro] = useState("");

  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    setErro("");

    const emailLimpo = email.trim().toLowerCase();

    // Redirecionamento baseado nos e-mails de demonstração
    if (emailLimpo === "carlos@email.com") {
      // Redireciona para a tela do Artista
      navigate("/artista"); // Se a sua rota no App.jsx tiver outro nome (ex: /artistapage), ajuste aqui!
    } else if (emailLimpo === "ana@email.com") {
      // Redireciona para a tela do Espectador/Usuário
      navigate("/spectator"); // Se a sua rota no App.jsx tiver outro nome (ex: /spectatorpage), ajuste aqui!
    } else if (emailLimpo === "admin@springmusic.com") {
      // Redireciona para o Admin ou Home
      navigate("/admin"); 
    } else {
      // Se digitar qualquer outro e-mail durante os testes, também manda pro artista para você poder visualizar
      navigate("/artista");
    }
  };

  // Função auxiliar para preencher rápido ao clicar nas contas de exemplo
  const preencherConta = (emailExemplo, senhaExemplo) => {
    setEmail(emailExemplo);
    setSenha(senhaExemplo);
  };

  return (
    <div
      style={{
        backgroundColor: "#f5f3ff",
        minHeight: "calc(100vh - 70px)",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        padding: "40px 20px",
      }}
    >
      {/* Ícone e Título Superior */}
      <div style={{ textAlign: "center", marginBottom: "24px" }}>
        <div
          style={{
            backgroundColor: "var(--purple-primary)",
            color: "#fff",
            width: "48px",
            height: "48px",
            borderRadius: "12px",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: "1.5rem",
            margin: "0 auto 12px auto",
          }}
        >
          🎵
        </div>
        <h1
          style={{
            fontSize: "1.8rem",
            fontWeight: "800",
            color: "#111",
            margin: "0 0 4px 0",
          }}
        >
          Bem-vindo de volta
        </h1>
        <p style={{ color: "#666", fontSize: "0.9rem", margin: 0 }}>
          Entre na sua conta Spring Music
        </p>
      </div>

      {/* Card Principal do Login */}
      <div
        style={{
          backgroundColor: "#ffffff",
          borderRadius: "16px",
          padding: "32px 28px",
          width: "100%",
          maxWidth: "420px",
          boxShadow: "0 4px 20px rgba(0, 0, 0, 0.03)",
          boxSizing: "border-box",
        }}
      >
        {erro && (
          <div
            style={{
              backgroundColor: "#fee2e2",
              color: "#991b1b",
              padding: "10px",
              borderRadius: "8px",
              fontSize: "0.85rem",
              marginBottom: "16px",
            }}
          >
            {erro}
          </div>
        )}

        <form
          onSubmit={handleSubmit}
          style={{ display: "flex", flexDirection: "column", gap: "18px" }}
        >
          {/* Campo Email */}
          <div style={{ textAlign: "left" }}>
            <label
              style={{
                display: "block",
                fontSize: "0.85rem",
                fontWeight: "600",
                color: "#333",
                marginBottom: "6px",
              }}
            >
              Email
            </label>
            <input
              type="email"
              placeholder="seu@email.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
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

          {/* Campo Senha */}
          <div style={{ textAlign: "left" }}>
            <label
              style={{
                display: "block",
                fontSize: "0.85rem",
                fontWeight: "600",
                color: "#333",
                marginBottom: "6px",
              }}
            >
              Senha
            </label>
            <div style={{ position: "relative" }}>
              <input
                type={mostrarSenha ? "text" : "password"}
                placeholder="••••••••"
                value={senha}
                onChange={(e) => setSenha(e.target.value)}
                required
                style={{
                  width: "100%",
                  padding: "12px 40px 12px 14px",
                  borderRadius: "8px",
                  border: "none",
                  backgroundColor: "#f1f0f7",
                  fontSize: "0.9rem",
                  outline: "none",
                  boxSizing: "border-box",
                }}
              />
              <button
                type="button"
                onClick={() => setMostrarSenha(!mostrarSenha)}
                style={{
                  position: "absolute",
                  right: "12px",
                  top: "50%",
                  transform: "translateY(-50%)",
                  background: "none",
                  border: "none",
                  cursor: "pointer",
                  fontSize: "1rem",
                  color: "#666",
                }}
              >
                👁️
              </button>
            </div>
          </div>

          {/* Botão Entrar */}
          <button
            type="submit"
            style={{
              width: "100%",
              backgroundColor: "var(--purple-primary)",
              color: "#fff",
              border: "none",
              padding: "12px 0",
              borderRadius: "8px",
              fontWeight: "600",
              fontSize: "0.95rem",
              marginTop: "4px",
              cursor: "pointer",
            }}
          >
            Entrar
          </button>
        </form>

        {/* Link para Cadastro */}
        <div
          style={{
            textAlign: "center",
            marginTop: "18px",
            fontSize: "0.85rem",
            color: "#666",
          }}
        >
          Não tem conta?{" "}
          <Link
            to="/cadastro"
            style={{
              color: "var(--purple-primary)",
              fontWeight: "700",
              textDecoration: "none",
            }}
          >
            Cadastre-se
          </Link>
        </div>

        {/* Box de Contas de Demonstração Interativas */}
        <div
          style={{
            marginTop: "24px",
            backgroundColor: "#f1f0f7",
            borderRadius: "10px",
            padding: "14px 16px",
            textAlign: "left",
            fontSize: "0.78rem",
            color: "#555",
            lineHeight: "1.6",
          }}
        >
          <div style={{ fontWeight: "700", color: "#444", marginBottom: "6px" }}>
            Contas de demonstração (clique para preencher):
          </div>
          <div
            onClick={() => preencherConta("admin@springmusic.com", "admin123")}
            style={{ cursor: "pointer", textDecoration: "underline" }}
          >
            <strong>Admin:</strong> admin@springmusic.com / admin123
          </div>
          <div
            onClick={() => preencherConta("ana@email.com", "123456")}
            style={{ cursor: "pointer", textDecoration: "underline" }}
          >
            <strong>Usuário:</strong> ana@email.com / 123456
          </div>
          <div
            onClick={() => preencherConta("carlos@email.com", "123456")}
            style={{ cursor: "pointer", textDecoration: "underline", color: "var(--purple-primary)", fontWeight: "bold" }}
          >
            <strong>Artista:</strong> carlos@email.com / 123456
          </div>
        </div>
      </div>
    </div>
  );
}

export default Login;