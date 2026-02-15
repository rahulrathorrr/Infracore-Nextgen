import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Mail, ChevronRight } from 'lucide-react';
import logo from "../assets/logo.png";

const Footer = () => {

  const quickLinksLeft = [
    { name: "Home", path: "/home" },
    { name: "The Vision", path: "/the-vision" },
    { name: "Products", path: "/products" },
    { name: "Solutions", path: "/solutions" },
    { name: "Research & Innovation", path: "/research-innovation" },
  ];

  const quickLinksRight = [
    { name: "Technology", path: "/technology" },
    { name: "Roadmap", path: "/roadmap" },
    { name: "Our Team", path: "/our-team" },
    { name: "Careers", path: "/careers" },
    { name: "Contact", path: "/contact" },
  ];

  return (
    <footer className="bg-black border-t border-gray-900 pt-20 pb-10 relative overflow-hidden">
      
      {/* Background Glow */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[800px] h-[300px] bg-green-900/5 rounded-t-full blur-[120px] pointer-events-none z-0"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Top Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8 mb-16">
          
          {/* Company Info */}
          <div className="lg:col-span-2">

            {/* Logo + Company Name */}
            <Link to="/" className="flex items-center space-x-3 mb-6">
              <img
                src={logo}
                alt="Logo"
                className="h-10 w-auto object-contain"
              />

              <span className="text-white text-3xl font-black tracking-tighter uppercase">
                INFRACORE <span className="text-green-500">NEXTGEN</span>
              </span>
            </Link>
            
            <p className="text-gray-400 mb-8 max-w-sm leading-relaxed">
              Building the core operating system for AI-native enterprises. We design infrastructure where AI becomes operational - not experimental.
            </p>

            <div className="space-y-4">
              <div className="flex items-start group">
                <MapPin className="w-5 h-5 text-green-500 mr-3 mt-1 flex-shrink-0 group-hover:animate-bounce" />
                <p className="text-gray-400 text-sm leading-relaxed">
                  86, Hewo Apartment, Sector-31-32A <br />
                  Gurgaon, Sadar Bazar <br />
                  Haryana, India – 122001
                </p>
              </div>
              
              <div className="flex items-center group">
                <Mail className="w-5 h-5 text-green-500 mr-3 flex-shrink-0" />
                <a
                  href="mailto:hello@nextgeninfra.in"
                  className="text-gray-400 text-sm hover:text-green-400 transition-colors"
                >
                  hello@nextgeninfra.in
                </a>
              </div>
            </div>
          </div>

          {/* Quick Links Left */}
          <div>
            <h3 className="text-white font-bold text-lg mb-6 uppercase tracking-wider">
              Quick Links
            </h3>

            <ul className="space-y-4">
              {quickLinksLeft.map((link, index) => (
                <li key={index}>
                  <Link
                    to={link.path}
                    className="text-gray-400 hover:text-green-400 text-sm flex items-center group transition-colors"
                  >
                    <ChevronRight className="w-4 h-4 mr-2 text-gray-700 group-hover:text-green-500 transition-colors" />
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick Links Right */}
          <div>
            <h3 className="text-white font-bold text-lg mb-6 uppercase tracking-wider opacity-0 hidden md:block">
              More Links
            </h3>

            <ul className="space-y-4">
              {quickLinksRight.map((link, index) => (
                <li key={index}>
                  <Link
                    to={link.path}
                    className="text-gray-400 hover:text-green-400 text-sm flex items-center group transition-colors"
                  >
                    <ChevronRight className="w-4 h-4 mr-2 text-gray-700 group-hover:text-green-500 transition-colors" />
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

        </div>

        {/* Divider */}
        <div className="w-full h-px bg-gradient-to-r from-transparent via-gray-800 to-transparent mb-8"></div>

        {/* Bottom Section */}
        <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
          
          <div className="text-gray-500 text-sm text-center md:text-left">
            &copy; {new Date().getFullYear()} INFRACORE NEXTGEN PRIVATE LIMITED. All rights reserved.
          </div>

          <div className="flex space-x-6">
            <Link
              to="/privacy-policy"
              className="text-gray-500 hover:text-green-400 text-sm transition-colors"
            >
              Privacy Policy
            </Link>

            <Link
              to="/terms-and-conditions"
              className="text-gray-500 hover:text-green-400 text-sm transition-colors"
            >
              Terms & Conditions
            </Link>
          </div>

        </div>

      </div>
    </footer>
  );
};

export default Footer;
