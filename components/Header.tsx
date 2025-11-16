import React, { useState, useEffect } from 'react';
import { Page } from '../App';

interface HeaderProps {
  currentPage: Page;
  setCurrentPage: (page: Page) => void;
}

const Header: React.FC<HeaderProps> = ({ currentPage, setCurrentPage }) => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks: { page: Page; label: string }[] = [
    { page: 'home', label: 'Home' },
    { page: 'about', label: 'About' },
    { page: 'experience', label: 'Experience' },
    { page: 'skills', label: 'Skills' },
    { page: 'blogs', label: 'Blogs' },
  ];

  const handleNavClick = (page: Page) => {
    setCurrentPage(page);
    window.scrollTo(0, 0); // Scroll to top on page change
  };

  return (
    <header className={`sticky top-0 z-50 transition-all duration-300 ${isScrolled ? 'bg-slate-900/80 backdrop-blur-sm border-b border-cyan-500/20' : 'bg-transparent'}`}>
      <div className="container mx-auto flex justify-between items-center p-4">
        <button onClick={() => handleNavClick('home')} className="text-3xl font-bold text-cyan-400 hover:text-cyan-300 transition-all duration-300 font-['Share_Tech_Mono']">
          TN.
        </button>
        <nav className="hidden md:flex items-center space-x-8">
          {navLinks.map((link) => (
            <button
              key={link.page}
              onClick={() => handleNavClick(link.page)}
              className={`text-lg font-medium transition duration-300 uppercase tracking-wider ${currentPage === link.page ? 'text-cyan-400 text-glow' : 'text-gray-300 hover:text-cyan-400'}`}
            >
              {link.label}
            </button>
          ))}
        </nav>
      </div>
    </header>
  );
};

export default Header;