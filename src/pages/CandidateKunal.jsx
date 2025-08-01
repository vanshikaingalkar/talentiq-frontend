import React from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

const CandidateKunal = () => {
  return (
    <>
      <Navbar />
      <div className="pt-28 px-6 bg-gray-50 min-h-screen">
        <div className="max-w-3xl mx-auto bg-white p-8 rounded-xl shadow">
          <h2 className="text-3xl font-bold text-blue-600 mb-4">Kunal Joshi</h2>
          <p className="mb-4"><strong>Resume Summary:</strong> DevOps Engineer skilled in CI/CD pipelines, Docker, Kubernetes, and infrastructure automation.</p>
          <p className="mb-4"><strong>Experience Timeline:</strong> Capgemini (2019–2023)</p>
          <p className="mb-4"><strong>Skills:</strong> Jenkins, Docker, Kubernetes, Terraform</p>
          <p className="mb-4"><strong>Personality:</strong> ESTP (Energetic, Practical, Bold)</p>
          <p><strong>Projects:</strong> Automated deployment system, Monitoring dashboard with Prometheus</p>
        </div>
      </div>
      <Footer />
    </>
  );
};

export default CandidateKunal;
