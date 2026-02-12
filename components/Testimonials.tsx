import React from 'react';
import { Star, Quote } from 'lucide-react';
import { Review } from '../types';

const Testimonials: React.FC = () => {
  const reviews: Review[] = [
    {
      id: '1',
      author: 'Diedon Rama',
      rating: 5,
      text: 'Very professional staff.',
      date: 'Një vit më parë'
    },
    {
      id: '2',
      author: 'Saranda Sadiki',
      rating: 5,
      text: 'Shërbim i shkëlqyer dhe shumë korrektësi. Doktori është shumë i përkushtuar.',
      date: 'Një vit më parë'
    },
    {
      id: '3',
      author: 'Visar Muhaxheri',
      rating: 5,
      text: 'Vendi më i mirë për analiza dhe kontrollë mjekësore. Rekomandim i plotë!',
      date: 'Një vit më parë'
    }
  ];

  return (
    <section id="reviews" className="py-20 bg-medical-900 text-white relative overflow-hidden scroll-mt-28">
      {/* Background patterns */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden opacity-10 pointer-events-none">
        <svg className="absolute top-0 left-0 w-64 h-64 text-white transform -translate-x-1/2 -translate-y-1/2" fill="currentColor" viewBox="0 0 100 100">
           <circle cx="50" cy="50" r="50" />
        </svg>
        <svg className="absolute bottom-0 right-0 w-96 h-96 text-white transform translate-x-1/3 translate-y-1/3" fill="currentColor" viewBox="0 0 100 100">
           <circle cx="50" cy="50" r="50" />
        </svg>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <div className="flex justify-center mb-4">
             <div className="flex space-x-1">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-8 h-8 text-yellow-400 fill-current" />
                ))}
             </div>
          </div>
          <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl">
            Fjalët e Pacientëve Tanë
          </h2>
          <p className="mt-4 text-xl text-medical-200">
            Vlerësimi mesatar 5.0 nga 7 recensione në Google
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {reviews.map((review) => (
            <div key={review.id} className="bg-white/10 backdrop-blur-sm rounded-xl p-8 border border-white/10 hover:bg-white/15 transition duration-300">
              <Quote className="w-10 h-10 text-medical-300 mb-4 opacity-50" />
              <p className="text-lg text-gray-100 italic mb-6 min-h-[80px]">
                "{review.text}"
              </p>
              <div className="flex items-center justify-between border-t border-white/20 pt-4">
                <div>
                    <p className="font-semibold text-white">{review.author}</p>
                    <p className="text-sm text-medical-300">{review.date}</p>
                </div>
                <div className="flex text-yellow-400">
                   {[...Array(review.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-current" />
                   ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;