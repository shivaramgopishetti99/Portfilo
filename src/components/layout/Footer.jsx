import React from 'react';

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white py-8 border-t border-gray-800">
      <div className="max-w-7xl mx-auto px-4">
        <p className="text-center text-gray-400">
          © {new Date().getFullYear()} Shivaram Gopishetti. Designed with passion and
          built with React & TypeScript.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
