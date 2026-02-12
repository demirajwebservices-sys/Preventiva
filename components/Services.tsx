import React from 'react';
import { Microscope, Stethoscope, Activity, FileHeart, Syringe, TestTube2, CalendarCheck } from 'lucide-react';
import { ServiceItem } from '../types';

const Services: React.FC = () => {
  const scrollToSection = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const services: ServiceItem[] = [
    {
      title: "Mjekësi Familjare",
      description: "Vizita të detajuara mjekësore për të gjitha grupmoshat, monitorim i sëmundjeve kronike dhe këshillim preventiv.",
      icon: <Stethoscope className="w-8 h-8 text-white" />
    },
    {
      title: "Laborator Hematologjik",
      description: "Analiza të gjakut për diagnostifikimin e anemive, infeksioneve dhe çrregullimeve të tjera të gjakut.",
      icon: <Microscope className="w-8 h-8 text-white" />
    },
    {
      title: "Laborator Biokimik",
      description: "Analiza të funksionit të mëlçisë, veshkave, yndyrnave, sheqerit dhe parametrave të tjerë metabolikë.",
      icon: <TestTube2 className="w-8 h-8 text-white" />
    },
    {
      title: "Check-up Vjetor",
      description: "Kontrolle periodike parandaluese për të siguruar që shëndeti juaj është në gjendje optimale.",
      icon: <Activity className="w-8 h-8 text-white" />
    },
    {
      title: "Këshillim Shëndetësor",
      description: "Plane të personalizuara për stilin e jetesës, ushqyerjen dhe parandalimin e sëmundjeve.",
      icon: <FileHeart className="w-8 h-8 text-white" />
    },
    {
      title: "Aplikim i Terapisë",
      description: "Dhënia e injeksioneve, infuzioneve dhe trajtimeve tjera ambulatore me profesionalizëm.",
      icon: <Syringe className="w-8 h-8 text-white" />
    }
  ];

  return (
    <section id="services" className="py-20 bg-slate-50 scroll-mt-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-base text-medical-600 font-semibold tracking-wide uppercase">Çfarë Ofrojmë</h2>
          <p className="mt-2 text-3xl leading-8 font-extrabold tracking-tight text-gray-900 sm:text-4xl">
            Shërbime Mjekësore të Integruara
          </p>
          <p className="mt-4 max-w-2xl text-xl text-gray-500 mx-auto">
            Gjithçka që ju nevojitet për shëndetin tuaj dhe të familjes suaj në një vend, me standarde të larta profesionale.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {services.map((service, index) => (
            <div 
              key={index} 
              className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition-shadow duration-300 border-t-4 border-medical-500 group"
            >
              <div className="p-8">
                <div className="flex items-center justify-center h-16 w-16 rounded-full bg-medical-500 group-hover:bg-medical-600 transition-colors mb-6 mx-auto shadow-lg shadow-medical-500/30">
                  {service.icon}
                </div>
                <h3 className="text-xl font-bold text-gray-900 text-center mb-3 group-hover:text-medical-600 transition-colors">
                  {service.title}
                </h3>
                <p className="text-gray-600 text-center leading-relaxed">
                  {service.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center">
          <a 
            href="#contact"
            onClick={(e) => scrollToSection(e, 'contact')}
            className="inline-flex items-center justify-center px-8 py-3 border border-transparent text-base font-medium rounded-full text-white bg-medical-600 hover:bg-medical-700 md:text-lg transition shadow-md"
          >
            <CalendarCheck className="w-5 h-5 mr-2" />
            Cakto Termin për Këto Shërbime
          </a>
        </div>
      </div>
    </section>
  );
};

export default Services;