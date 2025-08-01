import React from 'react';

const Footer = () => {
  return (
    <footer className="bg-gray-800 text-white py-6 mt-10">
      <div className="max-w-6xl mx-auto px-4 flex flex-col md:flex-row justify-between items-center">
        <p className="text-sm text-center md:text-left">
          &copy; {new Date().getFullYear()} TalentIQ. All rights reserved.
        </p>
        <div className="flex space-x-4 mt-4 md:mt-0">
          <a href="/privacy-policy" className="hover:text-blue-400 text-sm">Privacy Policy</a>
          <a href="/terms" className="hover:text-blue-400 text-sm">Terms</a>
          <a href="/contact" className="hover:text-blue-400 text-sm">Contact</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
