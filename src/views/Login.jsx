import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

function Login() {
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [erro, setErro] = useState('');
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();

    if (!email.trim() || !senha.trim()) {
      setErro('Por favor, preencha todos os campos.');
      return;
    }

    if (senha.length < 6) {
      setErro('A senha deve conter pelo menos 6 caracteres.');
      return;
    }

    // --- DEMO USERS ---
    if (email === "admin@springmusic.com" && senha === "admin123") {
      navigate("/admin"); // Admin → pode ir para Home ou painel admin
    } else if (email === "ana@email.com" && senha === "123456") {
      navigate("/spectator"); // Espectador → vai para Spectatorpage
    } else if (email === "carlos@email.com" && senha === "123456") {
      navigate("/artista"); // Artista → vai para tela do artista
    } else {
      setErro("Email ou senha inválidos.");
    }
  };

  return (
    <div className="form-container">
      <div className="form-header">
        <span className="icon">🎵</span>
        <h2>Bem-vindo de volta</h2>
        <p>Entre na sua conta Spring Music</p>
      </div>

      {erro && (
        <div style={{
          backgroundColor: '#ffdddd',
          color: '#d8000c',
          padding: '10px',
          borderRadius: '4px',
          marginBottom: '15px',
          textAlign: 'center',
          fontSize: '14px',
          fontWeight: 'bold',
          border: '1px solid #d8000c'
        }}>
          {erro}
        </div>
      )}

      <form className="form" onSubmit={handleLogin}>
        <label>
          Email
          <input 
            type="email" 
            placeholder="seu@email.com" 
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </label>

        <label>
          Senha
          <input 
            type="password" 
            placeholder="••••••" 
            value={senha}
            onChange={(e) => setSenha(e.target.value)}
          />
        </label>

        <button type="submit" className="btn-form">
          Entrar
        </button>
      </form>

      <p className="form-footer">
        Não tem conta? <Link to="/cadastro">Cadastre-se</Link>
      </p>

      <div className="demo-accounts">
        <h3>Contas de demonstração</h3>
        <ul>
          <li><strong>Admin:</strong> admin@springmusic.com / admin123</li>
          <li><strong>Espectador:</strong> ana@email.com / 123456</li>
          <li><strong>Artista:</strong> carlos@email.com / 123456</li>
        </ul>
      </div>
    </div>
  );
}

export default Login;
