import React from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

const MatchingPage = () => {
  const matchedCandidates = [
    {
      name: 'Riya Sharma',
      match: '92%',
      personality: 'INFP',
      skills: 'High',
      profileLink: '/candidate-riya',
    },
    {
      name: 'Aman Verma',
      match: '85%',
      personality: 'ENTJ',
      skills: 'Moderate',
      profileLink: '/candidate-aman',
    },
    {
      name: 'Priya Mehta',
      match: '88%',
      personality: 'ISFJ',
      skills: 'High',
      profileLink: '/candidate-priya',
    },
    {
      name: 'Kunal Joshi',
      match: '79%',
      personality: 'ESTP',
      skills: 'Average',
      profileLink: '/candidate-kunal',
    },
  ];

  return (
    <>
      <Navbar />
      <div className="pt-28 px-6 min-h-screen bg-gray-50">
        <h2 className="text-3xl font-bold mb-6 text-center text-blue-600">Matched Candidates</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-6xl mx-auto">
          {matchedCandidates.map((candidate, index) => (
            <div key={index} className="bg-white shadow-lg p-6 rounded-xl border transition hover:shadow-xl">
              <h3 className="text-xl font-semibold mb-1">{candidate.name}</h3>
              <p className="text-gray-600 mb-1"><strong>Match:</strong> {candidate.match}</p>
              <p className="text-gray-600 mb-1"><strong>Skills Match:</strong> {candidate.skills}</p>
              <p className="text-gray-600 mb-4"><strong>Personality Type:</strong> {candidate.personality}</p>
              <Link to={candidate.profileLink}>
                <button className="bg-blue-600 hover:bg-blue-700 text-white font-semibold px-4 py-2 rounded transition duration-300 transform hover:scale-105">
                  View Profile
                </button>
              </Link>
            </div>
          ))}
        </div>
      </div>
      <Footer />
    </>
  );
};

export default MatchingPage;
