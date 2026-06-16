import React from 'react';
import { Link } from 'react-router-dom';

function Cadastro() {
  return (
    <div className="form-container">
      <div className="form-header">
        <span className="icon">🎵</span>
        <h2>Criar conta</h2>
        <p>Junte-se ao Spring Music</p>
      </div>

      <form className="form">
        <label>
          Nome completo
          <input type="text" placeholder="Seu nome completo" />
        </label>

        <label>
          CPF
          <input type="text" placeholder="000.000.000-00" />
        </label>

        <label>
          Email
          <input type="email" placeholder="seu@email.com" />
        </label>

        <label>
          Senha
          <input type="password" placeholder="Mínimo 6 caracteres" />
        </label>

        <div className="account-type">
          <p>Tipo de conta</p>
          <label>
            <input type="radio" name="tipo" value="espectador" />
            Espectador – Quero votar nos artistas
          </label>
          <label>
            <input type="radio" name="tipo" value="artista" />
            Artista – Quero me apresentar
          </label>
        </div>

        <button type="submit" className="btn-form">
          Criar conta
        </button>
      </form>

      <p className="form-footer">
        Já tem conta? <Link to="/login">Entrar</Link>
      </p>
    </div>
  );
}

export default Cadastro;
