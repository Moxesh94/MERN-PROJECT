import React, { useState, useEffect } from 'react';
import API from '../services/api';
import './Dashboard.css';

function Dashboard() {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const user = JSON.parse(localStorage.getItem('user'));

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const { data } = await API.get('/bookings/stats');
        setStats(data);
      } catch (err) {
        console.log('Error fetching stats:', err);
      }
      setLoading(false);
    };
    fetchStats();
  }, []);

  if (loading) return <p style={{ textAlign: 'center', marginTop: '50px' }}>Loading dashboard...</p>;

  return (
    <div className="dashboard-container">
      <h1>{user.role === 'admin' ? 'Admin' : 'Staff'} Dashboard</h1>
      <p className="welcome-text">Welcome back, {user.name}!</p>
      
      {stats && (
        <div className="stats-grid">
          <div className="stat-card">
            <h3>Total Cars</h3>
            <p className="stat-number">{stats.totalCars}</p>
          </div>
          <div className="stat-card">
            <h3>Total Bookings</h3>
            <p className="stat-number">{stats.totalBookings}</p>
          </div>
          <div className="stat-card">
            <h3>Total Revenue</h3>
            <p className="stat-number">${stats.totalRevenue}</p>
          </div>
          <div className="stat-card">
            <h3>Pending Bookings</h3>
            <p className="stat-number">{stats.pendingBookings}</p>
          </div>
          <div className="stat-card">
            <h3>Approved</h3>
            <p className="stat-number">{stats.approvedBookings}</p>
          </div>
          <div className="stat-card">
            <h3>Picked</h3>
            <p className="stat-number">{stats.pickedBookings}</p>
          </div>
          <div className="stat-card">
            <h3>Returned</h3>
            <p className="stat-number">{stats.returnedBookings}</p>
          </div>
        </div>
      )}
    </div>
  );
}

export default Dashboard;
