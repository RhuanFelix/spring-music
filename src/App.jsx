import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './layout/Layout';
import Main from './componentes/Main';
import Cadastro from './views/Cadastro';
import Login from './views/Login';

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
          
        </Route>
      </Routes>
    </Router>
  );
}

export default App;