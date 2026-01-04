
import React, { useState } from 'react';
import { HOTEL_INFO } from '../constants';

interface NavbarProps {
  activePage: string;
  setActivePage: (page: any) => void;
}

const Navbar: React.FC<NavbarProps> = ({ activePage, setActivePage }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navLinks = [
    { id: 'home', label: 'Home' },
    { id: 'menu', label: 'Our Menu' },
    { id: 'gallery', label: 'Gallery' },
    { id: 'location', label: 'Location' },
  ];

  return (
    <nav className="fixed w-full z-50 glass shadow-sm">
      <div className="container mx-auto px-6 py-4 flex justify-between items-center">
        <div 
          className="text-2xl font-serif font-bold text-blue-900 cursor-pointer flex items-center gap-2"
          onClick={() => setActivePage('home')}
        >
          <i className="fa-solid fa-fish-fins"></i>
          {HOTEL_INFO.name}
        </div>

        {/* Desktop Menu */}
        <div className="hidden md:flex space-x-8 items-center">
          {navLinks.map((link) => (
            <button
              key={link.id}
              onClick={() => setActivePage(link.id)}
              className={`text-sm font-semibold uppercase tracking-widest transition-colors ${
                activePage === link.id ? 'text-blue-700' : 'text-slate-600 hover:text-blue-600'
              }`}
            >
              {link.label}
            </button>
          ))}
          <button 
            onClick={() => setActivePage('menu')}
            className="bg-blue-700 text-white px-6 py-2 rounded-full text-sm font-bold hover:bg-blue-800 transition-all shadow-lg hover:shadow-blue-200"
          >
            ORDER NOW
          </button>
        </div>

        {/* Mobile Menu Toggle */}
        <button className="md:hidden text-2xl" onClick={() => setIsMenuOpen(!isMenuOpen)}>
          <i className={`fa-solid ${isMenuOpen ? 'fa-xmark' : 'fa-bars'}`}></i>
        </button>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden bg-white border-t p-6 flex flex-col space-y-4 animate-fade-in-down">
          {navLinks.map((link) => (
            <button
              key={link.id}
              onClick={() => {
                setActivePage(link.id);
                setIsMenuOpen(false);
              }}
              className={`text-left font-bold py-2 ${
                activePage === link.id ? 'text-blue-700' : 'text-slate-600'
              }`}
            >
              {link.label}
            </button>
          ))}
        </div>
      )}
    </nav>
  );
};

export default Navbar;
