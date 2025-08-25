export interface Product {
  id: number;
  name: string;
  price: number;
  image: string;
  category: 'robes' | 'voiles';
  colors: string[];
  sizes: string[];
  description: string;
  featured?: boolean;
}

export interface CartItem {
  product: Product;
  quantity: number;
  selectedColor: string;
  selectedSize: string;
}

export interface User {
  id: number;
  email: string;
  firstName: string;
  lastName: string;
}

export interface ContactForm {
  name: string;
  email: string;
  message: string;
}

export interface AuthForm {
  email: string;
  password: string;
  firstName?: string;
  lastName?: string;
}