import React, { useState, useEffect } from 'react';
import API from '../services/api';
import './ManageCars.css';

function ManageCars() {
  const [cars, setCars] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingCar, setEditingCar] = useState(null);
  const [formData, setFormData] = useState({
    name: '', brand: '', pricePerDay: '', image: ''
  });
  const user = JSON.parse(localStorage.getItem('user'));

  const fetchCars = async () => {
    try {
      const { data } = await API.get('/cars?limit=100');
      setCars(data.cars);
    } catch (err) {
      console.log('Error:', err);
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchCars();
  }, []);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingCar) {
        await API.put(`/cars/${editingCar._id}`, formData);
        alert('Car updated!');
      } else {
        await API.post('/cars', formData);
        alert('Car added!');
      }
      setShowForm(false);
      setEditingCar(null);
      setFormData({ name: '', brand: '', pricePerDay: '', image: '' });
      fetchCars();
    } catch (err) {
      alert(err.response?.data?.message || 'Operation failed');
    }
  };

  const handleEdit = (car) => {
    setEditingCar(car);
    setFormData({
      name: car.name,
      brand: car.brand,
      pricePerDay: car.pricePerDay,
      image: car.image
    });
    setShowForm(true);
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this car?')) {
      try {
        await API.delete(`/cars/${id}`);
        fetchCars();
      } catch (err) {
        alert('Delete failed');
      }
    }
  };

  const handleToggleAvailability = async (id) => {
    try {
      await API.put(`/cars/${id}/availability`);
      fetchCars();
    } catch (err) {
      alert('Failed to update availability');
    }
  };

  if (loading) return <p style={{ textAlign: 'center', marginTop: '50px' }}>Loading...</p>;

  return (
    <div className="manage-container">
      <h1>Manage Cars</h1>
      
      {user.role === 'admin' && (
        <button 
          className="btn-add" 
          onClick={() => { setShowForm(!showForm); setEditingCar(null); setFormData({ name: '', brand: '', pricePerDay: '', image: '' }); }}
        >
          {showForm ? 'Cancel' : '+ Add New Car'}
        </button>
      )}

      {showForm && user.role === 'admin' && (
        <form className="car-form" onSubmit={handleSubmit}>
          <h3>{editingCar ? 'Edit Car' : 'Add New Car'}</h3>
          <div className="form-row">
            <input name="name" placeholder="Car Name" value={formData.name} onChange={handleChange} required />
            <input name="brand" placeholder="Brand" value={formData.brand} onChange={handleChange} required />
          </div>
          <div className="form-row">
            <input name="pricePerDay" type="number" placeholder="Price Per Day" value={formData.pricePerDay} onChange={handleChange} required />
            <input name="image" placeholder="Image URL (optional)" value={formData.image} onChange={handleChange} />
          </div>
          <button type="submit" className="btn-save">
            {editingCar ? 'Update Car' : 'Add Car'}
          </button>
        </form>
      )}

      <table className="manage-table">
        <thead>
          <tr>
            <th>Name</th>
            <th>Brand</th>
            <th>Price/Day</th>
            <th>Available</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {cars.map((car) => (
            <tr key={car._id}>
              <td>{car.name}</td>
              <td>{car.brand}</td>
              <td>${car.pricePerDay}</td>
              <td>
                <span className={car.availability ? 'text-green' : 'text-red'}>
                  {car.availability ? 'Yes' : 'No'}
                </span>
              </td>
              <td>
                <button onClick={() => handleToggleAvailability(car._id)} className="btn-toggle">
                  Toggle
                </button>
                {user.role === 'admin' && (
                  <>
                    <button onClick={() => handleEdit(car)} className="btn-edit">Edit</button>
                    <button onClick={() => handleDelete(car._id)} className="btn-delete">Delete</button>
                  </>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default ManageCars;
