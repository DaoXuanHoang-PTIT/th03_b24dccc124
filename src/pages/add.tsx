import React from 'react';
import ProductForm from '../components/form.tsx';
import { useProductContext } from '../context/productcontext.tsx';

const AddPage = () => {
  const { addProduct } = useProductContext();
  return <ProductForm title="Thêm sản phẩm mới" onSubmit={addProduct} />;
};
export default AddPage;