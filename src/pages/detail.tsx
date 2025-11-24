import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { useProductContext } from '../context/productcontext.tsx';

const DetailPage = () => {
  const { id } = useParams();
  const { state } = useProductContext();
  const product = state.products.find(p => p.id === Number(id));

  if (!product) return <div className="text-center mt-10">Không tìm thấy sản phẩm</div>;

  return (
    <div className="container mx-auto p-4 max-w-2xl">
      <Link to="/" className="text-blue-500 mb-4 inline-block">&larr; Quay lại</Link>
      <div className="bg-white p-6 rounded shadow-lg">
        <h1 className="text-3xl font-bold mb-4">{product.ten}</h1>
        <div className="grid grid-cols-2 gap-4 mb-6">
          <p><strong>Danh mục:</strong> {product.danhMuc}</p>
          <p><strong>Số lượng:</strong> {product.soLuong}</p>
          <p><strong>Giá:</strong> <span className="text-red-500 font-bold">{product.gia.toLocaleString()} đ</span></p>
          <p><strong>ID:</strong> {product.id}</p>
        </div>
        <div className="border-t pt-4">
          <h3 className="font-bold mb-2">Mô tả sản phẩm:</h3>
          <p className="text-gray-700">{product.moTa}</p>
        </div>
      </div>
    </div>
  );
};
export default DetailPage;