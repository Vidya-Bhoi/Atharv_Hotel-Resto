
import React, { useState } from 'react';
import { MENU_ITEMS } from '../constants';

const Menu: React.FC = () => {
  const [filter, setFilter] = useState<'All' | 'Fry' | 'Curry' | 'Thali' | 'Starter'>('All');

  const categories = ['All', 'Fry', 'Curry', 'Thali', 'Masala-Macchi'];
  const filteredItems = filter === 'All' ? MENU_ITEMS : MENU_ITEMS.filter(item => item.category === filter);

  return (
    <section className="py-20 bg-slate-50 min-h-screen">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-5xl font-serif text-slate-900">Our Coastal Treasures</h2>
          <p className="text-slate-600 max-w-xl mx-auto">From the depths of the Ocean and the heart of local rivers, we bring you the finest selection of fish prepared by experts.</p>
          
          <div className="flex flex-wrap justify-center gap-2 pt-6">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setFilter(cat as any)}
                className={`px-6 py-2 rounded-full font-semibold transition-all ${
                  filter === cat 
                    ? 'bg-blue-700 text-white shadow-lg' 
                    : 'bg-white text-slate-600 hover:bg-slate-200'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredItems.map((item) => (
            <div 
              key={item.id} 
              className="bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-2xl transition-all duration-300 group"
            >
              <div className="relative h-64 overflow-hidden">
                <img 
                  src={item.image} 
                  alt={item.name} 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute top-4 left-4">
                  <span className="bg-white/90 backdrop-blur px-3 py-1 rounded-full text-xs font-bold text-blue-800 uppercase tracking-widest shadow-sm">
                    {item.category}
                  </span>
                </div>
              </div>
              <div className="p-6 space-y-3">
                <div className="flex justify-between items-start">
                  <h3 className="text-xl font-bold text-slate-800">{item.name}</h3>
                  <span className="text-xl font-bold text-blue-700">{item.price}</span>
                </div>
                <p className="text-slate-500 text-sm leading-relaxed">{item.description}</p>
                <div className="pt-4 flex justify-between items-center">
                  <div className="flex text-yellow-400 text-xs">
                    <i className="fa-solid fa-star"></i>
                    <i className="fa-solid fa-star"></i>
                    <i className="fa-solid fa-star"></i>
                    <i className="fa-solid fa-star"></i>
                    <i className="fa-solid fa-star"></i>
                  </div>
                  <button className="text-blue-600 font-bold text-sm hover:underline flex items-center gap-1">
                    Order Now <i className="fa-solid fa-circle-plus"></i>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Menu;
