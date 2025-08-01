import React from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

const CandidatePriya = () => {
  return (
    <>
      <Navbar />
      <div className="pt-28 px-6 bg-gray-50 min-h-screen">
        <div className="max-w-3xl mx-auto bg-white p-8 rounded-xl shadow">
          <h2 className="text-3xl font-bold text-blue-600 mb-4">Priya Mehta</h2>
          <p className="mb-4"><strong>Resume Summary:</strong> UI/UX Designer focused on creating intuitive user experiences for web and mobile apps.</p>
          <p className="mb-4"><strong>Experience Timeline:</strong> Wipro (2020–2023), Freelance Designer (2018–2020)</p>
          <p className="mb-4"><strong>Skills:</strong> Figma, Adobe XD, HTML, CSS</p>
          <p className="mb-4"><strong>Personality:</strong> ISFJ (Supportive, Detail-Oriented, Loyal)</p>
          <p><strong>Projects:</strong> Travel booking site UI, Health app wireframes</p>
        </div>
      </div>
      <Footer />
    </>
  );
};

export default CandidatePriya;
