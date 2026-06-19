import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import pointelLogo from '../assets/pointel.png';
import Footer from '../pages/Footer';
function ChangePassword() {
  const [oldPassword, setOldPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();
  const username = localStorage.getItem('username') || '';
  const role = localStorage.getItem('role') || 'USER';

  // Live Rule Matching States
  const [rules, setRules] = useState({
    length: false,
    lowercase: false,
    uppercase: false,
    number: false,
    symbol: false,
    noColons: true
  });

  // Evaluate password strength in real-time as the user types
  useEffect(() => {
    setRules({
      length: newPassword.length >= 8 && newPassword.length <= 14,
      lowercase: /[a-z]/.test(newPassword),
      uppercase: /[A-Z]/.test(newPassword),
      number: /[0-9]/.test(newPassword),
      symbol: /[%~!@#\$\^*=\+?\[\]{}]/.test(newPassword),
      noColons: !newPassword.includes(':') && !newPassword.includes(';')
    });
  }, [newPassword]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    // Pre-submission UI validation checks
    if (!oldPassword || !newPassword || !confirmPassword) {
      setError('Please fill out all fields.');
      return;
    }

    if (newPassword !== confirmPassword) {
      setError('New password and confirmation password do not match.');
      return;
    }

    // Ensure all real-time validation criteria are met
    const allRulesPassed = Object.values(rules).every(rule => rule === true);
    if (!allRulesPassed) {
      setError('Please satisfy all password security requirements before saving.');
      return;
    }

    setLoading(true);
    try {
      // Direct connection to Page 4 API Endpoint
      await axios.post('http://localhost:8080/api/auth/change-password', 
        { oldPassword, newPassword, confirmPassword },
        { params: { username } }
      );

      setSuccess('Your new password has been securely saved and encrypted!');
      setTimeout(() => {
        // Automatically route back to their respective panel dashboard
        if (role === 'ADMIN') navigate('/admin');
        else navigate('/user');
      }, 2500);

    } catch (err) {
      if (err.response && err.response.data) {
        setError(err.response.data.message || 'Failed to update password.');
      } else {
        setError('Server network unreachable.');
      }
    } finally {
      setLoading(false);
    }
  };

  const handleCancel = () => {
    if (role === 'ADMIN') navigate('/admin');
    else navigate('/user');
  };

  // Rule rendering helper helper
  const renderRuleRow = (label, passed) => (
    <div className="flex items-center space-x-2 text-xs font-medium transition-colors">
      {passed ? (
        <span className="text-emerald-500 flex items-center bg-emerald-50 p-0.5 rounded-full">
          <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M5 13l4 4L19 7" /></svg>
        </span>
      ) : (
        <span className="text-red-400 flex items-center bg-red-100 p-0.5 rounded-full">
          <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M6 18L18 6M6 6l12 12" /></svg>
        </span>
      )}
      <span className={passed ? "text-emerald-700" : "text-red-500"}>{label}</span>
    </div>
  );
return (
    /* 1. Changed outer div to a vertical flex column layout */
    <div className="min-h-screen bg-slate-50 flex flex-col justify-between">
      
      {/* 2. Central layout wrapper to contain and center your card panel */}
      <div className="flex-grow flex items-center justify-center px-4 py-12">
        
        <div className="max-w-2xl w-full bg-white rounded-2xl shadow-xl border border-slate-200 overflow-hidden">
          
          {/* Top Header Panel Banner */}
          <div className="bg-gradient-to-r from-indigo-600 to-violet-600 px-8 py-6 text-white flex items-center justify-between gap-4">
            
            {/* Left Section: Logo & Text side-by-side */}
            <div className="flex items-center space-x-4">
              <img src={pointelLogo} alt="Pointel Logo" className="h-10 w-auto object-contain" />
              
              <div className="flex flex-col text-left">
                <h2 className="text-xl font-bold tracking-tight leading-tight">Security Credentials</h2>
                <p className="text-indigo-200 text-xs mt-0.5">
                  Change Password for <strong className="text-white">{username}</strong>
                </p>
              </div>
            </div>

            {/* Right Section: Subtle security lock icon */}
            <div className="text-indigo-200/50 hidden sm:block">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
              </svg>
            </div>

          </div>

          <div className="p-6 space-y-6">
            {/* Success Notification Status */}
            {success && (
              <div className="p-4 bg-emerald-50 border-l-4 border-emerald-500 rounded-r-xl text-emerald-800 font-medium text-sm">
                {success}
              </div>
            )}

            {/* Error Notification Status */}
            {error && (
              <div className="p-4 bg-rose-50 border-l-4 border-rose-500 rounded-r-xl text-rose-700 font-medium text-sm">
                {error}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Old Password Input - Fixed padding & placeholders */}
              <div>
                <label className="block text-xs font-bold uppercase text-slate-500 tracking-wider mb-2">Current Password</label>
                <input
                  type="password"
                  value={oldPassword}
                  onChange={(e) => setOldPassword(e.target.value)}
                  placeholder="Enter current password"
                  className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-slate-800 transition-all text-sm placeholder-slate-400"
                />
              </div>

              {/* New Password Input - Fixed padding & placeholders */}
              <div>
                <label className="block text-xs font-bold uppercase text-slate-500 tracking-wider mb-2">New Password</label>
                <input
                  type="password"
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-slate-800 transition-all text-sm placeholder-slate-400"
                />
              </div>

              {/* Live Policy Validation Card Container */}
              <div className="bg-slate-50 rounded-xl border border-slate-100 p-4 space-y-2">
                <span className="text-[10px] uppercase font-bold tracking-wider text-slate-400 block mb-1">Security Specifications</span>
                <div className="grid grid-cols-2 gap-2">
                  {renderRuleRow("8-14 Characters", rules.length)}
                  {renderRuleRow("Lowercase Letter", rules.lowercase)}
                  {renderRuleRow("Uppercase Letter", rules.uppercase)}
                  {renderRuleRow("Numerical Digit", rules.number)}
                  {renderRuleRow("Symbol (%~!@#$^*=+?[]{})", rules.symbol)}
                  {renderRuleRow("No Colons (: or ;)", rules.noColons)}
                </div>
              </div>

              {/* Confirm New Password Input - Fixed padding & placeholders */}
              <div>
                <label className="block text-xs font-bold uppercase text-slate-500 tracking-wider mb-2">Confirm New Password</label>
                <input
                  type="password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-slate-800 transition-all text-sm placeholder-slate-400"
                />
              </div>

              {/* Form Action Triggers */}
              <div className="flex justify-end space-x-2 pt-4 border-t border-slate-100">
                <button
                  type="button"
                  onClick={handleCancel}
                  className="px-4 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold text-xs rounded-xl transition-all"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={loading}
                  className="px-6 py-2.5 bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-700 hover:to-violet-700 text-white font-bold text-sm rounded-xl shadow-md transition-all disabled:opacity-50"
                >
                  {loading ? 'Processing Cryptography...' : 'Save Password'}
                </button>
              </div>
            </form>
          </div>

        </div>
      </div>

      {/* 3. Footer sits isolated and flush at the bottom baseline */}
      <Footer />
    </div>
  );
}

export default ChangePassword;