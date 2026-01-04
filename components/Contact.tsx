
import React from 'react';
import { HOTEL_INFO } from '../constants';

const Contact: React.FC = () => {
  return (
    <section className="py-20 bg-white min-h-screen">
      <div className="container mx-auto px-6">
        <div className="flex flex-col lg:flex-row gap-16">
          {/* Address & Info */}
          <div className="lg:w-1/3 space-y-10">
            <div className="space-y-4">
              <h2 className="text-5xl font-serif text-slate-900">Find Us</h2>
              <p className="text-slate-600">We are conveniently located in Asu, making us the perfect stop for travelers and locals alike.</p>
            </div>

            <div className="space-y-8">
              <div className="flex items-start gap-4">
                <div className="bg-blue-100 p-3 rounded-xl text-blue-700">
                  <i className="fa-solid fa-location-dot text-xl"></i>
                </div>
                <div>
                  <h4 className="font-bold text-slate-800">Our Address</h4>
                  <p className="text-slate-600 leading-relaxed">
                    Satara > Phaltan > Asu <br />
                    Pincode: 415523<br/>
                    Near BARAMATI - (Aasu- Songaon - Tavshi Villages) 
                    Mobile No : 7620570982
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="bg-blue-100 p-3 rounded-xl text-blue-700">
                  <i className="fa-solid fa-phone text-xl"></i>
                </div>
                <div>
                  <h4 className="font-bold text-slate-800">Call for Table Booking</h4>
                  <p className="text-slate-600">{HOTEL_INFO.phone}</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="bg-blue-100 p-3 rounded-xl text-blue-700">
                  <i className="fa-solid fa-clock text-xl"></i>
                </div>
                <div>
                  <h4 className="font-bold text-slate-800">Opening Hours</h4>
                  <p className="text-slate-600">Tuesday - Sunday: 11:00 AM - 10:00 PM</p>
                </div>
              </div>
            </div>

            <div className="pt-6">
              <button 
                onClick={() => window.open(`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(HOTEL_INFO.fullAddress)}`, '_blank')}
                className="w-full bg-blue-700 text-white py-4 rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-blue-800 transition-colors shadow-lg"
              >
                <i className="fa-solid fa-diamond-turn-right"></i>
                GET DIRECTIONS
              </button>
            </div>
          </div>

          {/* Map Integration */}
          <div className="lg:w-2/3 h-[600px] rounded-3xl overflow-hidden shadow-2xl relative border-4 border-blue-50">
            <iframe
              src={HOTEL_INFO.mapsUrl}
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Hotel Location Map"
            ></iframe>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
