import React from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { Link } from 'react-router-dom';

const LoginPage = () => {
  return (
    <>
      <Navbar />
      <div className="min-h-screen bg-gray-50 flex items-center justify-center pt-32 px-4 sm:px-6 lg:px-8">
        <div className="w-full max-w-md bg-white p-8 rounded-xl shadow-md">
          <h2 className="text-2xl sm:text-3xl font-bold mb-6 text-center text-blue-600">
            Login to TalentIQ
          </h2>
          <form className="space-y-4">
            <div>
              <label className="block mb-1 font-medium text-gray-700">Email</label>
              <input
                type="email"
                className="w-full border rounded-md px-3 py-2 outline-none focus:ring-2 focus:ring-blue-500 transition"
                placeholder="you@example.com"
              />
            </div>
            <div>
              <label className="block mb-1 font-medium text-gray-700">Password</label>
              <input
                type="password"
                className="w-full border rounded-md px-3 py-2 outline-none focus:ring-2 focus:ring-blue-500 transition"
                placeholder="••••••••"
              />
            </div>
            <div className="flex justify-between items-center text-sm">
              <label className="flex items-center space-x-2">
                <input type="checkbox" />
                <span>Remember me</span>
              </label>
              <button
                type="button"
                className="text-blue-500 hover:underline focus:outline-none"
              >
                Forgot password?
              </button>
            </div>
            <button
              type="submit"
              className="w-full bg-blue-600 text-white py-2 rounded-md hover:bg-blue-700 transition transform hover:scale-105 duration-300"
            >
              Login
            </button>

            {/* Sign Up Button */}
            <Link to="/signup">
              <button
                type="button"
                className="w-full mt-3 bg-gray-100 text-gray-800 py-2 rounded-md hover:bg-gray-200 border transition transform hover:scale-105 duration-300"
              >
                Sign Up
              </button>
            </Link>
          </form>
        </div>
      </div>
      <Footer />
    </>
  );
};

export default LoginPage;
