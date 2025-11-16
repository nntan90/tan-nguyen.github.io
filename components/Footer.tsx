import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="py-6 border-t border-cyan-500/10">
      <div className="container mx-auto px-6 text-center text-gray-500">
        <p>Designed and Developed by Tan Nguyen</p>
        <p>Copyright © {new Date().getFullYear()} TN. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;