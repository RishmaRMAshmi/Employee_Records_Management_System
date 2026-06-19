import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';

// Import our custom handcrafted pages
import Login from './pages/Login';
import AdminDashboard from './pages/AdminDashboard';
import UserDashboard from './pages/UserDashboard';
import EmployeeForm from './pages/EmployeeForm';
import ChangePassword from './pages/ChangePassword';

function App() {
  return (
    <Router>
      <Routes>
        {/* Route 1: Default Landing goes straight to the Login Screen */}
        <Route path="/" element={<Login />} />

        {/* Route 2: Admin Dashboard Grid View */}
        <Route path="/admin" element={<AdminDashboard />} />

        {/* Route 3: Standard Read-Only User Directory View */}
        <Route path="/user" element={<UserDashboard />} />

        {/* Route 4 & 5: Unified Form (Handles both Add & Edit modes dynamically) */}
        <Route path="/employee-form" element={<EmployeeForm />} />

        {/* Route 6: Security Credentials Form */}
        <Route path="/change-password" element={<ChangePassword />} />

        {/* Fallback Catch-all: Send any broken link inputs back to Login */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Router>
  );
}

export default App;