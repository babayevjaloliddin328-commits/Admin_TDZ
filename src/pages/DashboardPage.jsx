import React, { useEffect, useState } from 'react';
import { api } from '../api/axiosInstance';

function DashboardPage() {
  const [usersCount, setUsersCount] = useState(0);
  const [productsCount, setProductsCount] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchStats = async () => {
      setLoading(true);
      setError('');

      try {
        const usersResponse = await api.get('/Users');
        const productsResponse = await api.get('/Products');

        const usersData = Array.isArray(usersResponse.data)
          ? usersResponse.data
          : usersResponse.data?.data || [];
        const productsData = Array.isArray(productsResponse.data)
          ? productsResponse.data
          : productsResponse.data?.data || [];

        setUsersCount(usersData.length);
        setProductsCount(productsData.length);
      } catch (error) {
        setError(error.response?.data?.message || 'Statistikani olishda xatolik bo‘ldi');
      } finally {
        setLoading(false);
      }
    };

    fetchStats();
  }, []);

  return (
    <div className="page">
      <div className="page-header">
        <h1>Dashboard</h1>
      </div>

      {loading ? <p className="info-text">Yuklanmoqda...</p> : null}
      {error ? <p className="error-text">{error}</p> : null}

      {!loading && !error ? (
        <div className="cards">
          <div className="card">
            <p className="card-label">Foydalanuvchilar soni</p>
            <h2>{usersCount}</h2>
          </div>
          <div className="card">
            <p className="card-label">Mahsulotlar soni</p>
            <h2>{productsCount}</h2>
          </div>
        </div>
      ) : null}
    </div>
  );
}

export default DashboardPage;
