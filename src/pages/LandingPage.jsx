import React from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { Link } from 'react-router-dom';

const LandingPage = () => {
  return (
    <>
      <Navbar />
      <div className="min-h-screen bg-white text-gray-800 flex flex-col items-center justify-center pt-32 px-4 sm:px-6 lg:px-8">
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-blue-600 mb-4 text-center">
          TalentIQ
        </h1>
        <p className="text-base sm:text-lg md:text-xl text-gray-600 mb-4 text-center">
          Smarter, Faster, Fairer Hiring with AI.
        </p>

        <div className="mt-6 flex flex-col sm:flex-row gap-4">
          <Link to="/login" className="w-full sm:w-auto">
            <button className="w-full sm:w-auto bg-blue-600 hover:bg-blue-700 text-white font-semibold px-6 py-2 rounded-xl shadow transition duration-300 transform hover:scale-105">
              Login
            </button>
          </Link>
          <Link to="/login" className="w-full sm:w-auto">
            <button className="w-full sm:w-auto bg-gray-100 hover:bg-gray-200 text-gray-800 font-semibold px-6 py-2 rounded-xl border transition duration-300 transform hover:scale-105">
              Register
            </button>
          </Link>
        </div>

        <div className="mt-12 w-full max-w-5xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-xl sm:text-2xl font-bold text-center mb-6">Platform Features</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <FeatureCard
              title="Job Posting"
              description="Post detailed job openings with required skills and preferences."
            />
            <FeatureCard
              title="Resume Parsing"
              description="Upload resumes in bulk and extract candidate data using NLP."
            />
            <FeatureCard
              title="Candidate Matching"
              description="AI ranks best-fit candidates based on skills and personality."
            />
            <FeatureCard
              title="Personality Insights"
              description="Match candidates based on MBTI traits and culture fit."
            />
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
};

const FeatureCard = ({ title, description }) => (
  <div className="p-6 border border-gray-200 rounded-xl shadow-sm hover:shadow-md transition bg-white">
    <h3 className="text-lg sm:text-xl font-semibold text-blue-700 mb-2">{title}</h3>
    <p className="text-sm sm:text-base text-gray-600">{description}</p>
  </div>
);

export default LandingPage;
