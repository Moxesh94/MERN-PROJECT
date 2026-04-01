import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import ProtectedRoute from './components/ProtectedRoute';
import Login from './pages/Login';
import Register from './pages/Register';
import ForgotPassword from './pages/ForgotPassword';
import ResetPassword from './pages/ResetPassword';
import ChangePassword from './pages/ChangePassword';
import Home from './pages/Home';
import CarDetails from './pages/CarDetails';
import BookCar from './pages/BookCar';
import MyBookings from './pages/MyBookings';
import Dashboard from './pages/Dashboard';
import ManageCars from './pages/ManageCars';
import ManageBookings from './pages/ManageBookings';
import ManageUsers from './pages/ManageUsers';
import Reports from './pages/Reports';
import './App.css';

function App() {
  return (
    <Router>
      <div className="App">
        <Navbar />
        <Routes>
          {/* public routes */}
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/forgot-password" element={<ForgotPassword />} />
          <Route path="/reset-password/:token" element={<ResetPassword />} />
          <Route path="/car/:id" element={<CarDetails />} />

          {/* protected routes - any logged in user */}
          <Route path="/change-password" element={
            <ProtectedRoute>
              <ChangePassword />
            </ProtectedRoute>
          } />

          {/* customer routes */}
          <Route path="/book/:id" element={
            <ProtectedRoute roles={['customer']}>
              <BookCar />
            </ProtectedRoute>
          } />
          <Route path="/my-bookings" element={
            <ProtectedRoute roles={['customer']}>
              <MyBookings />
            </ProtectedRoute>
          } />

          {/* staff and admin routes */}
          <Route path="/dashboard" element={
            <ProtectedRoute roles={['admin', 'staff']}>
              <Dashboard />
            </ProtectedRoute>
          } />
          <Route path="/manage-bookings" element={
            <ProtectedRoute roles={['admin', 'staff']}>
              <ManageBookings />
            </ProtectedRoute>
          } />
          <Route path="/manage-cars" element={
            <ProtectedRoute roles={['admin', 'staff']}>
              <ManageCars />
            </ProtectedRoute>
          } />
          <Route path="/reports" element={
            <ProtectedRoute roles={['admin', 'staff']}>
              <Reports />
            </ProtectedRoute>
          } />

          {/* admin only */}
          <Route path="/manage-users" element={
            <ProtectedRoute roles={['admin']}>
              <ManageUsers />
            </ProtectedRoute>
          } />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
