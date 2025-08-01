import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

import LandingPage from './pages/LandingPage';
import LoginPage from './pages/LoginPage';
import JobPostingPage from './pages/JobPostingPage';
import ResumeUploadPage from './pages/ResumeUploadPage';
import MatchingPage from './pages/MatchingPage';
import CandidateProfilePage from './pages/CandidateProfilePage';
import DashboardPage from './pages/DashboardPage';

import CandidateRiya from './pages/CandidateRiya';
import CandidateAman from './pages/CandidateAman';
import CandidatePriya from './pages/CandidatePriya';
import CandidateKunal from './pages/CandidateKunal';


function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/job-posting" element={<JobPostingPage />} />
        <Route path="/resume-upload" element={<ResumeUploadPage />} />
        <Route path="/matching" element={<MatchingPage />} />
        <Route path="/dashboard" element={<DashboardPage />} />
        <Route path="/candidate-profile" element={<CandidateProfilePage />} />
        <Route path="/candidate-riya" element={<CandidateRiya />} />
<Route path="/candidate-aman" element={<CandidateAman />} />
<Route path="/candidate-priya" element={<CandidatePriya />} />
<Route path="/candidate-kunal" element={<CandidateKunal />} />
        


        
      
      </Routes>
    </Router>
  );
}

export default App;
