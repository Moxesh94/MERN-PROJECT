import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import './Navbar.css';

function Navbar() {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem('user'));

  const handleLogout = () => {
    localStorage.removeItem('user');
    navigate('/login');
  };

  return (
    <nav className="navbar">
      <div className="navbar-brand">
        <Link to="/">🚗 Car Rental</Link>
      </div>
      <div className="navbar-links">
        {!user ? (
          <>
            <Link to="/login">Login</Link>
            <Link to="/register">Register</Link>
          </>
        ) : (
          <>
            {user.role === 'customer' && (
              <>
                <Link to="/">Cars</Link>
                <Link to="/my-bookings">My Bookings</Link>
              </>
            )}
            {user.role === 'staff' && (
              <>
                <Link to="/dashboard">Dashboard</Link>
                <Link to="/manage-bookings">Bookings</Link>
                <Link to="/manage-cars">Cars</Link>
              </>
            )}
            {user.role === 'admin' && (
              <>
                <Link to="/dashboard">Dashboard</Link>
                <Link to="/manage-cars">Cars</Link>
                <Link to="/manage-bookings">Bookings</Link>
                <Link to="/manage-users">Users</Link>
              </>
            )}
            <Link to="/change-password">Change Password</Link>
            <span className="navbar-user">Hi, {user.name}</span>
            <button onClick={handleLogout} className="logout-btn">Logout</button>
          </>
        )}
      </div>
    </nav>
  );
}

export default Navbar;
