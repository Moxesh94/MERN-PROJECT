import React, { useState, useEffect } from 'react';
import API from '../services/api';
import './MyBookings.css';

function MyBookings() {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchBookings = async () => {
    try {
      const { data } = await API.get('/bookings/my');
      setBookings(data);
    } catch (err) {
      console.log('Error:', err);
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchBookings();
  }, []);

  const handleCancel = async (id) => {
    if (window.confirm('Are you sure you want to cancel this booking?')) {
      try {
        await API.put(`/bookings/${id}/cancel`);
        fetchBookings(); // refresh
      } catch (err) {
        alert(err.response?.data?.message || 'Cancel failed');
      }
    }
  };

  const handlePayment = async (id) => {
    try {
      await API.put(`/bookings/${id}/pay`);
      alert('Payment successful!');
      fetchBookings(); // refresh
    } catch (err) {
      alert(err.response?.data?.message || 'Payment failed');
    }
  };

  // helper to format date
  const formatDate = (date) => {
    return new Date(date).toLocaleDateString();
  };

  // helper for status badge color
  const getStatusClass = (status) => {
    switch (status) {
      case 'pending': return 'status-pending';
      case 'approved': return 'status-approved';
      case 'rejected': return 'status-rejected';
      case 'picked': return 'status-picked';
      case 'returned': return 'status-returned';
      case 'cancelled': return 'status-cancelled';
      default: return '';
    }
  };

  if (loading) return <p style={{ textAlign: 'center', marginTop: '50px' }}>Loading...</p>;

  return (
    <div className="bookings-container">
      <h1>My Bookings</h1>
      {bookings.length === 0 ? (
        <p className="no-bookings">You haven't made any bookings yet.</p>
      ) : (
        <table className="bookings-table">
          <thead>
            <tr>
              <th>Car</th>
              <th>Start Date</th>
              <th>End Date</th>
              <th>Total Price</th>
              <th>Status</th>
              <th>Payment</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {bookings.map((booking) => (
              <tr key={booking._id}>
                <td>{booking.carId ? `${booking.carId.name} (${booking.carId.brand})` : 'N/A'}</td>
                <td>{formatDate(booking.startDate)}</td>
                <td>{formatDate(booking.endDate)}</td>
                <td>${booking.totalPrice}</td>
                <td>
                  <span className={`status-badge ${getStatusClass(booking.status)}`}>
                    {booking.status}
                  </span>
                </td>
                <td>
                  <span className={booking.paymentStatus === 'completed' ? 'text-green' : 'text-orange'}>
                    {booking.paymentStatus}
                  </span>
                </td>
                <td>
                  {booking.status !== 'cancelled' && booking.status !== 'returned' && booking.status !== 'rejected' && (
                    <button onClick={() => handleCancel(booking._id)} className="btn-cancel">
                      Cancel
                    </button>
                  )}
                  {booking.paymentStatus === 'pending' && booking.status !== 'cancelled' && booking.status !== 'rejected' && (
                    <button onClick={() => handlePayment(booking._id)} className="btn-pay">
                      Pay Now
                    </button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default MyBookings;
