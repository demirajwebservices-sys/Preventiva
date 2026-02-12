import React from 'react';
import { Clock, UserCheck, Activity, Award, ArrowRight } from 'lucide-react';

const About: React.FC = () => {
  const scrollToSection = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="about" className="py-20 bg-white overflow-hidden scroll-mt-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="lg:grid lg:grid-cols-2 lg:gap-16 items-center">
          
          <div className="relative mb-12 lg:mb-0">
            <div className="absolute -top-4 -left-4 w-72 h-72 bg-medical-100 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob"></div>
            <div className="absolute -bottom-8 -right-4 w-72 h-72 bg-accent-100 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob animation-delay-2000"></div>
            
            <div className="relative rounded-2xl overflow-hidden shadow-2xl border-4 border-white max-w-md mx-auto lg:max-w-none">
               <img 
                  src="https://picsum.photos/seed/docportrait/600/700" 
                  alt="Dr. Nexhbedin Sadiki" 
                  className="object-cover w-full h-full transform hover:scale-105 transition duration-500"
               />
               <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-6">
                  <h3 className="text-white text-xl font-bold">Dr. Nexhbedin Sadiki</h3>
                  <p className="text-gray-200">Mjek Familjar</p>
               </div>
            </div>
          </div>

          <div className="mt-10 lg:mt-0">
            <div className="flex items-center space-x-2 text-medical-600 font-semibold mb-4">
               <Award className="w-5 h-5" />
               <span className="uppercase tracking-wide text-sm">Eksperiencë & Përkushtim</span>
            </div>
            
            <h2 className="text-3xl font-extrabold text-gray-900 sm:text-4xl mb-6">
              Mbi 30 Vite Përvojë në Shërbim të Shëndetit Tuaj
            </h2>
            
            <p className="text-lg text-gray-600 mb-8 leading-relaxed">
              Për 22 vite në zemër të Prishtinës, Klinika Preventiva ka qenë simbol i besimit. Dr. Nexhbedin Sadiki nuk është thjesht një mjek; ai është një partner në rrugëtimin tuaj shëndetësor.
            </p>

            <div className="space-y-8">
              <div className="flex items-start">
                <div className="flex-shrink-0">
                  <div className="flex items-center justify-center h-12 w-12 rounded-xl bg-medical-100 text-medical-600">
                    <Clock className="w-6 h-6" />
                  </div>
                </div>
                <div className="ml-4">
                  <h3 className="text-lg leading-6 font-bold text-gray-900">Rregulli i 30 Minutave</h3>
                  <p className="mt-2 text-base text-gray-500">
                    Ne besojmë në kualitet, jo kuantitet. Dr. Sadiki i kushton mesatarisht 30 minuta secilit pacient për të dëgjuar, analizuar dhe këshilluar me kujdes maksimal.
                  </p>
                </div>
              </div>

              <div className="flex items-start">
                <div className="flex-shrink-0">
                  <div className="flex items-center justify-center h-12 w-12 rounded-xl bg-medical-100 text-medical-600">
                    <UserCheck className="w-6 h-6" />
                  </div>
                </div>
                <div className="ml-4">
                  <h3 className="text-lg leading-6 font-bold text-gray-900">Qasje Personale</h3>
                  <p className="mt-2 text-base text-gray-500">
                    Pacienti për ne është histori dhe familje. Ne ndërtojmë raporte afatgjate duke ofruar një ambient të ngrohtë dhe mikpritës.
                  </p>
                </div>
              </div>

               <div className="flex items-start">
                <div className="flex-shrink-0">
                  <div className="flex items-center justify-center h-12 w-12 rounded-xl bg-medical-100 text-medical-600">
                    <Activity className="w-6 h-6" />
                  </div>
                </div>
                <div className="ml-4">
                  <h3 className="text-lg leading-6 font-bold text-gray-900">Diagnostifikim Gjithëpërfshirës</h3>
                  <p className="mt-2 text-base text-gray-500">
                    Duke kombinuar vizitën mjekësore me analizat e avancuara laboratorike hematologjike dhe biokimike në një vend.
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-10">
              <a 
                href="#services" 
                onClick={(e) => scrollToSection(e, 'services')}
                className="inline-flex items-center text-medical-600 font-semibold hover:text-medical-800 transition-colors"
              >
                Shiko Shërbimet Tona
                <ArrowRight className="ml-2 w-5 h-5" />
              </a>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default About;