import React from 'react';
import { Link } from 'react-router-dom';

const Navbar = () => {
  return (
    <nav className="bg-white fixed top-0 left-0 w-full shadow-sm z-50">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
        <h1 className="text-xl font-bold text-primary">TalentIQ</h1>
        <div className="space-x-6 text-gray-700 font-medium">
          <Link to="/" className="hover:text-primary">Home</Link>
          <Link to="/login" className="hover:text-primary">Login</Link>
          <Link to="/dashboard" className="hover:text-primary">Dashboard</Link>
          <Link to="/matching" className="hover:text-blue-600">Matching</Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
