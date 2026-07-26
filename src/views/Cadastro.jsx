import React, { useState } from "react";
import { Link } from "react-router-dom";

function Cadastro() {
  const [tipoConta, setTipoConta] = useState("Espectador");
  const [mostrarSenha, setMostrarSenha] = useState(false);

  const [formData, setFormData] = useState({
    nome: "",
    cpf: "",
    email: "",
    senha: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Dados do cadastro:", { ...formData, tipoConta });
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
          Criar conta
        </h1>
        <p style={{ color: "#666", fontSize: "0.9rem", margin: 0 }}>
          Junte-se ao Spring Music
        </p>
      </div>

      {/* Card do Formulario */}
      <div
        style={{
          backgroundColor: "#ffffff",
          borderRadius: "16px",
          padding: "32px 28px",
          width: "100%",
          maxWidth: "440px",
          boxShadow: "0 4px 20px rgba(0, 0, 0, 0.03)",
          boxSizing: "border-box",
        }}
      >
        <form
          onSubmit={handleSubmit}
          style={{ display: "flex", flexDirection: "column", gap: "16px" }}
        >
          {/* Nome Completo */}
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
              Nome completo
            </label>
            <input
              type="text"
              name="nome"
              placeholder="Seu nome completo"
              value={formData.nome}
              onChange={handleChange}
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

          {/* CPF */}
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
              CPF
            </label>
            <input
              type="text"
              name="cpf"
              placeholder="000.000.000-00"
              value={formData.cpf}
              onChange={handleChange}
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

          {/* Email */}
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
              name="email"
              placeholder="seu@email.com"
              value={formData.email}
              onChange={handleChange}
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

          {/* Senha */}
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
                name="senha"
                placeholder="Mínimo 6 caracteres"
                value={formData.senha}
                onChange={handleChange}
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

          {/* Tipo de Conta */}
          <div style={{ textAlign: "left", marginTop: "4px" }}>
            <label
              style={{
                display: "block",
                fontSize: "0.85rem",
                fontWeight: "600",
                color: "#333",
                marginBottom: "8px",
              }}
            >
              Tipo de conta
            </label>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "10px" }}>
              {/* Opção Espectador */}
              <div
                onClick={() => setTipoConta("Espectador")}
                style={{
                  padding: "12px",
                  borderRadius: "10px",
                  border:
                    tipoConta === "Espectador"
                      ? "2px solid var(--purple-primary)"
                      : "1px solid #eee",
                  backgroundColor:
                    tipoConta === "Espectador" ? "#f3ebff" : "#f1f0f7",
                  cursor: "pointer",
                  transition: "all 0.2s",
                }}
              >
                <div
                  style={{
                    fontWeight: "700",
                    fontSize: "0.85rem",
                    color:
                      tipoConta === "Espectador"
                        ? "var(--purple-primary)"
                        : "#333",
                  }}
                >
                  Espectador
                </div>
                <div
                  style={{
                    fontSize: "0.72rem",
                    color: "#666",
                    marginTop: "2px",
                  }}
                >
                  Quero votar nos artistas
                </div>
              </div>

              {/* Opção Artista */}
              <div
                onClick={() => setTipoConta("Artista")}
                style={{
                  padding: "12px",
                  borderRadius: "10px",
                  border:
                    tipoConta === "Artista"
                      ? "2px solid var(--purple-primary)"
                      : "1px solid #eee",
                  backgroundColor:
                    tipoConta === "Artista" ? "#f3ebff" : "#f1f0f7",
                  cursor: "pointer",
                  transition: "all 0.2s",
                }}
              >
                <div
                  style={{
                    fontWeight: "700",
                    fontSize: "0.85rem",
                    color:
                      tipoConta === "Artista"
                        ? "var(--purple-primary)"
                        : "#333",
                  }}
                >
                  Artista
                </div>
                <div
                  style={{
                    fontSize: "0.72rem",
                    color: "#666",
                    marginTop: "2px",
                  }}
                >
                  Quero me apresentar
                </div>
              </div>
            </div>
          </div>

          {/* Botão de Envio */}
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
              marginTop: "12px",
              cursor: "pointer",
            }}
          >
            Criar conta
          </button>
        </form>

        {/* Link para Login */}
        <div
          style={{
            textAlign: "center",
            marginTop: "20px",
            fontSize: "0.85rem",
            color: "#666",
          }}
        >
          Já tem conta?{" "}
          <Link
            to="/login"
            style={{
              color: "var(--purple-primary)",
              fontWeight: "700",
              textDecoration: "none",
            }}
          >
            Entrar
          </Link>
        </div>
      </div>
    </div>
  );
}

export default Cadastro;