import React, { useState, useMemo } from 'react';
import { useProductContext } from '../context/productcontext.tsx';
import { Link, useNavigate } from 'react-router-dom';
import FilterBar from '../components/filter.tsx';

const ITEMS_PER_PAGE = 6;

const HomePage = () => {
  const { state, deleteProduct } = useProductContext();
  const navigate = useNavigate();

  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('');
  const [minPrice, setMinPrice] = useState('');
  const [maxPrice, setMaxPrice] = useState('');
  const [currentPage, setCurrentPage] = useState(1);

  const filteredProducts = useMemo(() => {
    return state.products.filter(p => {
      const matchName = p.ten.toLowerCase().includes(search.toLowerCase());
      const matchCategory = category ? p.danhMuc === category : true;
      const matchMinPrice = minPrice ? p.gia >= Number(minPrice) : true;
      const matchMaxPrice = maxPrice ? p.gia <= Number(maxPrice) : true;
      return matchName && matchCategory && matchMinPrice && matchMaxPrice;
    });
  }, [state.products, search, category, minPrice, maxPrice]);

  const totalPages = Math.ceil(filteredProducts.length / ITEMS_PER_PAGE);
  const currentProducts = filteredProducts.slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE
  );

  const handleDelete = (id: number) => {
    if(window.confirm("Bạn có chắc chắn muốn xóa sản phẩm này?")) {
      deleteProduct(id);
    }
  }

  return (
    <div className="container mx-auto p-4">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold">Danh sách sản phẩm</h1>
        <Link to="/add" className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700">
          + Thêm mới
        </Link>
      </div>

      <FilterBar 
        search={search} setSearch={setSearch}
        category={category} setCategory={setCategory}
        minPrice={minPrice} setMinPrice={setMinPrice}
        maxPrice={maxPrice} setMaxPrice={setMaxPrice}
      />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {currentProducts.map(product => (
          <div key={product.id} className="border rounded shadow hover:shadow-lg p-4 bg-white">
            <h3 className="text-xl font-bold mb-2 text-blue-600">{product.ten}</h3>
            <p className="text-gray-600 mb-1">Danh mục: <span className="font-medium">{product.danhMuc}</span></p>
            <p className="text-red-500 font-bold text-lg mb-2">{product.gia.toLocaleString()} VND</p>
            <p className="text-sm text-gray-500 mb-4 line-clamp-2">{product.moTa}</p>
            
            <div className="flex justify-between mt-4">
              <button onClick={() => navigate(`/products/${product.id}`)} className="text-blue-500 hover:underline">Chi tiết</button>
              <div className="space-x-2">
                <button onClick={() => navigate(`/edit/${product.id}`)} className="bg-yellow-500 text-white px-3 py-1 rounded text-sm">Sửa</button>
                <button onClick={() => handleDelete(product.id)} className="bg-red-500 text-white px-3 py-1 rounded text-sm">Xóa</button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {totalPages > 1 && (
        <div className="flex justify-center items-center mt-8 space-x-4">
          <button 
            disabled={currentPage === 1}
            onClick={() => setCurrentPage(p => p - 1)}
            className="px-4 py-2 bg-gray-200 rounded disabled:opacity-50"
          >
            Previous
          </button>
          <span className="font-medium">Trang {currentPage} / {totalPages} (Tổng {filteredProducts.length} SP)</span>
          <button 
            disabled={currentPage === totalPages}
            onClick={() => setCurrentPage(p => p + 1)}
            className="px-4 py-2 bg-gray-200 rounded disabled:opacity-50"
          >
            Next
          </button>
        </div>
      )}
    </div>
  );
};

export default HomePage;