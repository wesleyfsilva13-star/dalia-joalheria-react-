import { Route, Routes } from 'react-router-dom'
import Footer from './components/footer/Footer';
import Header from './components/header/Header';
import Home from './pages/home/Home';
import ListaProdutos from './pages/listaProdutos/ListaProdutos';
import Detproduto from './pages/detProduto/DetProduto';
import CadastroProdutos from './pages/cadastro/Cadastro'; 
import Login from './pages/login/Login';

export default function App() {
  return (
    <>
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/colecao-dourado" element={<ListaProdutos />} />
        <Route path= "/det-produtos" element={<Detproduto />} />
        <Route path= "/login" element={<Login/>} />
        <Route path= "/cadastro" element={<CadastroProdutos />} />
      </Routes>
      <Footer />
    </>
  )
}