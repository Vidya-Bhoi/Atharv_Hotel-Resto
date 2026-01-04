
export interface MenuItem {
  id: number;
  name: string;
  description: string;
  price: string;
  category: 'Fry' | 'Rassa' | 'Thali' | 'Masala';
  image: string;
}

export interface GalleryImage {
  id: number;
  url: string;
  caption: string;
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
}
