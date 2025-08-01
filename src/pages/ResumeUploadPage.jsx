import React, { useState, useRef } from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

const ResumeUploadPage = () => {
  const [resumes, setResumes] = useState([]);
  const fileInputRef = useRef(null);

  const handleButtonClick = () => {
    fileInputRef.current.click(); // open file dialog
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];

    if (!file) return;

    // In real project: send this file to backend

    // Simulated parsed resume data
    const dummyData = [
      {
        name: 'Riya Sharma',
        skills: ['Python', 'ML', 'NLP'],
        experience: '2 Years',
        education: 'B.Tech in CSE',
      },
      {
        name: 'Aman Verma',
        skills: ['React', 'Node.js', 'SQL'],
        experience: '3 Years',
        education: 'B.E. IT',
      },
    ];

    setResumes(dummyData);
    alert(`File "${file.name}" uploaded successfully.`);
  };

  return (
    <>
      <Navbar />
      <div className="min-h-screen bg-gray-50 pt-28 px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto bg-white p-8 rounded-xl shadow">
          <h2 className="text-2xl font-bold text-blue-700 mb-6 text-center">
            Upload Resumes
          </h2>

          <div className="text-center mb-8">
            {/* Hidden File Input */}
            <input
              type="file"
              accept=".pdf,.doc,.docx"
              onChange={handleFileChange}
              ref={fileInputRef}
              className="hidden"
            />

            {/* Styled Upload Button */}
            <button
              onClick={handleButtonClick}
              className="bg-green-600 hover:bg-green-700 text-white font-semibold px-6 py-2 rounded-xl shadow transition duration-300 transform hover:scale-105"
            >
              Browse & Upload Resume
            </button>
          </div>

          {resumes.length > 0 && (
            <>
              <h3 className="text-lg font-semibold mb-4 text-gray-800">Parsed Resume Data</h3>
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead className="bg-gray-100">
                    <tr>
                      <th className="p-3 border-b">Name</th>
                      <th className="p-3 border-b">Skills</th>
                      <th className="p-3 border-b">Experience</th>
                      <th className="p-3 border-b">Education</th>
                    </tr>
                  </thead>
                  <tbody>
                    {resumes.map((resume, index) => (
                      <tr key={index} className="hover:bg-gray-50">
                        <td className="p-3 border-b">{resume.name}</td>
                        <td className="p-3 border-b">{resume.skills.join(', ')}</td>
                        <td className="p-3 border-b">{resume.experience}</td>
                        <td className="p-3 border-b">{resume.education}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </>
          )}
        </div>
      </div>
      <Footer />
    </>
  );
};

export default ResumeUploadPage;
