import React from 'react';
import { MapPin, Phone, Clock, Navigation, Map } from 'lucide-react';

const Contact: React.FC = () => {
  return (
    <section id="contact" className="py-16 bg-white scroll-mt-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="lg:grid lg:grid-cols-2 lg:gap-8 bg-white shadow-xl rounded-2xl overflow-hidden border border-gray-100">
          
          {/* Info Side */}
          <div className="p-8 lg:p-12 bg-medical-50">
            <h2 className="text-3xl font-bold text-gray-900 mb-8">Na Kontaktoni</h2>
            
            <div className="space-y-8">
              <div className="flex items-start">
                <MapPin className="w-6 h-6 text-medical-600 mt-1 flex-shrink-0" />
                <div className="ml-4">
                  <h3 className="text-lg font-medium text-gray-900">Adresa</h3>
                  <p className="text-gray-600">Rr. 218 Bajram Bahtiri<br />Prishtinë, 10000</p>
                  <a 
                    href="https://www.google.com/maps/place/PREVENTIVA+-+Laborator+Hematologjik+-+Biokimik+dhe+Mjek%C3%ABsi+Familjare/@42.6738913,21.1831885,17z/data=!3m1!4b1!4m6!3m5!1s0x13549ee149d59247:0x5e3532479e784535!8m2!3d42.6738913!4d21.1857634!16s%2Fg%2F11g6ctj05d?entry=ttu" 
                    target="_blank" 
                    rel="noreferrer"
                    className="inline-flex items-center mt-2 text-sm text-medical-600 hover:text-medical-800 font-medium"
                  >
                    <Navigation className="w-4 h-4 mr-1" />
                    Hap në Hartë
                  </a>
                </div>
              </div>

              <div className="flex items-start">
                <Phone className="w-6 h-6 text-medical-600 mt-1 flex-shrink-0" />
                <div className="ml-4">
                  <h3 className="text-lg font-medium text-gray-900">Numri i Telefonit</h3>
                  <p className="text-gray-600">+383 44 967 967</p>
                  <p className="text-sm text-gray-500 mt-1">Në dispozicion për viber/whatsapp</p>
                </div>
              </div>

              <div className="flex items-start">
                <Clock className="w-6 h-6 text-medical-600 mt-1 flex-shrink-0" />
                <div className="ml-4">
                  <h3 className="text-lg font-medium text-gray-900">Orari i Punës</h3>
                  <ul className="text-gray-600 space-y-1">
                    <li className="flex justify-between w-48"><span className="font-medium">E Hënë - E Premte:</span> 08:00 - 19:00</li>
                    <li className="flex justify-between w-48"><span className="font-medium">E Shtunë:</span> 08:00 - 15:00</li>
                    <li className="flex justify-between w-48"><span className="font-medium">E Diel:</span> Mbyllur</li>
                  </ul>
                </div>
              </div>
            </div>

            <div className="mt-10">
               <a href="tel:+38344967967" className="block w-full text-center bg-medical-600 text-white px-6 py-4 rounded-lg font-bold text-lg hover:bg-medical-700 transition shadow-lg">
                  Rezervo Termin Tani
               </a>
            </div>
          </div>

          {/* Map Placeholder Side (Replaces Iframe to prevent connection errors) */}
          <div className="relative h-96 lg:h-full min-h-[400px] bg-slate-200 flex items-center justify-center overflow-hidden group">
             {/* Abstract Map Background Pattern */}
             <div className="absolute inset-0 opacity-20 pointer-events-none" 
                  style={{
                    backgroundImage: 'radial-gradient(circle, #0ea5e9 1px, transparent 1px)',
                    backgroundSize: '20px 20px'
                  }}>
             </div>
             
             <div className="text-center p-8 z-10">
                <div className="mx-auto w-16 h-16 bg-white rounded-full flex items-center justify-center shadow-lg mb-4 text-medical-600">
                  <MapPin className="w-8 h-8" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">Na gjeni lehtësisht</h3>
                <p className="text-gray-600 mb-6 max-w-xs mx-auto">
                  Jemi në Rr. 218 Bajram Bahtiri. Klikoni butonin më poshtë për të hapur lokacionin e saktë në Google Maps.
                </p>
                <a 
                   href="https://www.google.com/maps/place/PREVENTIVA+-+Laborator+Hematologjik+-+Biokimik+dhe+Mjek%C3%ABsi+Familjare/@42.6738913,21.1831885,17z/data=!3m1!4b1!4m6!3m5!1s0x13549ee149d59247:0x5e3532479e784535!8m2!3d42.6738913!4d21.1857634!16s%2Fg%2F11g6ctj05d?entry=ttu"
                   target="_blank"
                   rel="noreferrer"
                   className="inline-flex items-center px-6 py-3 border border-transparent text-base font-medium rounded-full shadow-sm text-white bg-medical-600 hover:bg-medical-700 transition-colors"
                >
                  <Map className="w-5 h-5 mr-2" />
                  Hap në Google Maps
                </a>
             </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;