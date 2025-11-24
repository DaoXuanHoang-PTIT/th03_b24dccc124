import React, { createContext, useReducer, ReactNode, useContext } from 'react';
import { Product } from '../types/product';
import { initialProducts } from '../utils/data.ts';

type Action =
  | { type: 'ADD_PRODUCT'; payload: Product }
  | { type: 'UPDATE_PRODUCT'; payload: Product }
  | { type: 'DELETE_PRODUCT'; payload: number };

interface State {
  products: Product[];
}

interface ProductContextType {
  state: State;
  dispatch: React.Dispatch<Action>;
  addProduct: (product: Product) => void;
  updateProduct: (product: Product) => void;
  deleteProduct: (id: number) => void;
}

const ProductContext = createContext<ProductContextType | undefined>(undefined);

const productReducer = (state: State, action: Action): State => {
  switch (action.type) {
    case 'ADD_PRODUCT':
      return { ...state, products: [...state.products, action.payload] };
    case 'UPDATE_PRODUCT':
      return {
        ...state,
        products: state.products.map((p) =>
          p.id === action.payload.id ? action.payload : p
        ),
      };
    case 'DELETE_PRODUCT':
      return {
        ...state,
        products: state.products.filter((p) => p.id !== action.payload),
      };
    default:
      return state;
  }
};

export const ProductProvider = ({ children }: { children: ReactNode }) => {
  const [state, dispatch] = useReducer(productReducer, { products: initialProducts });

  const addProduct = (product: Product) => dispatch({ type: 'ADD_PRODUCT', payload: product });
  const updateProduct = (product: Product) => dispatch({ type: 'UPDATE_PRODUCT', payload: product });
  const deleteProduct = (id: number) => dispatch({ type: 'DELETE_PRODUCT', payload: id });

  return (
    <ProductContext.Provider value={{ state, dispatch, addProduct, updateProduct, deleteProduct }}>
      {children}
    </ProductContext.Provider>
  );
};

export const useProductContext = () => {
  const context = useContext(ProductContext);
  if (!context) throw new Error('useProductContext must be used within ProductProvider');
  return context;
};