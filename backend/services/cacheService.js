import { redisClient } from '../config/db.js';

// Durées de cache en secondes
const CACHE_DURATION = {
  PRODUCTS: 300,     // 5 minutes
  USER_SESSION: 3600, // 1 heure
  CART: 1800,        // 30 minutes
  POPULAR: 1800      // 30 minutes
};

class CacheService {
  
  // 🔴 Mettre en cache
  async set(key, value, duration = 300) {
    try {
      const serializedValue = JSON.stringify(value);
      await redisClient.setEx(key, duration, serializedValue);
      console.log(`✅ Cache SET: ${key}`);
    } catch (error) {
      console.error('❌ Erreur cache SET:', error);
    }
  }

  // 🔴 Récupérer du cache
  async get(key) {
    try {
      const value = await redisClient.get(key);
      if (value) {
        console.log(`✅ Cache HIT: ${key}`);
        return JSON.parse(value);
      }
      console.log(`❌ Cache MISS: ${key}`);
      return null;
    } catch (error) {
      console.error('❌ Erreur cache GET:', error);
      return null;
    }
  }

  // 🔴 Supprimer du cache
  async del(key) {
    try {
      await redisClient.del(key);
      console.log(`✅ Cache DELETE: ${key}`);
    } catch (error) {
      console.error('❌ Erreur cache DELETE:', error);
    }
  }

  // 🔴 Supprimer plusieurs clés avec pattern
  async delPattern(pattern) {
    try {
      const keys = await redisClient.keys(pattern);
      if (keys.length > 0) {
        await redisClient.del(keys);
        console.log(`✅ Cache DELETE pattern: ${pattern} (${keys.length} keys)`);
      }
    } catch (error) {
      console.error('❌ Erreur cache DELETE pattern:', error);
    }
  }

  // 🛍️ Cache spécifique aux produits
  async cacheProducts(products) {
    await this.set('products:all', products, CACHE_DURATION.PRODUCTS);
  }

  async getCachedProducts() {
    return await this.get('products:all');
  }

  async invalidateProducts() {
    await this.delPattern('products:*');
  }

  // 👤 Cache spécifique aux sessions utilisateur
  async cacheUserSession(userId, sessionData) {
    await this.set(`user:${userId}:session`, sessionData, CACHE_DURATION.USER_SESSION);
  }

  async getUserSession(userId) {
    return await this.get(`user:${userId}:session`);
  }

  async invalidateUserSession(userId) {
    await this.del(`user:${userId}:session`);
  }

  // 🛒 Cache spécifique au panier
  async cacheCart(userId, cartData) {
    await this.set(`cart:${userId}`, cartData, CACHE_DURATION.CART);
  }

  async getCachedCart(userId) {
    return await this.get(`cart:${userId}`);
  }

  async invalidateCart(userId) {
    await this.del(`cart:${userId}`);
  }

  // 📊 Cache des statistiques
  async cacheStats(key, stats) {
    await this.set(`stats:${key}`, stats, CACHE_DURATION.POPULAR);
  }

  async getCachedStats(key) {
    return await this.get(`stats:${key}`);
  }

  // 🔥 Cache des produits populaires
  async cachePopularProducts(products) {
    await this.set('products:popular', products, CACHE_DURATION.POPULAR);
  }

  async getPopularProducts() {
    return await this.get('products:popular');
  }

  // 👥 Cache des utilisateurs (pour les admins)
  async getCachedUsers() {
    return await this.get('users:all');
  }

  async cacheUsers(users) {
    await this.set('users:all', users, 600); // 10 minutes
  }

  async invalidateUsers() {
    await this.del('users:all');
  }

  // 🧹 Nettoyer tout le cache
  async clearAll() {
    try {
      await redisClient.flushAll();
      console.log('✅ Cache entièrement nettoyé');
    } catch (error) {
      console.error('❌ Erreur lors du nettoyage du cache:', error);
    }
  }

  // 📊 Obtenir les infos du cache
  async getInfo() {
    try {
      const info = await redisClient.info('memory');
      return info;
    } catch (error) {
      console.error('❌ Erreur lors de la récupération des infos cache:', error);
      return null;
    }
  }
}

export default new CacheService();