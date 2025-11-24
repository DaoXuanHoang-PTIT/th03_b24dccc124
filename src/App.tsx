import React from 'react';
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import { ProductProvider } from './context/productcontext.tsx';
import HomePage from './pages/home.tsx';
import AddProductPage from './pages/add.tsx';
import EditProductPage from './pages/edit.tsx';
import ProductDetailPage from './pages/detail.tsx';
import './App.css';

function App() {
  return (
    <ProductProvider>
      <BrowserRouter>
        <div className="min-h-screen bg-gray-50 text-gray-800 font-sans">
          
          <nav className="bg-blue-600 p-4 text-white shadow-md sticky top-0 z-10">
            <div className="container mx-auto flex items-center">
              <Link to="/" className="font-bold text-xl hover:text-gray-200 transition">
                 Quản Lý Sản Phẩm
              </Link>
            </div>
          </nav>
          
          <div className="container mx-auto p-4 mt-4">
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/products/:id" element={<ProductDetailPage />} />
              <Route path="/add" element={<AddProductPage />} />
              <Route path="/edit/:id" element={<EditProductPage />} />
              <Route path="*" element={<div className="text-center mt-10">404 - Trang không tồn tại</div>} />
            </Routes>
          </div>

        </div>
      </BrowserRouter>
    </ProductProvider>
  );
}

export default App;