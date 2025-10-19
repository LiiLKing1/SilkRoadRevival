import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import logoImage from '../assets/logo.jpg';

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => setIsMenuOpen((prev) => !prev);

  return (
    <header className="sticky top-0 z-50 mx-6 pt-6">
      <nav
        className="relative max-w-4xl mx-auto bg-amber-100 bg-opacity-100 backdrop-blur-sm rounded-2xl px-6 py-4 flex items-center justify-between shadow-lg"
        aria-label="Primary"
      >
        <div className="flex items-center space-x-4">
          <div className="w-16 h-16 rounded-xl overflow-hidden shadow-md">
            <img
              src={logoImage}
              alt="Silk Road Revival logo"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
        <div className="absolute left-1/2 -translate-x-1/2 pointer-events-none">
          <h1 className="text-amber-800 text-3xl sm:text-4xl font-serif font-semibold tracking-wide">SilkRoadRevival</h1>
        </div>
        <button
          onClick={toggleMenu}
          className="text-amber-800 p-3 hover:bg-amber-200 rounded-xl transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-amber-400 focus:ring-opacity-50 transform hover:scale-105 active:scale-95"
          aria-expanded={isMenuOpen}
          aria-controls="mobile-menu"
          aria-label="Toggle menu"
        >
          <div className={`relative w-6 h-6 transition-transform duration-500 ease-in-out ${isMenuOpen ? 'rotate-180' : ''}`} aria-hidden="true">
            <span className={`absolute left-0 top-1.5 h-[6px] w-6 bg-amber-900 rounded-full transition-all duration-500 ease-in-out ${isMenuOpen ? 'rotate-45 translate-y-[8px]' : ''}`}></span>
            <span className={`absolute left-0 top-1/2 -translate-y-1/2 h-[6px] w-6 bg-amber-900 rounded-full transition-all duration-500 ease-in-out ${isMenuOpen ? 'opacity-0' : ''}`}></span>
            <span className={`absolute left-0 bottom-1.5 h-[6px] w-6 bg-amber-900 rounded-full transition-all duration-500 ease-in-out ${isMenuOpen ? '-rotate-45 -translate-y-[8px]' : ''}`}></span>
            <span className="sr-only">{isMenuOpen ? 'Close menu' : 'Open menu'}</span>
          </div>
        </button>
        <div id="mobile-menu" className="absolute left-0 right-0 top-full z-40">
          <div className={`bg-amber-100 bg-opacity-100 backdrop-blur-sm rounded-b-2xl rounded-t-none px-6 sm:px-10 py-6 sm:py-8 shadow-lg overflow-hidden transform-gpu origin-top transition-all duration-500 ease-out ${isMenuOpen ? 'opacity-100 translate-y-0 scale-y-100 pointer-events-auto' : 'opacity-0 -translate-y-full scale-y-90 pointer-events-none'}`}>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-6">
              <Link to="/" onClick={toggleMenu} className={`bg-amber-700 hover:bg-amber-800 text-amber-100 px-6 sm:px-8 py-4 sm:py-5 rounded-2xl text-xl sm:text-2xl font-serif font-medium transition-all duration-500 ease-out transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-amber-300 focus:ring-opacity-50 active:scale-95 text-center ${isMenuOpen ? 'opacity-100 translate-y-0 delay-100' : 'opacity-0 translate-y-2 delay-0'}`}>
                Home
              </Link>
              <a href="/#about" onClick={toggleMenu} className={`bg-amber-700 hover:bg-amber-800 text-amber-100 px-6 sm:px-8 py-4 sm:py-5 rounded-2xl text-xl sm:text-2xl font-serif font-medium transition-all duration-500 ease-out transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-amber-300 focus:ring-opacity-50 active:scale-95 text-center ${isMenuOpen ? 'opacity-100 translate-y-0 delay-200' : 'opacity-0 translate-y-2 delay-0'}`}>
                About
              </a>
              <a href="/#economists" onClick={toggleMenu} className={`bg-amber-700 hover:bg-amber-800 text-amber-100 px-6 sm:px-8 py-4 sm:py-5 rounded-2xl text-xl sm:text-2xl font-serif font-medium transition-all duration-500 ease-out transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-amber-300 focus:ring-opacity-50 active:scale-95 text-center ${isMenuOpen ? 'opacity-100 translate-y-0 delay-300' : 'opacity-0 translate-y-2 delay-0'}`}>
                Main
              </a>
              <a href="/#reviews" onClick={toggleMenu} className={`bg-amber-700 hover:bg-amber-800 text-amber-100 px-6 sm:px-8 py-4 sm:py-5 rounded-2xl text-xl sm:text-2xl font-serif font-medium transition-all duration-500 ease-out transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-amber-300 focus:ring-opacity-50 active:scale-95 text-center ${isMenuOpen ? 'opacity-100 translate-y-0 delay-[400ms]' : 'opacity-0 translate-y-2 delay-0'}`}>
                Reviews
              </a>
            </div>
          </div>
        </div>
      </nav>
    </header>
  );
};

export default Navbar;
