
export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  category: 'Footwear' | 'Tents' | 'Apparel' | 'Accessories';
  image: string;
  rating: number;
  ecoScore: number;
}

export interface CartItem extends Product {
  quantity: number;
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
}
