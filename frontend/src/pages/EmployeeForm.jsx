import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import axios from 'axios';
import pointelLogo from '../assets/pointel.png';
import Footer from '../pages/Footer';

function EmployeeForm() {
  const location = useLocation();
  const navigate = useNavigate();

  // Determine if we are in 'ADD' or 'EDIT' mode based on router state flags
  const mode = location.state?.mode || 'ADD';
  const editingEmployee = location.state?.employee || null;
  const adminUsername = localStorage.getItem('username') || 'Admin';

  // Core Form Field Tracking States
  const [employeeId, setEmployeeId] = useState('');
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [designation, setDesignation] = useState('');
  const [email, setEmail] = useState('');
  const [contactNo, setContactNo] = useState('');
  
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  // If in EDIT mode, populate the input fields instantly on page render
  useEffect(() => {
    if (mode === 'EDIT' && editingEmployee) {
      setEmployeeId(editingEmployee.employeeId);
      setFirstName(editingEmployee.firstName);
      setLastName(editingEmployee.lastName);
      setDesignation(editingEmployee.designation);
      setEmail(editingEmployee.email);
      setContactNo(editingEmployee.contactno);
    }
  }, [mode, editingEmployee]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    // Basic structural frontend validation checks
    if (!employeeId || !firstName.trim() || !lastName.trim() || !designation.trim() || !email.trim() || !contactNo.trim()) {
      setError('All profile fields are required.');
      setLoading(false);
      return;
    }

    try {
      const payload = { employeeId, firstName, lastName, designation, email, contactNo };
      
      if (mode === 'ADD') {
        // Trigger Page 5 REST Request
        await axios.post('http://localhost:8080/api/employees', payload, {
          params: { adminUsername }
        });
      } else {
        // Trigger Page 6 REST Request
        await axios.put('http://localhost:8080/api/employees', payload, {
          params: { adminUsername }
        });
      }

      // Smooth UX: Direct the admin back to dashboard with updated records
      navigate('/admin');
    } catch (err) {
      if (err.response && err.response.data) {
        setError(err.response.data.message || 'An error occurred while saving.');
      } else {
        setError('Server is unreachable. Please verify database connectivity states.');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
  /* 1. Changed outer div layout to a vertical flex column */
  <div className="min-h-screen bg-slate-50 flex flex-col justify-between">
    
    {/* 2. Added this clean, central wrapper area to contain and center your card */}
    <div className="flex-grow flex items-center justify-center p-6">
      
      <div className="max-w-2xl w-full bg-white rounded-2xl shadow-xl border border-slate-200 overflow-hidden transition-all duration-300">
        
        {/* Form Title Banner */}
        <div className="bg-gradient-to-r from-indigo-600 to-violet-600 px-8 py-6 text-white flex justify-between items-center">
          <img 
            src={pointelLogo} 
            alt="Pointel Logo" 
            className="h-13 w-auto object-contain bg-white/10 p-1.5 rounded-xl backdrop-blur-sm" 
          />
          <div>
            <h2 className="text-2xl font-bold tracking-tight">
              {mode === 'ADD' ? 'Add New Employee Profile' : 'Update Employee Details'}
            </h2>
            <p className="text-indigo-100 text-xs mt-1">
              {mode === 'ADD' ? 'Create a brand new secure personnel record' : `Modifying profile rows for Record ID: ${employeeId}`}
            </p>
          </div>
          <button 
            onClick={() => navigate('/admin')}
            className="bg-white/10 hover:bg-white/20 px-3 py-1.5 rounded-lg text-xs font-bold transition-all"
          >
            Back to Grid
          </button>
        </div>

        {/* Dynamic Warning Alert */}
        {error && (
          <div className="mx-8 mt-6 p-4 bg-rose-50 border-l-4 border-rose-500 rounded-r-xl text-rose-700 font-medium text-sm">
            {error}
          </div>
        )}

        {/* Core Input Grid Layout */}
        <form onSubmit={handleSubmit} className="p-8 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            
            {/* Employee ID input field */}
            <div>
              <label className="block text-xs font-bold uppercase text-slate-500 tracking-wider mb-2">Employee ID</label>
              <input
                type="number"
                value={employeeId}
                onChange={(e) => setEmployeeId(e.target.value)}
                disabled={mode === 'EDIT'} 
                placeholder="Ex: 2026101"
                className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all text-sm placeholder-slate-400"
              />
            </div>

            {/* Designation Selection Box */}
            <div>
              <label className="block text-xs font-bold uppercase text-slate-500 tracking-wider mb-2">Designation</label>
              <input
                type="text"
                value={designation}
                onChange={(e) => setDesignation(e.target.value)}
                placeholder="Ex: Software Engineer"
                className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all text-sm placeholder-slate-400"
              />
            </div>

            {/* First Name */}
            <div>
              <label className="block text-xs font-bold uppercase text-slate-500 tracking-wider mb-2">First Name</label>
              <input
                type="text"
                value={firstName}
                onChange={(e) => setFirstName(e.target.value)}
                placeholder="Enter first name"
                className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all text-sm placeholder-slate-400"
              />
            </div>

            {/* Last Name */}
            <div>
              <label className="block text-xs font-bold uppercase text-slate-500 tracking-wider mb-2">Last Name</label>
              <input
                type="text"
                value={lastName}
                onChange={(e) => setLastName(e.target.value)}
                placeholder="Enter last name"
                className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all text-sm placeholder-slate-400"
              />
            </div>

            {/* Email Address Input */}
            <div className="md:col-span-2">
              <label className="block text-xs font-bold uppercase text-slate-500 tracking-wider mb-2">Email Address</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="username@company.com"
                className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all text-sm placeholder-slate-400"
              />
            </div>

            {/* Contact Number */}
            <div className="md:col-span-2">
              <label className="block text-xs font-bold uppercase text-slate-500 tracking-wider mb-2">Contact Number</label>
              <input
                type="text"
                value={contactNo}
                onChange={(e) => setContactNo(e.target.value)}
                placeholder="Enter contact number"
                className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all text-sm placeholder-slate-400"
              />
            </div>
          </div>

          {/* Action Trigger Buttons */}
          <div className="flex justify-end space-x-3 pt-4 border-t border-slate-100">
            <button
              type="button"
              onClick={() => navigate('/admin')}
              className="px-5 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold text-sm rounded-xl transition-all"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={loading}
              className="px-6 py-2.5 bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-700 hover:to-violet-700 text-white font-bold text-sm rounded-xl shadow-md transition-all disabled:opacity-50"
            >
              {loading ? 'Saving to Database...' : mode === 'ADD' ? 'Save Employee' : 'Apply Updates'}
            </button>
          </div>
        </form>

      </div>
      
    </div>

    {/* 3. Footer is cleanly isolated here right at the bottom base line */}
    <Footer /> 
  </div>
);
}

export default EmployeeForm;