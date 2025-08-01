import React from 'react';
import { useParams } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

const candidates = {
  'riya-sharma': {
    name: 'Riya Sharma',
    summary: 'Frontend Developer with a passion for design and usability.',
    experience: ['Intern at TCS - 2023', 'Freelancer - 2024'],
    skills: ['React', 'Tailwind CSS', 'UI/UX'],
    personality: 'INFP',
    projects: ['Portfolio Website', 'E-commerce UI']
  },
  'aman-verma': {
    name: 'Aman Verma',
    summary: 'Backend Developer experienced in scalable APIs.',
    experience: ['Backend Intern at Infosys - 2023', 'Open-source Contributor - 2024'],
    skills: ['Node.js', 'MongoDB', 'Express'],
    personality: 'ISTJ',
    projects: ['Chat App Backend', 'Blogging API']
  },
  'priya-mehta': {
    name: 'Priya Mehta',
    summary: 'Full-stack Developer who loves solving complex problems.',
    experience: ['MERN Stack Trainee - 2023', 'Hackathon Winner - 2024'],
    skills: ['React', 'Node.js', 'MySQL'],
    personality: 'ENTP',
    projects: ['Online Quiz App', 'Project Tracker']
  },
  'kunal-joshi': {
    name: 'Kunal Joshi',
    summary: 'AI/ML enthusiast building smart tools for hiring.',
    experience: ['ML Intern at Cognizant - 2023', 'Data Science Bootcamp - 2024'],
    skills: ['Python', 'TensorFlow', 'Pandas'],
    personality: 'INTJ',
    projects: ['Resume Parser', 'AI Chatbot']
  }
};

const CandidateProfilePage = () => {
  const { id } = useParams();
  const candidate = candidates[id];

  if (!candidate) {
    return (
      <div className="text-center py-20">
        <h2 className="text-2xl font-semibold text-red-600">Candidate not found</h2>
      </div>
    );
  }

  return (
    <>
      <Navbar />
      <div className="min-h-screen px-6 py-20 bg-white text-gray-800 max-w-3xl mx-auto">
        <h1 className="text-4xl font-bold text-blue-600 mb-4">{candidate.name}</h1>
        <p className="text-lg mb-4">{candidate.summary}</p>

        <div className="mb-6">
          <h2 className="text-xl font-semibold mb-2">Experience</h2>
          <ul className="list-disc list-inside space-y-1">
            {candidate.experience.map((exp, index) => (
              <li key={index}>{exp}</li>
            ))}
          </ul>
        </div>

        <div className="mb-6">
          <h2 className="text-xl font-semibold mb-2">Skills</h2>
          <div className="flex flex-wrap gap-2">
            {candidate.skills.map((skill, index) => (
              <span key={index} className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm">
                {skill}
              </span>
            ))}
          </div>
        </div>

        <div className="mb-6">
          <h2 className="text-xl font-semibold mb-2">Personality Type</h2>
          <p className="text-gray-700">{candidate.personality}</p>
        </div>

        <div>
          <h2 className="text-xl font-semibold mb-2">Projects</h2>
          <ul className="list-disc list-inside space-y-1">
            {candidate.projects.map((proj, index) => (
              <li key={index}>{proj}</li>
            ))}
          </ul>
        </div>
      </div>
      <Footer />
    </>
  );
};

export default CandidateProfilePage;
