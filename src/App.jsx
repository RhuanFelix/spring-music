import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './layout/Layout';
import Main from './componentes/Main';
import Cadastro from './views/Cadastro';
import Login from './views/Login';
import Ranking from './views/Raking';
import Artista from './views/Artistapage';
import Spectatorpage from './views/Spectatorpage';
import Adminpage from './views/Adminpage';
import Votarpage from './views/Votarpage';

function App() {
  return (
    <Router>
      <Routes>
        {/* Rota Pai (Layout com Header e Footer) */}
        <Route path="/" element={<Layout />}>
          
          {/* Rota padrão da Home (Renderiza o Main) */}
          <Route index element={<Main />} />
          
          {/* Rota do Cadastro */}
          <Route path="cadastro" element={<Cadastro />} />
          
          {/* Rota do Login */}
          <Route path="login" element={<Login />} />

          {/* Rota do Ranking */}
          <Route path="ranking" element={<Ranking />} />

          {/* Rota do Artista */}
          <Route path="artista" element={<Artista />} />

          {/* Rota do Spectator */}
          <Route path="espectador" element={<Spectatorpage />} />

          {/* Página de votação de um evento */}
          <Route path="votar" element={<Votarpage />} />

           {/* Rota do Admin */}
          <Route path="admin" element={<Adminpage />} />
          
        </Route>
      </Routes>
    </Router>
  );
}

export default App;
