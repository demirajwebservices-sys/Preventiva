import React from 'react';
import { Heart } from 'lucide-react';

const Footer: React.FC = () => {
  const scrollToSection = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-gray-900 text-white py-12 border-t border-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
            <div>
               <h3 className="text-xl font-bold mb-4 text-medical-400">PREVENTIVA</h3>
               <p className="text-gray-400 text-sm">
                 Laborator Hematologjik - Biokimik dhe Mjekësi Familjare. 
                 Përkushtim ndaj shëndetit tuaj për më shumë se dy dekada.
               </p>
            </div>
            <div>
               <h3 className="text-lg font-semibold mb-4 text-gray-200">Linqe të Shpejta</h3>
               <ul className="space-y-2 text-sm text-gray-400">
                  <li><a href="#home" onClick={(e) => scrollToSection(e, 'home')} className="hover:text-white transition">Kreu</a></li>
                  <li><a href="#services" onClick={(e) => scrollToSection(e, 'services')} className="hover:text-white transition">Shërbimet</a></li>
                  <li><a href="#about" onClick={(e) => scrollToSection(e, 'about')} className="hover:text-white transition">Rreth Nesh</a></li>
                  <li><a href="#reviews" onClick={(e) => scrollToSection(e, 'reviews')} className="hover:text-white transition">Dëshmi</a></li>
                  <li><a href="#contact" onClick={(e) => scrollToSection(e, 'contact')} className="hover:text-white transition">Kontakt</a></li>
               </ul>
            </div>
            <div>
               <h3 className="text-lg font-semibold mb-4 text-gray-200">Kontakti</h3>
               <p className="text-gray-400 text-sm mb-2">Rr. 218 Bajram Bahtiri, Prishtinë</p>
               <p className="text-gray-400 text-sm mb-2">+383 44 967 967</p>
            </div>
        </div>
        
        <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-gray-500 text-sm">
            &copy; {new Date().getFullYear()} Klinika Preventiva. Të gjitha të drejtat e rezervuara.
          </p>
          <div className="flex items-center mt-4 md:mt-0 text-sm text-gray-500">
            <span>Made with</span>
            <Heart className="w-4 h-4 mx-1 text-red-500 fill-current" />
            <span>for health.</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;