import React, { useState, useEffect } from 'react';
import API from '../services/api';
import './MyBookings.css';

function ManageBookings() {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchBookings = async () => {
    try {
      const { data } = await API.get('/bookings');
      setBookings(data);
    } catch (err) {
      console.log('Error:', err);
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchBookings();
  }, []);

  const handleStatusChange = async (id, status) => {
    try {
      await API.put(`/bookings/${id}/status`, { status });
      fetchBookings(); // refresh the list
    } catch (err) {
      alert(err.response?.data?.message || 'Update failed');
    }
  };

  const formatDate = (date) => {
    return new Date(date).toLocaleDateString();
  };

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
      <h1>Manage Bookings</h1>
      {bookings.length === 0 ? (
        <p className="no-bookings">No bookings found.</p>
      ) : (
        <table className="bookings-table">
          <thead>
            <tr>
              <th>Customer</th>
              <th>Car</th>
              <th>Start Date</th>
              <th>End Date</th>
              <th>Total</th>
              <th>Status</th>
              <th>Payment</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {bookings.map((booking) => (
              <tr key={booking._id}>
                <td>{booking.userId ? booking.userId.name : 'N/A'}</td>
                <td>{booking.carId ? `${booking.carId.name}` : 'N/A'}</td>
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
                  {booking.status === 'pending' && (
                    <>
                      <button onClick={() => handleStatusChange(booking._id, 'approved')} className="btn-pay" style={{ marginRight: '5px' }}>
                        Approve
                      </button>
                      <button onClick={() => handleStatusChange(booking._id, 'rejected')} className="btn-cancel">
                        Reject
                      </button>
                    </>
                  )}
                  {booking.status === 'approved' && (
                    <button onClick={() => handleStatusChange(booking._id, 'picked')} className="btn-pay">
                      Mark Picked
                    </button>
                  )}
                  {booking.status === 'picked' && (
                    <button onClick={() => handleStatusChange(booking._id, 'returned')} className="btn-pay">
                      Mark Returned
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

export default ManageBookings;
