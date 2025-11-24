import React from 'react';
import { useParams } from 'react-router-dom';
import ProductForm from '../components/form.tsx';
import { useProductContext } from '../context/productcontext.tsx';

const EditPage = () => {
  const { id } = useParams();
  const { state, updateProduct } = useProductContext();
  const productToEdit = state.products.find(p => p.id === Number(id));

  if (!productToEdit) return <div>Loading...</div>;

  return (
    <ProductForm 
      title="Chỉnh sửa sản phẩm" 
      initialData={productToEdit} 
      onSubmit={updateProduct} 
    />
  );
};
export default EditPage;