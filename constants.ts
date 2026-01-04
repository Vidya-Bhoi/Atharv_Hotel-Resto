
import { MenuItem, GalleryImage } from './types';

export const HOTEL_INFO = {
  name: "Atharv Hotel",
  specialty: "Fish & Seafood Specialist",
  address: "Asu, Phaltan, Satara - 415523",
  fullAddress: "Atharv Hotel, Satara-Phaltan Road, Asu, Maharashtra 415523",
  phone: "+91 7620570982",
  phone: "+91 7756805094",
  email: "contact@atharvhotel.com",
  mapsUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15166.45663717544!2d74.5458!3d18.15!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bc30f9a55555555%3A0x123456789abcdef!2sAsu%2C%20Phaltan%2C%20Satara%20415523!5e0!3m2!1sen!2sin!4v1715432109876!5m2!1sen!2sin"
};

export const MENU_ITEMS: MenuItem[] = [
  {
    id: 1,
    name: "Surmai Fry (King Fish)",
    description: "Crispy pan-fried King Fish marinated in authentic Maharashtrian spices.",
    price: "₹150",
    category: "Fry",
    image: "https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: 2,
    name: "Pomfret Tandoori",
    description: "Whole pomfret fish grilled in a clay oven with a smoky yogurt marinade.",
    price: "₹150",
    category: "Masala-Macchi",
    image: "https://images.unsplash.com/photo-1594002494888-44d2dcb79bcd?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: 3,
    name: "Malvani Fish Curry",
    description: "Coconut-based thick gravy with hand-picked coastal spices and fresh catch.",
    price: "₹180",
    category: "Curry",
    image: "https://images.unsplash.com/photo-1626777553733-5c3789cc6476?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: 4,
    name: "Atharv Special Fish Thali",
    description: "Complete meal with 2 types of fish fry, curry, bhakri, rice, and solkadhi.",
    price: "₹150",
    category: "Thali",
    image: "https://images.unsplash.com/photo-1621293954908-d81149c0dd07?auto=format&fit=crop&q=80&w=800"
  },
  
];

export const GALLERY_IMAGES: GalleryImage[] = [
  { id: 1, url: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&q=80&w=1200", caption: "Our Main Dining Area" },
  { id: 2, url: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&q=80&w=1200", caption: "Fresh Catch Preparation" },
  { id: 3, url: "https://images.unsplash.com/photo-1592861956120-e524ca739696?auto=format&fit=crop&q=80&w=1200", caption: "Authentic Kitchen Setup" },
  { id: 4, url: "https://images.unsplash.com/photo-1574484284002-952d92456975?auto=format&fit=crop&q=80&w=1200", caption: "Special Fish Platter" },
  { id: 5, url: "https://images.unsplash.com/photo-1601315379734-225510467bd1?auto=format&fit=crop&q=80&w=1200", caption: "Hotel Exterior Night View" },
  { id: 6, url: "https://images.unsplash.com/photo-1552566626-52f8b828add9?auto=format&fit=crop&q=80&w=1200", caption: "Cozy Corner Seating" }
];
