import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { apiFetchSemToken } from "../services/api";

function Cadastro() {
  const navigate = useNavigate();
  const [tipoConta, setTipoConta] = useState("Espectador");
  const [mostrarSenha, setMostrarSenha] = useState(false);
  const [carregando, setCarregando] = useState(false);
  const [erro, setErro] = useState("");
  const [sucesso, setSucesso] = useState(false);

  const [formData, setFormData] = useState({
    nome: "",
    cpf: "",
    email: "",
    senha: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErro("");
    setSucesso(false);
    setCarregando(true);

    // Mapeia o tipo de conta para o UserRole do backend (ESPECTADOR ou ARTISTA)
    const roleMap = {
      Espectador: "ESPECTADOR",
      Artista: "ARTISTA",
    };

    const payload = {
      nomeCompleto: formData.nome,
      cpf: formData.cpf,
      email: formData.email,
      senha: formData.senha,
      role: roleMap[tipoConta] || "ESPECTADOR",
    };

    try {
      await apiFetchSemToken("/auth/cadastrar", {
        method: "POST",
        body: JSON.stringify(payload),
      });

      setSucesso(true);
      setTimeout(() => {
        navigate("/login");
      }, 1500);
    } catch (err) {
      setErro(err.message || "Erro ao realizar cadastro. Verifique os dados.");
    } finally {
      setCarregando(false);
    }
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

        {sucesso && (
          <div
            style={{
              backgroundColor: "#dcfce7",
              color: "#166534",
              padding: "10px",
              borderRadius: "8px",
              fontSize: "0.85rem",
              marginBottom: "16px",
            }}
          >
            Cadastro realizado com sucesso! Redirecionando...
          </div>
        )}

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
                placeholder="Mínimo 8 caracteres"
                value={formData.senha}
                onChange={handleChange}
                minLength={8}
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
            disabled={carregando}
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
              cursor: carregando ? "not-allowed" : "pointer",
              opacity: carregando ? 0.7 : 1,
            }}
          >
            {carregando ? "Criando conta..." : "Criar conta"}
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