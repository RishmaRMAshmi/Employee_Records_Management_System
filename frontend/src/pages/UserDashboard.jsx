import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import axios from 'axios';
import pointelLogo from '../assets/pointel.png';
import Footer from '../pages/Footer';

function UserDashboard() {
  const [employees, setEmployees] = useState([]);
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(0);
  const [totalPages, setTotalPages] = useState(0);
  const [totalElements, setTotalElements] = useState(0);
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();
  const username = localStorage.getItem('username') || 'User';

  // Fetch paginated employee records from the manual JDBC backend
  const fetchEmployees = async () => {
    setLoading(true);
    try {
      const response = await axios.get('http://localhost:8080/api/employees', {
        params: {
          search: search,
          page: page,
          size: 5 // Default row view restriction
        }
      });
      setEmployees(response.data.employees);
      setTotalPages(response.data.totalPages);
      setTotalElements(response.data.totalElements);
    } catch (err) {
      console.error("Error retrieving row cells from server", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const token = localStorage.getItem('username'); // or token depending on your auth setup
  
  if (!token) {
    navigate('/'); 
    return;
  }
    fetchEmployees();
  }, [page, search]);

  const handleLogout = () => {
    localStorage.clear();
    sessionStorage.clear();
    navigate('/');
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      {/* Top Navigation Bar */}
      <nav className="bg-white border-b border-slate-200 px-6 py-4 flex justify-between items-center shadow-sm">
        <div className="flex items-center space-x-3">
          <img src={pointelLogo} alt="Pointel Logo" className="h-11 w-auto object-contain" />
          
          <span className="text-xl font-bold text-slate-800 tracking-tight">EMS Pro <span className="text-xs text-violet-600 bg-violet-50 px-2 py-0.5 rounded-full font-semibold">User Directory</span></span>
        </div>
        
        <div className="flex items-center space-x-4">
          <span className="text-sm font-medium text-slate-600">Welcome, <strong className="text-slate-900">{username}</strong></span>
          <Link to="/change-password" className="text-sm font-semibold text-violet-600 hover:text-violet-700 bg-violet-50 px-3 py-2 rounded-xl transition-all">Change Password</Link>
          <button onClick={handleLogout} className="text-sm font-semibold text-rose-600 hover:text-rose-700 bg-rose-50 px-3 py-2 rounded-xl transition-all">Logout</button>
        </div>
      </nav>

      {/* Main Container Content */}
      <div className="max-w-7xl w-full mx-auto p-6 flex-1">
        
        {/* Metric Directory Banner */}
        <div className="mb-8 bg-gradient-to-r from-violet-600 to-purple-600 rounded-2xl p-6 text-white shadow-xl shadow-purple-100 flex justify-between items-center">
          <div>
            <h1 className="text-2xl font-bold">Team Directory</h1>
            <p className="text-purple-100 text-sm mt-1">Browse personnel designations and contact channels across active operating teams.</p>
          </div>
          <div className="bg-white/10 backdrop-blur-md px-6 py-3 rounded-xl border border-white/10 text-center">
            <span className="text-xs uppercase font-bold tracking-wider text-purple-200">Active Employees</span>
            <div className="text-3xl font-black">{totalElements}</div>
          </div>
        </div>

        {/* Live Filter Bar */}
        <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-4 mb-6">
          <div className="relative flex-1 max-w-md">
            <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-slate-400">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
            </span>
            <input
              type="text"
              placeholder="Filter by name, designation, index keys..."
              value={search}
              onChange={(e) => { setSearch(e.target.value); setPage(0); }}
              className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-violet-500 focus:border-violet-500 transition-all text-sm text-slate-800"
            />
          </div>
        </div>

        {/* Clean, Read-Only Data Table Container */}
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
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-sm text-slate-700">
                {loading ? (
                  <tr>
                    <td colSpan="5" className="py-12 text-center text-slate-400 font-medium">Loading network grid elements securely...</td>
                  </tr>
                ) : employees.length === 0 ? (
                  <tr>
                    <td colSpan="5" className="py-12 text-center text-slate-400 font-medium">No matching directory rows located.</td>
                  </tr>
                ) : (
                  employees.map((emp) => (
                    <tr key={emp.employeeId} className="hover:bg-slate-50/50 transition-colors">
                      <td className="py-4 px-6 font-mono text-xs text-slate-400 font-bold">{emp.employeeId}</td>
                      <td className="py-4 px-6 font-semibold text-slate-900">{emp.firstName} {emp.lastName}</td>
                      <td className="py-4 px-6">
                        <span className="px-2.5 py-1 text-xs font-semibold bg-violet-50 text-violet-700 rounded-md">{emp.designation}</span>
                      </td>
                      <td className="py-4 px-6 text-slate-600 font-medium">{emp.email}</td>
                      <td className="py-4 px-6 font-mono text-slate-600">{emp.contactno}</td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>

          {/* Pagination Controls */}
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

export default UserDashboard;