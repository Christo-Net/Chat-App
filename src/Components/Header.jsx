import React, { useState } from 'react';
import Logo from '../assets/logo.png';
import { useNavigate } from 'react-router-dom';


const Header = () => {
  const navigate = useNavigate()
  
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  // Close mobile menu when a link is clicked
  const handleLinkClick = () => {
    setIsMenuOpen(false);
  };
  // const navigate = useNavigate()

  return (
    <header className="bg-gradient-to-r from-blue-600 to-blue-700 text-white shadow-lg fixed w-full z-50">
      <div className="mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          
          {/* Logo */}
          <div className="flex-shrink-0 flex items-center">
            <img src={Logo} alt="logo" className='h-12 w-12 md:h-16 md:w-16 lg:h-20 lg:w-20' />
            <span className="text-xl md:text-2xl font-bold tracking-tight ml-2">BYCK</span>
          </div>

          {/* Desktop Navigation - Hidden on mobile */}
          <nav className="hidden md:flex space-x-4 lg:space-x-8">
            <a href="#Home" className="text-white hover:text-emerald-200 px-2 py-2 text-sm lg:text-base font-medium transition duration-300 ease-in-out transform hover:-translate-y-1">HOME</a>
            <a href="#Features" className="text-white hover:text-emerald-200 px-2 py-2 text-sm lg:text-base font-medium transition duration-300 ease-in-out transform hover:-translate-y-1">FEATURES</a>
            <a href="#Testimonials" className="text-white hover:text-emerald-200 px-2 py-2 text-sm lg:text-base font-medium transition duration-300 ease-in-out transform hover:-translate-y-1">TESTIMONIALS</a>
            <a href="#Contact" className="text-white hover:text-emerald-200 px-2 py-2 text-sm lg:text-base font-medium transition duration-300 ease-in-out transform hover:-translate-y-1">CONTACT</a>
          </nav>

          {/* CTA Button - Hidden on mobile */}
          <div className="hidden md:flex items-center">
            <button onClick={() => navigate('/login')} className="bg-emerald-500 hover:bg-emerald-400 text-white font-bold rounded-lg transition duration-300 ease-in-out transform hover:scale-105 shadow-md px-4 py-2 text-sm lg:text-base">
              Get Started free
            </button>
          </div>

          {/* Mobile menu button */}
          <div className="flex md:hidden">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="inline-flex items-center justify-center p-2 rounded-md text-white hover:text-emerald-200 focus:outline-none transition duration-300"
              aria-expanded="false"
            >
              <span className="sr-only">Open main menu</span>
              {/* Hamburger Icon */}
              {!isMenuOpen ? (
                <svg className="block h-6 w-6" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              ) : (
                <svg className="block h-6 w-6" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                </svg>
              )}
            </button>
          </div>
        </div>

        {/* Mobile Menu, toggle based on state */}
        <div className={`md:hidden overflow-hidden transition-all duration-300 ease-in-out ${isMenuOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'}`}>
          <div className="px-2 pt-2 pb-4 space-y-1 bg-blue-700 rounded-lg mt-2 shadow-xl">
            <a 
              href="#Home" 
              className="text-white hover:bg-blue-600 block px-3 py-3 rounded-md text-base font-medium transition duration-300"
              onClick={handleLinkClick}
            >
              HOME
            </a>
            <a 
              href="#Features" 
              className="text-white hover:bg-blue-600 block px-3 py-3 rounded-md text-base font-medium transition duration-300"
              onClick={handleLinkClick}
            >
              FEATURES
            </a>
            <a 
              href="#Testimonials" 
              className="text-white hover:bg-blue-600 block px-3 py-3 rounded-md text-base font-medium transition duration-300"
              onClick={handleLinkClick}
            >
              TESTIMONIALS
            </a>
            <a 
              href="#Contact" 
              className="text-white hover:bg-blue-600 block px-3 py-3 rounded-md text-base font-medium transition duration-300"
              onClick={handleLinkClick}
            >
              CONTACT
            </a>
            <div className="mt-4 pt-2 border-t border-blue-600">
              <button onClick={() => navigate('/login')} className="w-full bg-emerald-500 hover:bg-emerald-400 text-white font-bold py-3 px-4 rounded-lg transition duration-300 ease-in-out transform hover:scale-[1.02] shadow-md">
                Get Started free
              </button>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;