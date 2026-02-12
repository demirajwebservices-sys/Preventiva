import React from 'react';
import { ChevronRight, Heart, ShieldCheck } from 'lucide-react';

const Hero: React.FC = () => {
  
  const scrollToSection = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div id="home" className="relative bg-medical-50 overflow-hidden">
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-24 lg:py-32">
        <div className="text-center max-w-4xl mx-auto">
          <div className="inline-flex items-center px-4 py-1.5 rounded-full bg-medical-100 text-medical-800 text-sm font-medium mb-8">
            <ShieldCheck className="w-4 h-4 mr-2" />
            22 Vite në Zemër të Prishtinës
          </div>
          <h1 className="text-4xl tracking-tight font-extrabold text-gray-900 sm:text-5xl md:text-6xl">
            <span className="block">Pacienti nuk është</span>{' '}
            <span className="block text-medical-600 mt-1">vetëm numër.</span>
          </h1>
          <p className="mt-6 max-w-2xl mx-auto text-lg sm:text-xl text-gray-500 leading-relaxed">
            Tek Klinika Preventiva, ju jeni familje, kujdes dhe histori. Me Dr. Nexhbedin Sadiki, përjetoni një standard të ri të mjekësisë familjare ku secilit pacient i kushtohet koha dhe vëmendja e duhur.
          </p>
          
          <div className="mt-10 flex flex-col sm:flex-row justify-center gap-4">
            <div className="rounded-md shadow">
              <a
                href="#contact"
                onClick={(e) => scrollToSection(e, 'contact')}
                className="w-full flex items-center justify-center px-8 py-3 border border-transparent text-base font-medium rounded-full text-white bg-medical-600 hover:bg-medical-700 md:py-4 md:text-lg transition-all hover:shadow-lg hover:-translate-y-0.5"
              >
                Kontakto Tani
                <ChevronRight className="ml-2 w-5 h-5" />
              </a>
            </div>
            <div>
              <a
                href="#services"
                onClick={(e) => scrollToSection(e, 'services')}
                className="w-full flex items-center justify-center px-8 py-3 border border-transparent text-base font-medium rounded-full text-medical-700 bg-white hover:bg-gray-50 border-medical-200 md:py-4 md:text-lg transition-all hover:shadow-md"
              >
                Shërbimet Tona
              </a>
            </div>
          </div>
          
          <div className="mt-12 flex flex-wrap justify-center items-center gap-x-8 gap-y-4 text-gray-500 text-sm font-medium">
             <div className="flex items-center">
                <Heart className="w-4 h-4 text-red-500 mr-2 fill-current" />
                <span>Kujdes Familjar</span>
             </div>
             <div className="hidden sm:block w-1.5 h-1.5 bg-gray-300 rounded-full"></div>
             <div>Laborator Modern</div>
             <div className="hidden sm:block w-1.5 h-1.5 bg-gray-300 rounded-full"></div>
             <div>Rezultate të Sakta</div>
          </div>
        </div>
      </div>
      
      {/* Decorative background elements to replace the image */}
      <div className="absolute top-0 left-0 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-medical-200/30 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute bottom-0 right-0 translate-x-1/2 translate-y-1/2 w-96 h-96 bg-accent-200/30 rounded-full blur-3xl pointer-events-none"></div>
    </div>
  );
};

export default Hero;