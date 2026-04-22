import { useData } from '../context/DataContext';

export function useProducts() {
  const { products, loading, error, fetchProducts, addProduct, updateProduct, deleteProduct } = useData();
  return { products, loading, error, fetchProducts, addProduct, updateProduct, deleteProduct };
}