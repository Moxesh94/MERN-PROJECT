import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import API from '../services/api';
import './CarDetails.css';

function CarDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [car, setCar] = useState(null);
  const [loading, setLoading] = useState(true);
  const user = JSON.parse(localStorage.getItem('user'));

  useEffect(() => {
    const fetchCar = async () => {
      try {
        const { data } = await API.get(`/cars/${id}`);
        setCar(data);
      } catch (err) {
        console.log('Error:', err);
      }
      setLoading(false);
    };
    fetchCar();
  }, [id]);

  if (loading) return <p style={{ textAlign: 'center', marginTop: '50px' }}>Loading...</p>;
  if (!car) return <p style={{ textAlign: 'center', marginTop: '50px' }}>Car not found</p>;

  return (
    <div className="car-details-container">
      <div className="car-details-card">
        <img src={car.image} alt={car.name} />
        <div className="car-details-info">
          <h1>{car.name}</h1>
          <p><strong>Brand:</strong> {car.brand}</p>
          <p><strong>Price:</strong> ${car.pricePerDay} per day</p>
          <p>
            <strong>Status: </strong>
            <span className={car.availability ? 'text-green' : 'text-red'}>
              {car.availability ? 'Available' : 'Not Available'}
            </span>
          </p>
          {user && user.role === 'customer' && car.availability && (
            <Link to={`/book/${car._id}`} className="book-btn">Book This Car</Link>
          )}
          {!user && (
            <p className="login-prompt">
              <Link to="/login">Login</Link> to book this car
            </p>
          )}
          <button onClick={() => navigate(-1)} className="back-btn">← Back</button>
        </div>
      </div>
    </div>
  );
}

export default CarDetails;
