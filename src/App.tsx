import { Routes, Route } from 'react-router';
import Layout from './components/ui/Layout';
import { CategoriasPage } from './pages/CategoriasPage';
import { ProductosPage } from './pages/ProductosPage';
import './App.css';

function App() {
  return (
    <Layout>
      <Routes>
        <Route
          path='/'
          element={<CategoriasPage />}
        />
        <Route
          path='/categorias'
          element={<CategoriasPage />}
        />
        <Route
          path='/productos'
          element={<ProductosPage />}
        />
      </Routes>
    </Layout>
  );
}

export default App;
