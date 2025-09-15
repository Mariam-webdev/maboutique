import React, { useState, useEffect } from 'react';
import { 
  Users, 
  Package, 
  ShoppingCart, 
  MessageSquare, 
  TrendingUp, 
  DollarSign,
  Eye,
  BarChart3,
  Percent,
  Clock,
  CheckCircle
} from 'lucide-react';
import { getUserStats } from '../../data/api';
import { getProducts } from '../../data/api';
import { getOrderStats } from '../../data/api';

interface DashboardStats {
  totalUsers: number;
  totalProducts: number;
  totalOrders: number;
  unreadMessages: number;
  totalRevenue: number;
  monthlyGrowth: number;
  // Nouvelles statistiques
  totalAdmins: number;
  totalClients: number;
  newUsersThisMonth: number;
  recentUsers: number;
  pendingOrders: number;
  completedOrders: number;
  cancelledOrders: number;
  recentOrders: number;
}

const AdminDashboard: React.FC = () => {
  const [stats, setStats] = useState<DashboardStats>({
    totalUsers: 0,
    totalProducts: 0,
    totalOrders: 0,
    unreadMessages: 0,
    totalRevenue: 0,
    monthlyGrowth: 0,
    // Nouvelles statistiques
    totalAdmins: 0,
    totalClients: 0,
    newUsersThisMonth: 0,
    recentUsers: 0,
    pendingOrders: 0,
    completedOrders: 0,
    cancelledOrders: 0,
    recentOrders: 0
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        // Récupérer les statistiques utilisateurs
        const userStats = await getUserStats();
        
        // Récupérer les produits
        const products = await getProducts();
        
        // Récupérer les statistiques des commandes
        const orderStats = await getOrderStats();
        
        // Mettre à jour les statistiques
        setStats({
          totalUsers: userStats.totalUsers,
          totalProducts: products.length,
          totalOrders: orderStats.stats.totalOrders,
          unreadMessages: userStats.totalUsers, // Pour l'instant, valeur simulée
          totalRevenue: orderStats.stats.totalRevenue,
          monthlyGrowth: 12.5, // Pour l'instant, valeur simulée
          // Nouvelles statistiques utilisateurs
          totalAdmins: userStats.totalAdmins || 0,
          totalClients: userStats.totalClients || 0,
          newUsersThisMonth: userStats.newThisMonth || 0,
          recentUsers: userStats.recentUsers || 0,
          // Nouvelles statistiques commandes
          pendingOrders: orderStats.stats.ordersByStatus?.pending || 0,
          completedOrders: orderStats.stats.ordersByStatus?.completed || 0,
          cancelledOrders: orderStats.stats.ordersByStatus?.cancelled || 0,
          recentOrders: orderStats.stats.recentOrders || 0
        });
      } catch (error) {
        console.error('Erreur lors de la récupération des données du tableau de bord:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchDashboardData();
  }, []);

  const StatCard: React.FC<{
    title: string;
    value: string | number;
    icon: React.ReactNode;
    color: string;
    growth?: number;
  }> = ({ title, value, icon, color, growth }) => (
    <div className="bg-white p-6 rounded-xl shadow-md border-l-4" style={{ borderLeftColor: color }}>
      <div className="flex items-center justify-between">
        <div>
          <p className="text-gray-600 text-sm font-medium">{title}</p>
          <p className="text-2xl font-bold text-gray-800 mt-1">{value}</p>
          {growth !== undefined && (
            <div className="flex items-center mt-2">
              <TrendingUp className="h-4 w-4 text-green-500 mr-1" />
              <span className="text-green-500 text-sm font-medium">+{growth}%</span>
              <span className="text-gray-500 text-sm ml-1">ce mois</span>
            </div>
          )}
        </div>
        <div className="p-3 rounded-full" style={{ backgroundColor: `${color}20` }}>
          {React.cloneElement(icon as React.ReactElement, { 
            className: 'h-6 w-6',
            style: { color }
          })}
        </div>
      </div>
    </div>
  );

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-pink-300"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-800">Tableau de Bord Admin</h1>
          <p className="text-gray-600 mt-2">Vue d'ensemble de votre boutique en ligne</p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <StatCard
            title="Utilisateurs Totaux"
            value={stats.totalUsers}
            icon={<Users />}
            color="#8B5CF6"
          />
          <StatCard
            title="Produits"
            value={stats.totalProducts}
            icon={<Package />}
            color="#EC4899"
          />
          <StatCard
            title="Commandes"
            value={stats.totalOrders}
            icon={<ShoppingCart />}
            color="#10B981"
          />
          <StatCard
            title="Messages Non Lus"
            value={stats.unreadMessages}
            icon={<MessageSquare />}
            color="#F59E0B"
          />
        </div>

        {/* Nouvelles cartes de statistiques */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <StatCard
            title="Administrateurs"
            value={stats.totalAdmins}
            icon={<CheckCircle />}
            color="#8B5CF6"
          />
          <StatCard
            title="Clients"
            value={stats.totalClients}
            icon={<Users />}
            color="#3B82F6"
          />
          <StatCard
            title="Nouveaux Ce Mois"
            value={stats.newUsersThisMonth}
            icon={<TrendingUp />}
            color="#10B981"
          />
          <StatCard
            title="Utilisateurs Récents"
            value={stats.recentUsers}
            icon={<Clock />}
            color="#F59E0B"
          />
        </div>

        {/* Statistiques des commandes */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <StatCard
            title="Commandes En Attente"
            value={stats.pendingOrders}
            icon={<Clock />}
            color="#F59E0B"
          />
          <StatCard
            title="Commandes Complétées"
            value={stats.completedOrders}
            icon={<CheckCircle />}
            color="#10B981"
          />
          <StatCard
            title="Commandes Annulées"
            value={stats.cancelledOrders}
            icon={<MessageSquare />}
            color="#EF4444"
          />
          <StatCard
            title="Commandes Récentes"
            value={stats.recentOrders}
            icon={<BarChart3 />}
            color="#8B5CF6"
          />
        </div>

        {/* Revenue Card */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
          <div className="lg:col-span-2">
            <StatCard
              title="Revenus Totaux"
              value={`${stats.totalRevenue.toLocaleString('fr-FR')} GNF`}
              icon={<DollarSign />}
              color="#06B6D4"
              growth={stats.monthlyGrowth}
            />
          </div>
          <div className="bg-white p-6 rounded-xl shadow-md">
            <h3 className="text-lg font-semibold text-gray-800 mb-4">Actions Rapides</h3>
            <div className="space-y-3">
              <button className="w-full bg-pink-300 text-white py-2 px-4 rounded-lg hover:bg-pink-400 transition-colors text-sm">
                Ajouter un Produit
              </button>
              <button className="w-full bg-purple-600 text-white py-2 px-4 rounded-lg hover:bg-purple-700 transition-colors text-sm">
                Voir les Commandes
              </button>
              <button className="w-full bg-yellow-500 text-white py-2 px-4 rounded-lg hover:bg-yellow-600 transition-colors text-sm">
                Messages Contact
              </button>
            </div>
          </div>
        </div>

        {/* Recent Activity */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Recent Orders */}
          <div className="bg-white p-6 rounded-xl shadow-md">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-gray-800">Commandes Récentes</h3>
              <Eye className="h-5 w-5 text-gray-400" />
            </div>
            <div className="space-y-3">
              {[1, 2, 3].map((_, index) => (
                <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <div>
                    <p className="font-medium text-gray-800">Commande #000{index + 1}</p>
                    <p className="text-sm text-gray-600">Il y a {index + 1} heure{index > 0 ? 's' : ''}</p>
                  </div>
                  <div className="text-right">
                    <p className="font-semibold text-green-600">{(45000 + index * 15000).toLocaleString('fr-FR')} GNF</p>
                    <span className="inline-block px-2 py-1 text-xs rounded-full bg-green-100 text-green-800">
                      Confirmée
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Popular Products */}
          <div className="bg-white p-6 rounded-xl shadow-md">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-gray-800">Produits Populaires</h3>
              <BarChart3 className="h-5 w-5 text-gray-400" />
            </div>
            <div className="space-y-3">
              {['Robe Fleurie Élégante', 'Voile Satin Premium', 'Robe de Soirée'].map((product, index) => (
                <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <div>
                    <p className="font-medium text-gray-800">{product}</p>
                    <p className="text-sm text-gray-600">{25 - index * 5} ventes ce mois</p>
                  </div>
                  <div className="w-16 bg-gray-200 rounded-full h-2">
                    <div 
                      className="bg-pink-300 h-2 rounded-full" 
                      style={{ width: `${100 - index * 20}%` }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;