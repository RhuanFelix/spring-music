import React from 'react';
import { Link } from 'react-router-dom';

function Login() {
  return (
    <div className="form-container">
      <div className="form-header">
        <span className="icon">🎵</span>
        <h2>Bem-vindo de volta</h2>
        <p>Entre na sua conta Spring Music</p>
      </div>

      <form className="form">
        <label>
          Email
          <input type="email" placeholder="seu@email.com" />
        </label>

        <label>
          Senha
          <input type="password" placeholder="••••••" />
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
          <li>
            <strong>Admin:</strong> admin@springmusic.com / admin123
          </li>
          <li>
            <strong>Usuário:</strong> ana@email.com / 123456
          </li>
          <li>
            <strong>Artista:</strong> carlos@email.com / 123456
          </li>
        </ul>
      </div>
    </div>
  );
}

export default Login;
