import React, { createContext, useContext, useReducer, ReactNode } from 'react';
import { CartItem, Product } from '../types';

interface CartState {
  items: CartItem[];
  total: number;
}

interface CartContextType extends CartState {
  addToCart: (product: Product, color: string, size: string, quantity?: number) => void;
  removeFromCart: (productId: number, color: string, size: string) => void;
  updateQuantity: (productId: number, color: string, size: string, quantity: number) => void;
  clearCart: () => void;
  getItemCount: () => number;
}

type CartAction =
  | { type: 'ADD_TO_CART'; payload: { product: Product; color: string; size: string; quantity: number } }
  | { type: 'REMOVE_FROM_CART'; payload: { productId: number; color: string; size: string } }
  | { type: 'UPDATE_QUANTITY'; payload: { productId: number; color: string; size: string; quantity: number } }
  | { type: 'CLEAR_CART' };

const CartContext = createContext<CartContextType | undefined>(undefined);

const cartReducer = (state: CartState, action: CartAction): CartState => {
  switch (action.type) {
    case 'ADD_TO_CART': {
      const { product, color, size, quantity } = action.payload;
      const existingItemIndex = state.items.findIndex(
        item => item.product.id === product.id && 
        item.selectedColor === color && 
        item.selectedSize === size
      );

      if (existingItemIndex >= 0) {
        const updatedItems = [...state.items];
        updatedItems[existingItemIndex].quantity += quantity;
        const total = updatedItems.reduce((sum, item) => sum + (item.product.price * item.quantity), 0);
        return { items: updatedItems, total };
      } else {
        const newItem: CartItem = { product, selectedColor: color, selectedSize: size, quantity };
        const items = [...state.items, newItem];
        const total = items.reduce((sum, item) => sum + (item.product.price * item.quantity), 0);
        return { items, total };
      }
    }

    case 'REMOVE_FROM_CART': {
      const { productId, color, size } = action.payload;
      const items = state.items.filter(
        item => !(item.product.id === productId && 
        item.selectedColor === color && 
        item.selectedSize === size)
      );
      const total = items.reduce((sum, item) => sum + (item.product.price * item.quantity), 0);
      return { items, total };
    }

    case 'UPDATE_QUANTITY': {
      const { productId, color, size, quantity } = action.payload;
      if (quantity <= 0) {
        return cartReducer(state, { type: 'REMOVE_FROM_CART', payload: { productId, color, size } });
      }

      const items = state.items.map(item =>
        item.product.id === productId && 
        item.selectedColor === color && 
        item.selectedSize === size
          ? { ...item, quantity }
          : item
      );
      const total = items.reduce((sum, item) => sum + (item.product.price * item.quantity), 0);
      return { items, total };
    }

    case 'CLEAR_CART':
      return { items: [], total: 0 };

    default:
      return state;
  }
};

export const CartProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [state, dispatch] = useReducer(cartReducer, { items: [], total: 0 });

  const addToCart = (product: Product, color: string, size: string, quantity = 1) => {
    dispatch({ type: 'ADD_TO_CART', payload: { product, color, size, quantity } });
  };

  const removeFromCart = (productId: number, color: string, size: string) => {
    dispatch({ type: 'REMOVE_FROM_CART', payload: { productId, color, size } });
  };

  const updateQuantity = (productId: number, color: string, size: string, quantity: number) => {
    dispatch({ type: 'UPDATE_QUANTITY', payload: { productId, color, size, quantity } });
  };

  const clearCart = () => {
    dispatch({ type: 'CLEAR_CART' });
  };

  const getItemCount = () => {
    return state.items.reduce((count, item) => count + item.quantity, 0);
  };

  return (
    <CartContext.Provider value={{
      ...state,
      addToCart,
      removeFromCart,
      updateQuantity,
      clearCart,
      getItemCount
    }}>
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (context === undefined) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};