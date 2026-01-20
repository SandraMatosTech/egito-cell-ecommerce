import { BrowserRouter, Routes, Route } from 'react-router-dom';
import LoginPage from './pages/login';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css'; 
import FinanceiroPage from './pages/finance';
import SalesPage from './pages/sales';
import AddProductPage from './pages/addProduct';
import CategoriesPage from './pages/categories';
import InventoryPage from './pages/inventory'; 
import EditProductPage from './pages/editProductPage';
import AddSalePage from './pages/sales/addSale';
import CatalogPage from './pages/catalog'; 
import ProtectedRoute from './components/protectedRoute';

function App() {
  return (
    <BrowserRouter>
      <div className="App">
        <ToastContainer />
        <Routes>
          <Route path='/' element={<CatalogPage />} /> {/* ← Agora é a home */}
          <Route path="*" element={<CatalogPage />} />
          <Route path='/login' element={<LoginPage />} />
          <Route path='/estoque' element={<ProtectedRoute><InventoryPage/></ProtectedRoute>} />
          <Route path='/adicionar-produto' element={<ProtectedRoute><AddProductPage /></ProtectedRoute>} />
          <Route path='/categorias' element={<ProtectedRoute><CategoriesPage /></ProtectedRoute>}/>
          <Route path='/editar-produto' element={<ProtectedRoute><EditProductPage /></ProtectedRoute>} />
          <Route path='/vendas' element={<ProtectedRoute><SalesPage /> </ProtectedRoute>} />
          <Route path='/registrar-venda' element={<ProtectedRoute><AddSalePage /></ProtectedRoute>} />
          <Route path='/financeiro' element={<ProtectedRoute><FinanceiroPage /></ProtectedRoute>} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;
