import React from 'react';
import pointelLogo from '../assets/pointel.png'; // Adjust path if needed

function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="w-full bg-slate-900 text-slate-400 py-4 px-6 border-t border-slate-800 mt-auto">
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-medium">
        
        {/* Left Side: Logo and Branding Label */}
        <div className="flex items-center space-x-3">
          <img 
            src={pointelLogo} 
            alt="Pointel" 
            className="h-5 w-auto object-contain brightness-0 invert opacity-70" 
          />
          <span className="text-slate-300 font-semibold tracking-wide">
            Employee Management System (EMS)
          </span>
        </div>

        {/* Right Side: Clean Copyright Statement */}
        <div className="tracking-tight text-center sm:text-right">
          &copy; {currentYear} Pointel Solutions. All rights reserved.
        </div>

      </div>
    </footer>
  );
}

export default Footer;