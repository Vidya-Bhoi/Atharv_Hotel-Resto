
import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Menu from './components/Menu';
import Gallery from './components/Gallery';
import Contact from './components/Contact';
import ChatBot from './components/ChatBot';
import { HOTEL_INFO } from './constants';

const App: React.FC = () => {
  const [activePage, setActivePage] = useState<'home' | 'menu' | 'gallery' | 'location'>('home');

  // Smooth scroll to top on page change
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [activePage]);

  const renderContent = () => {
    switch (activePage) {
      case 'home':
        return (
          <>
            <Hero onExploreMenu={() => setActivePage('menu')} />
            <section className="py-20 bg-white">
              <div className="container mx-auto px-6">
                <div className="flex flex-col md:flex-row items-center gap-12">
                  <div className="md:w-1/2">
                    <img 
                      src="https://images.unsplash.com/photo-1544124499-58912cbddaad?auto=format&fit=crop&q=80&w=800" 
                      alt="Chef preparing fish" 
                      className="rounded-2xl shadow-2xl hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <div className="md:w-1/2 space-y-6">
                    <h2 className="text-4xl font-serif text-slate-800">Fresh from the River to your Plate</h2>
                    <p className="text-lg text-slate-600 leading-relaxed">
                      At Atharv Hotel, we believe in the purity of taste. Located in the heart of Asu, Phaltan, we source our fish daily to ensure you get the most authentic coastal flavor in every bite. Our secret family recipes have been passed down for generations, bringing you the true essence of Maharashtrian seafood.
                    </p>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="p-4 bg-blue-50 rounded-lg">
                        <span className="block text-2xl font-bold text-blue-700">100%</span>
                        <span className="text-sm text-slate-500">Fresh Catch Daily</span>
                      </div>
                      <div className="p-4 bg-blue-50 rounded-lg">
                        <span className="block text-2xl font-bold text-blue-700">Authentic</span>
                        <span className="text-sm text-slate-500">Spices & Recipes</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </section>
          </>
        );
      case 'menu':
        return <Menu />;
      case 'gallery':
        return <Gallery />;
      case 'location':
        return <Contact />;
      default:
        return <Hero onExploreMenu={() => setActivePage('menu')} />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar activePage={activePage} setActivePage={setActivePage} />
      
      <main className="flex-grow pt-20">
        {renderContent()}
      </main>

      <footer className="bg-slate-900 text-white py-12">
        <div className="container mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-8 text-center md:text-left">
          <div>
            <h3 className="text-2xl font-serif mb-4">{HOTEL_INFO.name}</h3>
            <p className="text-slate-400">The ultimate destination for fish lovers in Satara district. Experience the taste of tradition.</p>
          </div>
          <div>
            <h4 className="font-bold mb-4 uppercase tracking-wider text-sm">Quick Links</h4>
            <ul className="space-y-2 text-slate-400">
              <li><button onClick={() => setActivePage('home')} className="hover:text-blue-400">Home</button></li>
              <li><button onClick={() => setActivePage('menu')} className="hover:text-blue-400">Menu</button></li>
              <li><button onClick={() => setActivePage('gallery')} className="hover:text-blue-400">Gallery</button></li>
              <li><button onClick={() => setActivePage('location')} className="hover:text-blue-400">Location</button></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold mb-4 uppercase tracking-wider text-sm">Find Us</h4>
            <p className="text-slate-400">{HOTEL_INFO.address}</p>
            <p className="text-slate-400">Ph: {HOTEL_INFO.phone}</p>
          </div>
        </div>
        <div className="border-t border-slate-800 mt-10 pt-6 text-center text-slate-500 text-sm">
          &copy; {new Date().getFullYear()} {HOTEL_INFO.name}. All Rights Reserved.
        </div>
      </footer>

      <ChatBot />
    </div>
  );
};

export default App;
