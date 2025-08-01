import React from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { Link } from 'react-router-dom';

const DashboardPage = () => {
  return (
    <>
      <Navbar />
      <div className="min-h-screen bg-gray-50 pt-28 px-4 sm:px-6 lg:px-8">
        <h1 className="text-2xl sm:text-3xl font-bold text-blue-700 text-center mb-8">
          Welcome to Your Dashboard
        </h1>

        {/* Stats Section */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-10">
          <StatCard title="Jobs Posted" value="12" />
          <StatCard title="Resumes Uploaded" value="78" />
          <StatCard title="Shortlisted Candidates" value="23" />
        </div>

        {/* Quick Actions */}
        <div className="text-center mb-12">
          <h2 className="text-xl font-semibold mb-4">Quick Actions</h2>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Link to="/job-posting">
              <button className="bg-blue-600 hover:bg-blue-700 text-white font-semibold px-6 py-2 rounded-xl shadow transition duration-300 transform hover:scale-105 w-full sm:w-auto">
                Post Job
              </button>
            </Link>
            <Link to="/resume-upload">
              <button className="bg-green-600 hover:bg-green-700 text-white font-semibold px-6 py-2 rounded-xl shadow transition duration-300 transform hover:scale-105 w-full sm:w-auto">
                Upload Resumes
              </button>
            </Link>
          </div>
        </div>

        {/* Recent Activity */}
        <div className="max-w-4xl mx-auto bg-white p-6 rounded-xl shadow">
          <h3 className="text-lg font-semibold mb-4 text-gray-800">Recent Activity</h3>
          <ul className="text-sm text-gray-600 space-y-2">
            <li>✅ You posted a job for “Frontend Developer”</li>
            <li>📥 10 new resumes uploaded</li>
            <li>🌟 3 candidates shortlisted</li>
          </ul>
        </div>
      </div>
      <Footer />
    </>
  );
};

const StatCard = ({ title, value }) => (
  <div className="bg-white p-6 rounded-xl shadow text-center">
    <h4 className="text-md font-medium text-gray-600 mb-2">{title}</h4>
    <p className="text-2xl font-bold text-blue-600">{value}</p>
  </div>
);

export default DashboardPage;
