import React, { useState } from 'react';

const Header: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsMenuOpen(false);
    }
  };

  return (
    <header className="eds-header fixed w-full top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-4">
          {/* Logo */}
          <div className="flex items-center">
            <div className="font-mono text-2xl font-bold text-eds-primary">
              &lt;<span className="text-eds-secondary">EDS</span><span className="text-eds-accent animate-pulse-slow">.</span>/&gt;
            </div>
            <div className="ml-3 hidden sm:block">
              <span className="text-white text-sm font-light tracking-widest uppercase">Web Solutions</span>
              <div className="text-eds-secondary text-xs italic">Code your vision</div>
            </div>
          </div>

          {/* Navigation Desktop */}
          <nav className="hidden md:flex space-x-8">
            <button
              onClick={() => scrollToSection('presentation')}
              className="text-white hover:text-eds-primary transition-colors duration-300 font-medium relative group"
            >
              Présentation
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-eds-primary transition-all duration-300 group-hover:w-full"></span>
            </button>
            <button
              onClick={() => scrollToSection('portfolio')}
              className="text-white hover:text-eds-primary transition-colors duration-300 font-medium relative group"
            >
              Portfolio
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-eds-primary transition-all duration-300 group-hover:w-full"></span>
            </button>
            <button
              onClick={() => scrollToSection('tarifs')}
              className="text-white hover:text-eds-primary transition-colors duration-300 font-medium relative group"
            >
              Tarifs
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-eds-primary transition-all duration-300 group-hover:w-full"></span>
            </button>
            <button
              onClick={() => scrollToSection('contact')}
              className="eds-btn-primary"
            >
              Contact
            </button>
          </nav>

          {/* Menu Mobile */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden text-white p-2"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {isMenuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>

        {/* Menu Mobile Dropdown */}
        {isMenuOpen && (
          <div className="md:hidden pb-4">
            <nav className="flex flex-col space-y-4">
              <button
                onClick={() => scrollToSection('presentation')}
                className="text-white hover:text-eds-primary transition-colors duration-300 text-left"
              >
                Présentation
              </button>
              <button
                onClick={() => scrollToSection('portfolio')}
                className="text-white hover:text-eds-primary transition-colors duration-300 text-left"
              >
                Portfolio
              </button>
              <button
                onClick={() => scrollToSection('tarifs')}
                className="text-white hover:text-eds-primary transition-colors duration-300 text-left"
              >
                Tarifs
              </button>
              <button
                onClick={() => scrollToSection('contact')}
                className="eds-btn-primary w-fit"
              >
                Contact
              </button>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;