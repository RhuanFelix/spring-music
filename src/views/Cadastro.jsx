import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

function Cadastro() {
  // 1. Estados para cada um dos campos do formulário
  const [nome, setNome] = useState('');
  const [cpf, setCpf] = useState('');
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [tipoConta, setTipoConta] = useState(''); // Para guardar 'espectador' ou 'artista'

  // 2. Estado para feedback visual de erro ou sucesso
  const [erro, setErro] = useState('');

  // 3. Hook para redirecionar após o cadastro
  const navigate = useNavigate();

  // 4. Função que gerencia o envio do cadastro
  const handleCadastro = (e) => {
    e.preventDefault(); // Impede o recarregamento da página

    // --- VALIDAÇÃO BÁSICA ---
    if (!nome.trim() || !cpf.trim() || !email.trim() || !senha.trim()) {
      setErro('Por favor, preencha todos os campos obrigatórios.');
      return;
    }

    if (senha.length < 6) {
      setErro('A senha deve conter pelo menos 6 caracteres.');
      return;
    }

    if (!tipoConta) {
      setErro('Por favor, selecione o tipo de conta (Espectador ou Artista).');
      return;
    }

    // --- SUCESSO SIMULADO ---
    setErro(''); // Limpa os erros se passar em tudo
    alert('Conta criada com sucesso! Redirecionando para o login...');
    
    // Após cadastrar, mandamos o usuário para a tela de login
    navigate('/login');
  };

  return (
    <div className="form-container">
      <div className="form-header">
        <span className="icon">🎵</span>
        <h2>Criar conta</h2>
        <p>Junte-se ao Spring Music</p>
      </div>

      {/* FEEDBACK VISUAL: Alerta de erro caso falte algo */}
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

      {/* Vinculamos a função handleCadastro ao formulário */}
      <form className="form" onSubmit={handleCadastro}>
        <label>
          Nome completo
          <input 
            type="text" 
            placeholder="Seu nome completo" 
            value={nome}
            onChange={(e) => setNome(e.target.value)}
          />
        </label>

        <label>
          CPF
          <input 
            type="text" 
            placeholder="000.000.000-00" 
            value={cpf}
            onChange={(e) => setCpf(e.target.value)}
          />
        </label>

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
            placeholder="Mínimo 6 caracteres" 
            value={senha}
            onChange={(e) => setSenha(e.target.value)}
          />
        </label>

        {/* Capturando o valor dos Radio Buttons */}
        <div className="account-type">
          <p>Tipo de conta</p>
          <label>
            <input 
              type="radio" 
              name="tipo" 
              value="espectador" 
              checked={tipoConta === 'espectador'}
              onChange={(e) => setTipoConta(e.target.value)}
            />
            Espectador – Quero votar nos artistas
          </label>
          <label>
            <input 
              type="radio" 
              name="tipo" 
              value="artista" 
              checked={tipoConta === 'artista'}
              onChange={(e) => setTipoConta(e.target.value)}
            />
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