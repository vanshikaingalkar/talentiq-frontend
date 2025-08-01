import React from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

const CandidateAman = () => {
  return (
    <>
      <Navbar />
      <div className="pt-28 px-6 bg-gray-50 min-h-screen">
        <div className="max-w-3xl mx-auto bg-white p-8 rounded-xl shadow">
          <h2 className="text-3xl font-bold text-blue-600 mb-4">Aman Verma</h2>
          <p className="mb-4"><strong>Resume Summary:</strong> Full Stack Developer with hands-on experience in MERN stack and cloud deployment.</p>
          <p className="mb-4"><strong>Experience Timeline:</strong> Cognizant (2021–2023), Internship at Microsoft (2020)</p>
          <p className="mb-4"><strong>Skills:</strong> React, Node.js, Express, AWS</p>
          <p className="mb-4"><strong>Personality:</strong> ENTJ (Strategic, Assertive, Visionary)</p>
          <p><strong>Projects:</strong> Job portal app, Voice recognition chat bot</p>
        </div>
      </div>
      <Footer />
    </>
  );
};

export default CandidateAman;
