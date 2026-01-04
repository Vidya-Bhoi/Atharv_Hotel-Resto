
import React, { useState } from 'react';
import { GALLERY_IMAGES } from '../constants';

const Gallery: React.FC = () => {
  const [selectedImg, setSelectedImg] = useState<string | null>(null);

  return (
    <section className="py-20 bg-white min-h-screen">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-5xl font-serif text-slate-900">Visual Delights</h2>
          <p className="text-slate-600">Explore the ambiance and culinary artistry of Atharv Hotel.</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {GALLERY_IMAGES.map((img) => (
            <div 
              key={img.id}
              className="relative aspect-square overflow-hidden rounded-xl cursor-pointer group shadow-lg"
              onClick={() => setSelectedImg(img.url)}
            >
              <img 
                src={img.url} 
                alt={img.caption} 
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-all duration-300 flex items-center justify-center">
                <div className="opacity-0 group-hover:opacity-100 text-white text-center p-4 transform translate-y-4 group-hover:translate-y-0 transition-all">
                  <p className="font-serif text-xl mb-2">{img.caption}</p>
                  <div className="w-10 h-1 border-t-2 border-blue-400 mx-auto"></div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      {selectedImg && (
        <div 
          className="fixed inset-0 z-[100] bg-black/90 flex items-center justify-center p-4 cursor-pointer"
          onClick={() => setSelectedImg(null)}
        >
          <button className="absolute top-6 right-6 text-white text-4xl">
            <i className="fa-solid fa-xmark"></i>
          </button>
          <img 
            src={selectedImg} 
            alt="Enlarged" 
            className="max-w-full max-h-[90vh] object-contain rounded-lg animate-zoom-in"
          />
        </div>
      )}
    </section>
  );
};

export default Gallery;
