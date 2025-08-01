import React from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

const CandidateRiya = () => {
  return (
    <>
      <Navbar />
      <div className="pt-28 px-6 bg-gray-50 min-h-screen">
        <div className="max-w-3xl mx-auto bg-white p-8 rounded-xl shadow">
          <h2 className="text-3xl font-bold text-blue-600 mb-4">Riya Sharma</h2>
          <p className="mb-4"><strong>Resume Summary:</strong> Experienced software developer with 4+ years in backend technologies and system design.</p>
          <p className="mb-4"><strong>Experience Timeline:</strong> TCS (2020–2023), Infosys (2019–2020)</p>
          <p className="mb-4"><strong>Skills:</strong> Java, Spring Boot, MongoDB, System Design</p>
          <p className="mb-4"><strong>Personality:</strong> INFP (Thoughtful, Creative, Idealistic)</p>
          <p><strong>Projects:</strong> E-commerce backend system, Loan approval ML model</p>
        </div>
      </div>
      <Footer />
    </>
  );
};

export default CandidateRiya;
