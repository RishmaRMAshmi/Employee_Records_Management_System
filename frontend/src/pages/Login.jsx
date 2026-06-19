import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import pointelLogo from '../assets/pointel.png';
import loginBg from '../assets/bg.avif'; // 👈 Step 1: Imported your light AVIF image
import Footer from '../pages/Footer';

function Login() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    if (!username.trim() || !password.trim()) {
      setError('Please fill out all fields.');
      setLoading(false);
      return;
    }

    try {
      const response = await axios.post('http://localhost:8080/api/auth/login', {
        username: username,
        password: password
      });

      const { success, role } = response.data;

      if (success) {
        localStorage.setItem('username', username);
        localStorage.setItem('role', role);

        if (role === 'ADMIN') {
          navigate('/admin');
        } else {
          navigate('/user');
        }
      }
    } catch (err) {
      if (err.response && err.response.data) {
        setError(err.response.data.message || 'Invalid username or password.');
      } else {
        setError('Unable to connect to the backend server. Please check your connection.');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div 
      className="h-screen flex flex-col justify-between bg-cover bg-center bg-no-repeat overflow-hidden"
      style={{ backgroundImage: `url(${loginBg})` }}
    >
      
      <div className="flex-grow flex items-center justify-center px-4 py-4">
        
        <div className="max-w-md w-full bg-white/90 backdrop-blur-md rounded-2xl shadow-2xl border border-white/20 overflow-hidden p-6 transition-all duration-300">
          
          {/* Header Section */}
          <div className="text-center mb-5">
            <div className="flex flex-col items-center justify-center w-full">
              <img 
                src={pointelLogo} 
                alt="Pointel Logo" 
                className="h-12 w-auto object-contain mb-2" 
              />
            </div>
            <h2 className="text-2xl font-extrabold text-slate-900 tracking-tight">Welcome Back</h2>
            <p className="text-xs text-slate-500 mt-1">SIGN IN</p>
          </div>

          {/* Dynamic Error Banner */}
          {error && (
            <div className="mb-4 p-3 bg-rose-50 border-l-4 border-rose-500 rounded-r-xl animate-fade-in">
              <div className="flex items-start">
                <p className="text-sm text-rose-700 font-medium">{error}</p>
              </div>
            </div>
          )}

          {/* Form Container */}
          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-1">Username</label>
              <div className="relative">
                <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-slate-400">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" /></svg>
                </span>
                <input
                  type="text"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  placeholder="Enter your username"
                  className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all text-slate-800 placeholder-slate-400"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-1">Password</label>
              <div className="relative">
                <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-slate-400">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" /></svg>
                </span>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all text-slate-800 placeholder-slate-400"
                />
              </div>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={loading}
              className="w-full py-2.5 px-4 bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-700 hover:to-violet-700 text-white font-bold rounded-xl shadow-lg shadow-indigo-100 transition-all"
            >
              {loading ? 'Processing...' : 'Sign In'}
            </button>
          </form>
        </div>

      </div>

      <Footer />
    </div>
  );
}

export default Login;