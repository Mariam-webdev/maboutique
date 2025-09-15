import { useState, useEffect, useCallback } from 'react';
import { Product } from '../types';
import { getProducts } from '../data/api';

interface UseProductsState {
  products: Product[];
  loading: boolean;
  error: string;
}

export const useProducts = () => {
  const [state, setState] = useState<UseProductsState>({
    products: [],
    loading: true,
    error: ''
  });

  const fetchProducts = useCallback(async () => {
    setState(prev => ({ ...prev, loading: true, error: '' }));
    
    try {
      const products = await getProducts();
      setState({
        products,
        loading: false,
        error: ''
      });
    } catch (error) {
      console.error('Erreur lors du chargement des produits:', error);
      setState(prev => ({
        ...prev,
        loading: false,
        error: 'Erreur lors du chargement des produits'
      }));
    }
  }, []);

  useEffect(() => {
    fetchProducts();
  }, [fetchProducts]);

  const refetch = useCallback(() => {
    fetchProducts();
  }, [fetchProducts]);

  return {
    ...state,
    refetch
  };
};

export const useFeaturedProducts = () => {
  const { products, loading, error, refetch } = useProducts();
  
  const featuredProducts = products.filter(product => product.featured);
  
  return {
    products: featuredProducts,
    loading,
    error,
    refetch
  };
};