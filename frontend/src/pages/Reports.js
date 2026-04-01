import React, { useState, useEffect } from 'react';
import API from '../services/api';
import './Dashboard.css';

function Reports() {
  const [stats, setStats] = useState(null);
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [statsRes, bookingsRes] = await Promise.all([
          API.get('/bookings/stats'),
          API.get('/bookings')
        ]);
        setStats(statsRes.data);
        setBookings(bookingsRes.data);
      } catch (err) {
        console.log('Error:', err);
      }
      setLoading(false);
    };
    fetchData();
  }, []);

  if (loading) return <p style={{ textAlign: 'center', marginTop: '50px' }}>Loading reports...</p>;

  // simple report calculations
  const completedBookings = bookings.filter(b => b.status === 'returned');
  const cancelledBookings = bookings.filter(b => b.status === 'cancelled');
  const pendingPayments = bookings.filter(b => b.paymentStatus === 'pending' && b.status !== 'cancelled' && b.status !== 'rejected');

  return (
    <div className="dashboard-container">
      <h1>Reports</h1>

      {stats && (
        <div className="stats-grid">
          <div className="stat-card">
            <h3>Total Revenue</h3>
            <p className="stat-number">${stats.totalRevenue}</p>
          </div>
          <div className="stat-card">
            <h3>Completed Rentals</h3>
            <p className="stat-number">{completedBookings.length}</p>
          </div>
          <div className="stat-card">
            <h3>Cancelled Bookings</h3>
            <p className="stat-number">{cancelledBookings.length}</p>
          </div>
          <div className="stat-card">
            <h3>Pending Payments</h3>
            <p className="stat-number">{pendingPayments.length}</p>
          </div>
          <div className="stat-card">
            <h3>Total Cars</h3>
            <p className="stat-number">{stats.totalCars}</p>
          </div>
          <div className="stat-card">
            <h3>Total Bookings</h3>
            <p className="stat-number">{stats.totalBookings}</p>
          </div>
        </div>
      )}

      <div style={{ marginTop: '30px' }}>
        <h2 style={{ color: '#333' }}>Recent Completed Rentals</h2>
        {completedBookings.length === 0 ? (
          <p style={{ color: '#777' }}>No completed rentals yet.</p>
        ) : (
          <table className="manage-table" style={{ marginTop: '10px', background: 'white', boxShadow: '0 2px 5px rgba(0,0,0,0.1)', borderCollapse: 'collapse', width: '100%' }}>
            <thead>
              <tr style={{ backgroundColor: '#333', color: 'white' }}>
                <th style={{ padding: '12px 15px', textAlign: 'left' }}>Customer</th>
                <th style={{ padding: '12px 15px', textAlign: 'left' }}>Car</th>
                <th style={{ padding: '12px 15px', textAlign: 'left' }}>Amount</th>
                <th style={{ padding: '12px 15px', textAlign: 'left' }}>Payment</th>
              </tr>
            </thead>
            <tbody>
              {completedBookings.slice(0, 10).map((b) => (
                <tr key={b._id} style={{ borderBottom: '1px solid #ddd' }}>
                  <td style={{ padding: '12px 15px' }}>{b.userId ? b.userId.name : 'N/A'}</td>
                  <td style={{ padding: '12px 15px' }}>{b.carId ? b.carId.name : 'N/A'}</td>
                  <td style={{ padding: '12px 15px' }}>${b.totalPrice}</td>
                  <td style={{ padding: '12px 15px', color: b.paymentStatus === 'completed' ? '#28a745' : '#fd7e14', fontWeight: 'bold' }}>
                    {b.paymentStatus}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}

export default Reports;
