import React, { useState } from 'react';
import { Menu, X, Phone, Clock } from 'lucide-react';

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);

  // Reordered to match App.tsx structure: Hero -> Services -> About -> Reviews -> Contact
  // Using IDs without hash for internal logic if needed, but href is kept for semantics
  const navLinks = [
    { name: 'Kreu', id: 'home' },
    { name: 'Shërbimet', id: 'services' },
    { name: 'Rreth Nesh', id: 'about' },
    { name: 'Dëshmi', id: 'reviews' },
    { name: 'Kontakt', id: 'contact' },
  ];

  const handleScroll = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault(); // Prevent URL change/navigation
    setIsOpen(false);
    
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <nav className="bg-white shadow-md sticky top-0 z-50">
      {/* Top Bar - Contact Info */}
      <div className="bg-medical-900 text-white py-2 text-xs sm:text-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center">
          <div className="flex items-center space-x-4">
            <a href="tel:+38344967967" className="flex items-center hover:text-medical-200 transition">
              <Phone className="w-4 h-4 mr-1" />
              <span className="hidden sm:inline">+383 44 967 967</span>
              <span className="sm:hidden">Telefono</span>
            </a>
            <div className="flex items-center">
              <Clock className="w-4 h-4 mr-1" />
              <span>Hapur deri në 19:00</span>
            </div>
          </div>
          <div className="hidden sm:block">
            22 Vite Përvojë në Prishtinë
          </div>
        </div>
      </div>

      {/* Main Nav */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20">
          <div className="flex items-center">
            <a 
              href="#home" 
              onClick={(e) => handleScroll(e, 'home')}
              className="flex-shrink-0 flex items-center gap-3"
            >
              {/* Custom Logo SVG based on provided image */}
              <div className="h-10 w-10 sm:h-12 sm:w-12">
                <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full drop-shadow-sm">
                  <rect width="100" height="100" rx="20" fill="#4DB6AC" />
                  {/* Cross Circle */}
                  <circle cx="50" cy="35" r="18" fill="white" />
                  <rect x="46" y="25" width="8" height="20" fill="#4DB6AC" />
                  <rect x="40" y="31" width="20" height="8" fill="#4DB6AC" />
                  {/* Family Silhouettes */}
                  {/* Left Parent */}
                  <circle cx="30" cy="65" r="10" fill="white" />
                  <path d="M18 100 L18 85 Q18 78 30 78 Q42 78 42 85 L42 100 Z" fill="white" />
                  {/* Right Parent */}
                  <circle cx="70" cy="65" r="10" fill="white" />
                  <path d="M58 100 L58 85 Q58 78 70 78 Q82 78 82 85 L82 100 Z" fill="white" />
                  {/* Child (Center, front) */}
                  <circle cx="50" cy="75" r="9" fill="white" />
                  <path d="M40 100 L40 90 Q40 85 50 85 Q60 85 60 90 L60 100 Z" fill="white" />
                </svg>
              </div>
              <div className="flex flex-col">
                <span className="font-bold text-xl sm:text-2xl text-gray-800 tracking-tight leading-none">PREVENTIVA</span>
                <span className="text-[10px] sm:text-xs text-gray-500 uppercase tracking-wider">Laborator & Mjekësi Familjare</span>
              </div>
            </a>
          </div>
          
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={`#${link.id}`}
                onClick={(e) => handleScroll(e, link.id)}
                className="text-gray-600 hover:text-medical-600 font-medium transition-colors duration-200"
              >
                {link.name}
              </a>
            ))}
            <a 
              href="#contact"
              onClick={(e) => handleScroll(e, 'contact')}
              className="bg-medical-600 text-white px-5 py-2.5 rounded-full font-medium hover:bg-medical-700 transition shadow-lg shadow-medical-500/30"
            >
              Cakto Termin
            </a>
          </div>

          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-gray-600 hover:text-gray-900 focus:outline-none"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-white border-t border-gray-100 absolute w-full shadow-lg">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={`#${link.id}`}
                className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-medical-600 hover:bg-gray-50"
                onClick={(e) => handleScroll(e, link.id)}
              >
                {link.name}
              </a>
            ))}
            <a 
               href="tel:+38344967967"
               onClick={() => setIsOpen(false)}
               className="block w-full text-center mt-4 bg-medical-600 text-white px-5 py-3 rounded-lg font-medium"
            >
              Telefono Tani
            </a>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;