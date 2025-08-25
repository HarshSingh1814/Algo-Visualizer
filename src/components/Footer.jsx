import React from 'react';

const Footer = () => {
  return (
    <footer className="bg-white shadow-sm py-4 text-center text-gray-600">
      Algorithm Visualizer © {new Date().getFullYear()}
    </footer>
  );
};

export default Footer;
