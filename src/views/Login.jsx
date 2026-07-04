import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

function Login() {
  // 1. Estados para capturar o que o usuário digita
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  
  // 2. Estado para guardar a mensagem de erro (Feedback Visual)
  const [erro, setErro] = useState('');

  // 3. Hook para fazer o redirecionamento de tela
  const navigate = useNavigate();

  // 4. Função que gerencia o envio do formulário
  const handleLogin = (e) => {
    e.preventDefault(); // Evita que a página recarregue

    // --- VALIDAÇÃO BÁSICA ---
    if (!email.trim() || !senha.trim()) {
      setErro('Por favor, preencha todos os campos.');
      return;
    }

    if (senha.length < 6) {
      setErro('A senha deve conter pelo menos 6 caracteres.');
      return;
    }

    // --- SUCESSO ---
    setErro(''); // Limpa qualquer erro anterior
    
    // Aqui no futuro entrará a requisição para o seu back-end em Spring.
    // Por enquanto, simulamos o sucesso redirecionando para a página principal (Home)
    navigate('/'); 
  };

  return (
    <div className="form-container">
      <div className="form-header">
        <span className="icon">🎵</span>
        <h2>Bem-vindo de volta</h2>
        <p>Entre na sua conta Spring Music</p>
      </div>

      {/* FEEDBACK VISUAL: Se houver erro, exibe esta caixinha estilizada */}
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

      {/* Vinculamos a função handleLogin ao evento onSubmit do formulário */}
      <form className="form" onSubmit={handleLogin}>
        <label>
          Email
          <input 
            type="email" 
            placeholder="seu@email.com" 
            value={email}
            onChange={(e) => setEmail(e.target.value)} // Atualiza o estado do email
          />
        </label>

        <label>
          Senha
          <input 
            type="password" 
            placeholder="••••••" 
            value={senha}
            onChange={(e) => setSenha(e.target.value)} // Atualiza o estado da senha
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