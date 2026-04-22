import React, { createContext, useCallback, useContext, useMemo, useState } from 'react';
import { api } from '../api/axiosInstance';

const DataContext = createContext(null);

export function useData() {
  return useContext(DataContext);
}

export function DataProvider({ children }) {
  const [users, setUsers] = useState([]);
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const fetchUsers = useCallback(async () => {
    setLoading(true);
    setError('');

    try {
      const response = await api.get('/Users');
      const usersData = Array.isArray(response.data) ? response.data : response.data?.data || [];
      setUsers(usersData);
    } catch (error) {
      setError(error.response?.data?.message || 'Foydalanuvchilarni olishda xatolik bo‘ldi');
    } finally {
      setLoading(false);
    }
  }, []);

  const addUser = useCallback(async (userData) => {
    setLoading(true);
    setError('');

    try {
      const response = await api.post('/Users', userData);
      const newUser = response.data?.data || response.data;
      setUsers((prevUsers) => [newUser, ...prevUsers]);
    } catch (error) {
      setError(error.response?.data?.message || 'Foydalanuvchi qo‘shishda xatolik bo‘ldi');
      throw error;
    } finally {
      setLoading(false);
    }
  }, []);

  const updateUser = useCallback(async (id, userData) => {
    setLoading(true);
    setError('');

    try {
      const response = await api.patch(`/Users/${id}`, userData);
      const updatedUser = response.data?.data || response.data;

      setUsers((prevUsers) =>
        prevUsers.map((item) => {
          if (item.id === id) {
            return updatedUser;
          }

          return item;
        })
      );
    } catch (error) {
      setError(error.response?.data?.message || 'Foydalanuvchini tahrirlashda xatolik bo‘ldi');
      throw error;
    } finally {
      setLoading(false);
    }
  }, []);

  const deleteUser = useCallback(async (id) => {
    setLoading(true);
    setError('');

    try {
      await api.delete(`/Users/${id}`);
      setUsers((prevUsers) => prevUsers.filter((item) => item.id !== id));
    } catch (error) {
      setError(error.response?.data?.message || 'Foydalanuvchini o‘chirishda xatolik bo‘ldi');
      throw error;
    } finally {
      setLoading(false);
    }
  }, []);

  const fetchProducts = useCallback(async () => {
    setLoading(true);
    setError('');

    try {
      const response = await api.get('/Products');
      const productsData = Array.isArray(response.data) ? response.data : response.data?.data || [];
      setProducts(productsData);
    } catch (error) {
      setError(error.response?.data?.message || 'Mahsulotlarni olishda xatolik bo‘ldi');
    } finally {
      setLoading(false);
    }
  }, []);

  const addProduct = useCallback(async (productData) => {
    setLoading(true);
    setError('');

    try {
      const response = await api.post('/Products', productData);
      const newProduct = response.data?.data || response.data;
      setProducts((prevProducts) => [newProduct, ...prevProducts]);
    } catch (error) {
      setError(error.response?.data?.message || 'Mahsulot qo‘shishda xatolik bo‘ldi');
      throw error;
    } finally {
      setLoading(false);
    }
  }, []);

  const updateProduct = useCallback(async (id, productData) => {
    setLoading(true);
    setError('');

    try {
      const response = await api.patch(`/Products/${id}`, productData);
      const updatedProduct = response.data?.data || response.data;

      setProducts((prevProducts) =>
        prevProducts.map((item) => {
          if (item.id === id) {
            return updatedProduct;
          }

          return item;
        })
      );
    } catch (error) {
      setError(error.response?.data?.message || 'Mahsulotni tahrirlashda xatolik bo‘ldi');
      throw error;
    } finally {
      setLoading(false);
    }
  }, []);

  const deleteProduct = useCallback(async (id) => {
    setLoading(true);
    setError('');

    try {
      await api.delete(`/Products/${id}`);
      setProducts((prevProducts) => prevProducts.filter((item) => item.id !== id));
    } catch (error) {
      setError(error.response?.data?.message || 'Mahsulotni o‘chirishda xatolik bo‘ldi');
      throw error;
    } finally {
      setLoading(false);
    }
  }, []);

  const value = useMemo(() => {
    return {
      users,
      products,
      loading,
      error,
      fetchUsers,
      addUser,
      updateUser,
      deleteUser,
      fetchProducts,
      addProduct,
      updateProduct,
      deleteProduct,
    };
  }, [users, products, loading, error, fetchUsers, addUser, updateUser, deleteUser, fetchProducts, addProduct, updateProduct, deleteProduct]);

  return <DataContext.Provider value={value}>{children}</DataContext.Provider>;
}
