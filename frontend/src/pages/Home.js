import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import API from '../services/api';
import Pagination from '../components/Pagination';
import './Home.css';

function Home() {
  const [cars, setCars] = useState([]);
  const [search, setSearch] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(true);

  const fetchCars = async (page = 1, searchTerm = '') => {
    setLoading(true);
    try {
      const { data } = await API.get(`/cars?page=${page}&limit=6&search=${searchTerm}`);
      setCars(data.cars);
      setCurrentPage(data.currentPage);
      setTotalPages(data.totalPages);
    } catch (err) {
      console.log('Error fetching cars:', err);
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchCars();
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    setCurrentPage(1);
    fetchCars(1, search);
  };

  const handlePageChange = (page) => {
    fetchCars(page, search);
  };

  return (
    <div className="home-container">
      <h1>Available Cars</h1>
      
      {/* search bar */}
      <form className="search-bar" onSubmit={handleSearch}>
        <input
          type="text"
          placeholder="Search by car name or brand..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <button type="submit">Search</button>
      </form>

      {loading ? (
        <p className="loading-text">Loading cars...</p>
      ) : cars.length === 0 ? (
        <p className="no-cars">No cars found.</p>
      ) : (
        <>
          <div className="car-grid">
            {cars.map((car) => (
              <div key={car._id} className="car-card">
                <img src={car.image} alt={car.name} />
                <div className="car-info">
                  <h3>{car.name}</h3>
                  <p className="car-brand">{car.brand}</p>
                  <p className="car-price">${car.pricePerDay}/day</p>
                  <span className={`availability ${car.availability ? 'available' : 'unavailable'}`}>
                    {car.availability ? 'Available' : 'Not Available'}
                  </span>
                  <Link to={`/car/${car._id}`} className="view-btn">View Details</Link>
                </div>
              </div>
            ))}
          </div>
          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={handlePageChange}
          />
        </>
      )}
    </div>
  );
}

export default Home;
