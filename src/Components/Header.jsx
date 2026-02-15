import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import logo from "../assets/logo.png";

const navLinks = [
  "HOME", "THE VISION", "PRODUCTS", "SOLUTIONS", 
  "RESEARCH & INNOVATION", "TECHNOLOGY", "ROADMAP", 
  "OUR TEAM", "CAREERS", "INSIGHTS", "CONTACT"
];

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 w-full z-50 bg-black border-b border-gray-900">
      
      <div className="w-full mx-auto px-4 sm:px-6 lg:px-12 xl:px-16">
        <div className="flex justify-between items-center h-20">
          
          {/* Logo + Company Name */}
          <Link to="/" className="flex items-center space-x-3">
            
            {/* Logo Image */}
            <img 
              src={logo} 
              alt="Logo" 
              className="h-10 w-auto object-contain"
            />

            {/* Company Name */}
            <span className="text-white text-3xl font-black tracking-tighter uppercase">
              INFRACORE <span className="text-green-500">NEXTGEN</span>
            </span>

          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden xl:flex space-x-6">
            {navLinks.map((link, index) => (
              <Link 
                key={index} 
                to={`/${link.toLowerCase().replace(/ & /g, '-').replace(/ /g, '-')}`}
                className="text-gray-300 hover:text-white text-xs font-semibold tracking-wider transition-colors duration-200"
              >
                {link}
              </Link>
            ))}
          </nav>

          {/* Mobile menu button */}
          <div className="xl:hidden flex items-center">
            <button 
              onClick={() => setIsOpen(!isOpen)}
              className="text-gray-300 hover:text-white focus:outline-none"
            >
              {isOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Navigation */}
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="xl:hidden bg-black border-b border-gray-900 overflow-hidden"
          >
            <div className="px-4 pt-2 pb-6 space-y-2">
              {navLinks.map((link, index) => (
                <Link
                  key={index}
                  to={`/${link.toLowerCase().replace(/ & /g, '-').replace(/ /g, '-')}`}
                  className="block px-3 py-2 text-base font-medium text-gray-300 hover:text-white hover:bg-gray-900 rounded-md transition-colors"
                  onClick={() => setIsOpen(false)}
                >
                  {link}
                </Link>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

    </header>
  );
};

export default Header;
