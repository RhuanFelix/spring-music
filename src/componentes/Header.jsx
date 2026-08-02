import { jwtDecode } from "jwt-decode";
import { Link, useNavigate } from "react-router-dom";

function Header() {
  const navigate = useNavigate();
  const token = localStorage.getItem("token");
  let tipoUsuario = null

  if (token != null) {
    tipoUsuario = jwtDecode(token)
  }

  const sairSessao = () => {
    localStorage.removeItem("token");
    navigate("/");
  };

  return (
    <header className="header">
      <Link to="/" style={{ textDecoration: 'none', color: 'inherit' }}>
        <h1>🎵 Spring Music</h1>
      </Link>
      
      {!tipoUsuario ? (
        <nav>
          <Link to="/ranking">🏆 Ranking</Link>
          <Link to="/login">Entrar</Link>
          <Link to="/cadastro" className="btn-cadastrar">
            Cadastrar
          </Link>
        </nav>
      ) : (
        <nav>
          <Link to="/ranking">🏆 Ranking</Link>
          <Link to={`/${tipoUsuario.role.toLowerCase()}`}>{tipoUsuario.role}</Link>
          |
          <button
            type="button"
            style={{
              border: "none",
              backgroundColor: "#fff",
              cursor: "pointer"
            }}
            onClick={sairSessao}
          >
            Sair
          </button>
        </nav>
      )}
    </header>
  );
}

export default Header;