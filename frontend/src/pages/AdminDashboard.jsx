import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import axios from 'axios';
import pointelLogo from '../assets/pointel.png';
import Footer from '../pages/Footer';

function AdminDashboard() {

  //declaration of variables that are used
  const [employees, setEmployees] = useState([]);
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(0);
  const [totalPages, setTotalPages] = useState(0);
  const [totalElements, setTotalElements] = useState(0);
  const [loading, setLoading] = useState(false);
  const [successMessage, setSuccessMessage] = useState('');

  const navigate = useNavigate();
  const adminUsername = localStorage.getItem('username') || 'Admin';

  // Fetch paginated employees from our manual JDBC backend
  const fetchEmployees = async () => {
    setLoading(true);
    try {
      const response = await axios.get('http://localhost:8080/api/employees', {
        params: {
          search: search,
          page: page,
          size: 5 // 5 records per page configuration
        }
      });
      setEmployees(response.data.employees);
      setTotalPages(response.data.totalPages);
      setTotalElements(response.data.totalElements);
    } catch (err) {
      console.error("Error fetching data from server", err);
    } finally {
      setLoading(false);
    }
  };

  // Run the fetch operation whenever page modifications or searches fire
  useEffect(() => {
    const token = localStorage.getItem('username'); // or token depending on your auth setup
  
    if (!token) {
    // If no credentials exist, instantly boot them back to the login page
      navigate('/'); 
      return;
  }
    fetchEmployees();
  }, [page, search]);

  // Handle manual database record deletion
  const handleDelete = async (employeeId) => {
    if (window.confirm(`Are you sure you want to delete Employee ID: ${employeeId}?`)) {
      try {
        await axios.delete(`http://localhost:8080/api/employees/${employeeId}`, {
          params: { adminUsername: adminUsername }
        });
        setSuccessMessage('Employee record successfully deleted.');
        setTimeout(() => setSuccessMessage(''), 4000);
        // Refresh structural rows mapping
        fetchEmployees();
      } catch (err) {
        alert("Failed to delete the record.");
      }
    }
  };

  const handleLogout = () => {
    localStorage.clear();
    sessionStorage.clear();
    navigate('/');
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      {/* Premium Top Navigation Bar */}
      <nav className="bg-white border-b border-slate-200 px-6 py-4 flex justify-between items-center shadow-sm">
        <div className="flex items-center space-x-3">
          <img 
          src={pointelLogo} 
          alt="Pointel Logo" 
          className="h-10 w-auto object-contain" 
          />
          <span className="text-xl font-bold text-slate-800 tracking-tight">EMS Pro <span className="text-xs text-indigo-600 bg-indigo-50 px-2 py-0.5 rounded-full font-semibold">Admin Panel</span></span>
        </div>
        
        <div className="flex items-center space-x-4">
          <span className="text-sm font-medium text-slate-600">Logged in as: <strong className="text-slate-900">{adminUsername}</strong></span>
          <Link to="/change-password" class="text-sm font-semibold text-indigo-600 hover:text-indigo-700 bg-indigo-50 px-3 py-2 rounded-xl transition-all">Change Password</Link>
          <button onClick={handleLogout} className="text-sm font-semibold text-rose-600 hover:text-rose-700 bg-rose-50 px-3 py-2 rounded-xl transition-all">Logout</button>
        </div>
      </nav>

      {/* Main Container Content */}
      <div className="max-w-7xl w-full mx-auto p-6 flex-1">
        
        {/* Metric Summary Banner */}
        <div className="mb-8 bg-gradient-to-r from-indigo-600 to-violet-600 rounded-2xl p-6 text-white shadow-xl shadow-indigo-100 flex justify-between items-center">
          <div>
            <h1 className="text-2xl font-bold">Manage Employee Workspace</h1>
            <p className="text-indigo-100 text-sm mt-1">Review operational profiles, append entries, or delete system permissions safely.</p>
          </div>
          <div className="bg-white/10 backdrop-blur-md px-6 py-3 rounded-xl border border-white/10 text-center">
            <span className="text-xs uppercase font-bold tracking-wider text-indigo-200">Active Employees</span>
            <div className="text-3xl font-black">{totalElements}</div>
          </div>
        </div>

        {/* Dynamic Alert Feedback banner */}
        {successMessage && (
          <div className="mb-6 p-4 bg-emerald-50 border-l-4 border-emerald-500 text-emerald-800 font-medium rounded-r-xl shadow-sm">
            {successMessage}
          </div>
        )}

        {/* Controller Bar: Search + Separate Add Button */}
        <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-4 mb-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="relative flex-1 max-w-md">
            <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-slate-400">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
            </span>
            <input
              type="text"
              placeholder="Search records dynamically by name or role..."
              value={search}
              onChange={(e) => { setSearch(e.target.value); setPage(0); }}
              className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all text-sm text-slate-800"
            />
          </div>

          {/* Navigation Button explicitly redirecting to a SEPARATE PAGE for Adding */}
          <button
            onClick={() => navigate('/employee-form', { state: { mode: 'ADD' } })}
            className="inline-flex items-center justify-center space-x-2 py-2.5 px-5 bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-sm rounded-xl transition-all shadow-md active:scale-[0.98]"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4" /></svg>
            <span>Add New Employee</span>
          </button>
        </div>

        {/* High Quality Data Grid Table */}
        <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-200 text-xs font-bold uppercase tracking-wider text-slate-500">
                  <th className="py-4 px-6">ID</th>
                  <th className="py-4 px-6">Full Name</th>
                  <th className="py-4 px-6">Designation</th>
                  <th className="py-4 px-6">Email Address</th>
                  <th className="py-4 px-6">Contact Number</th>
                  <th className="py-4 px-6 text-center">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-sm text-slate-700">
                {loading ? (
                  <tr>
                    <td colSpan="6" className="py-12 text-center text-slate-400 font-medium">Loading rows securely...</td>
                  </tr>
                ) : employees.length === 0 ? (
                  <tr>
                    <td colSpan="6" className="py-12 text-center text-slate-400 font-medium">No matching employee records found.</td>
                  </tr>
                ) : (
                  employees.map((emp) => (
                    <tr key={emp.employeeId} className="hover:bg-slate-50/80 transition-colors">
                      <td className="py-4 px-6 font-mono text-xs text-slate-500 font-bold">{emp.employeeId}</td>
                      <td className="py-4 px-6 font-semibold text-slate-900">{emp.firstName} {emp.lastName}</td>
                      <td className="py-4 px-6">
                        <span className="px-2.5 py-1 text-xs font-semibold bg-slate-100 text-slate-800 rounded-md">{emp.designation}</span>
                      </td>
                      <td className="py-4 px-6 text-slate-600 font-medium">{emp.email}</td>
                      <td className="py-4 px-6 font-mono text-slate-600">{emp.contactno}</td>
                      <td className="py-4 px-6 text-center">
                        <div className="flex justify-center space-x-2">
                          {/* Navigation Button explicitly redirecting to a SEPARATE PAGE for Updating */}
                          <button
                            onClick={() => navigate('/employee-form', { state: { mode: 'EDIT', employee: emp } })}
                            className="p-1.5 bg-amber-50 text-amber-700 hover:bg-amber-100 rounded-lg transition-all"
                            title="Edit Record"
                          >
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" /></svg>
                          </button>
                          <button
                            onClick={() => handleDelete(emp.employeeId)}
                            className="p-1.5 bg-rose-50 text-rose-700 hover:bg-rose-100 rounded-lg transition-all"
                            title="Delete Record"
                          >
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-16v4M4 7h16" /></svg>
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>

          {/* Pagination Context UX Controls */}
          <div className="bg-slate-50 border-t border-slate-200 px-6 py-4 flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-500">
              Showing page <strong className="text-slate-800">{page + 1}</strong> of <strong className="text-slate-800">{totalPages || 1}</strong>
            </span>
            <div className="inline-flex space-x-1">
              <button
                onClick={() => setPage(p => Math.max(0, p - 1))}
                disabled={page === 0}
                className="py-1.5 px-3 bg-white border border-slate-200 text-slate-700 font-bold text-xs rounded-lg shadow-sm hover:bg-slate-50 transition-all disabled:opacity-40 disabled:pointer-events-none"
              >
                Previous
              </button>
              <button
                onClick={() => setPage(p => Math.min(totalPages - 1, p + 1))}
                disabled={page >= totalPages - 1}
                className="py-1.5 px-3 bg-white border border-slate-200 text-slate-700 font-bold text-xs rounded-lg shadow-sm hover:bg-slate-50 transition-all disabled:opacity-40 disabled:pointer-events-none"
              >
                Next
              </button>
            </div>
          </div>
        </div>

      </div>
      <Footer />
    </div>
  );
}

export default AdminDashboard;