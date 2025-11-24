import React, { useState, useEffect } from 'react';
import { Product } from '../types/product';
import { useNavigate } from 'react-router-dom';

interface Props {
  initialData?: Product;
  onSubmit: (data: Product) => void;
  title: string;
}

const ProductForm: React.FC<Props> = ({ initialData, onSubmit, title }) => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState<Omit<Product, 'id'>>({
    ten: '', danhMuc: '', gia: 0, soLuong: 0, moTa: ''
  });
  const [errors, setErrors] = useState<{[key: string]: string}>({});

  useEffect(() => {
    if (initialData) {
      const { id, ...rest } = initialData;
      setFormData(rest);
    }
  }, [initialData]);

  const validate = () => {
    const newErrors: {[key: string]: string} = {};
    if (formData.ten.length < 3) newErrors.ten = 'Tên phải tối thiểu 3 ký tự';
    if (formData.gia <= 0) newErrors.gia = 'Giá phải lớn hơn 0';
    if (formData.soLuong <= 0 || !Number.isInteger(Number(formData.soLuong))) 
      newErrors.soLuong = 'Số lượng phải là số nguyên dương';
    if (!formData.danhMuc) newErrors.danhMuc = 'Vui lòng chọn danh mục';
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validate()) {
      const id = initialData ? initialData.id : Date.now();
      onSubmit({ ...formData, id });
      navigate('/');
    }
  };

  return (
    <div className="max-w-lg mx-auto p-6 bg-white rounded shadow">
      <h2 className="text-2xl font-bold mb-4">{title}</h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-sm font-medium">Tên sản phẩm</label>
          <input
            type="text"
            className="w-full border p-2 rounded"
            value={formData.ten}
            onChange={e => setFormData({...formData, ten: e.target.value})}
          />
          {errors.ten && <p className="text-red-500 text-sm">{errors.ten}</p>}
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium">Giá</label>
            <input
              type="number"
              className="w-full border p-2 rounded"
              value={formData.gia}
              onChange={e => setFormData({...formData, gia: Number(e.target.value)})}
            />
            {errors.gia && <p className="text-red-500 text-sm">{errors.gia}</p>}
          </div>
          <div>
            <label className="block text-sm font-medium">Số lượng</label>
            <input
              type="number"
              className="w-full border p-2 rounded"
              value={formData.soLuong}
              onChange={e => setFormData({...formData, soLuong: Number(e.target.value)})}
            />
            {errors.soLuong && <p className="text-red-500 text-sm">{errors.soLuong}</p>}
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium">Danh mục</label>
          <select
            className="w-full border p-2 rounded"
            value={formData.danhMuc}
            onChange={e => setFormData({...formData, danhMuc: e.target.value})}
          >
            <option value="">-- Chọn danh mục --</option>
            {['Điện tử', 'Quần áo', 'Đồ ăn', 'Sách', 'Khác'].map(cat => (
              <option key={cat} value={cat}>{cat}</option>
            ))}
          </select>
          {errors.danhMuc && <p className="text-red-500 text-sm">{errors.danhMuc}</p>}
        </div>

        <div>
          <label className="block text-sm font-medium">Mô tả</label>
          <textarea
            className="w-full border p-2 rounded"
            value={formData.moTa}
            onChange={e => setFormData({...formData, moTa: e.target.value})}
          />
        </div>

        <button type="submit" className="w-full bg-blue-600 text-white p-2 rounded hover:bg-blue-700">
          Lưu sản phẩm
        </button>
      </form>
    </div>
  );
};

export default ProductForm;