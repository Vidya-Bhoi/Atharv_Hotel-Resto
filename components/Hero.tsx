
import React from 'react';
import { HOTEL_INFO } from '../constants';

interface HeroProps {
  onExploreMenu: () => void;
}

const Hero: React.FC<HeroProps> = ({ onExploreMenu }) => {
  return (
    <section className="relative h-[90vh] flex items-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div 
        className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat transition-transform duration-1000 scale-105"
        style={{ backgroundImage: "url('https://images.unsplash.com/photo-1534604973900-c41ab4c94f7b?auto=format&fit=crop&q=80&w=1920')" }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-blue-900/80 to-transparent"></div>
      </div>

      <div className="container mx-auto px-6 relative z-10 text-white">
        <div className="max-w-2xl space-y-8 animate-fade-in-up">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-blue-600/30 border border-blue-400/30 rounded-full text-sm font-bold tracking-widest uppercase">
            <span className="w-2 h-2 bg-blue-400 rounded-full animate-pulse"></span>
            Now Serving in Asu, Phaltan
          </div>
          <h1 className="text-6xl md:text-8xl font-serif font-bold leading-tight">
            The King of <br />
            <span className="text-blue-400">Fresh RiverFood</span>
          </h1>
          <p className="text-xl md:text-2xl text-blue-100 font-light max-w-lg">
            Experience authentic flavors and the freshest catch prepared with traditional Satara recipes.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 pt-4">
            <button 
              onClick={onExploreMenu}
              className="bg-white text-blue-900 px-8 py-4 rounded-full font-bold text-lg hover:bg-blue-50 transition-all shadow-xl flex items-center justify-center gap-2"
            >
              Explore Menu <i className="fa-solid fa-arrow-right"></i>
            </button>
            <div className="flex items-center gap-4 px-6 py-4">
              <div className="flex -space-x-2">
                {[1,2,3,4].map(i => (
                  <img key={i} src={`https://picsum.photos/40/40?random=${i}`} className="w-10 h-10 rounded-full border-2 border-blue-900" alt="Customer" />
                ))}
              </div>
              <div className="text-sm">
                <div className="font-bold">4.8/5 Rating</div>
                <div className="text-blue-200">from 500+ happy diners</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Floating Badge */}
      <div className="hidden lg:block absolute bottom-12 right-12 z-20 animate-bounce">
        <div className="bg-white p-6 rounded-2xl shadow-2xl flex items-center gap-4">
          <div className="bg-yellow-400 p-3 rounded-full text-white text-xl">
            <i className="fa-solid fa-award"></i>
          </div>
          <div>
            <div className="font-bold text-slate-800">Specialty Fish Thali</div>
            <div className="text-sm text-slate-500">Our Best Seller</div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
