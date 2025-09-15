import React, { useState, useEffect } from 'react';
import { 
  Users, 
  Shield, 
  UserCheck, 
  UserX, 
  Crown, 
  Search, 
  Filter,
  Eye,
  Calendar,
  Mail,
  MoreVertical,
  Trash2
} from 'lucide-react';
import { getAllUsers, getUserStats, promoteToAdmin, demoteFromAdmin, deleteUser } from '../../data/api';
import { useAuth } from '../../contexts/AuthContext';

interface User {
  id: number;
  nom: string;
  prenom: string;
  email: string;
  role: 'admin' | 'client';
  created_at: string;
  updated_at: string;
}

interface UserStats {
  totalUsers: number;
  totalAdmins: number;
  totalClients: number;
  newThisMonth: number;
  recentUsers: number;
}

const UserManagement: React.FC = () => {
  const [users, setUsers] = useState<User[]>([]);
  const [filteredUsers, setFilteredUsers] = useState<User[]>([]);
  const [stats, setStats] = useState<UserStats | null>(null);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [roleFilter, setRoleFilter] = useState<'all' | 'admin' | 'client'>('all');
  const [actionLoading, setActionLoading] = useState<number | null>(null);
  const { user: currentUser } = useAuth();

  // Vérifier les permissions admin
  if (!currentUser || currentUser.role !== 'admin') {
    return (
      <div className="p-6 text-center">
        <h1 className="text-2xl font-bold text-red-600 mb-4">Accès Refusé</h1>
        <p className="text-gray-600">Vous devez être administrateur pour accéder à cette page.</p>
      </div>
    );
  }

  useEffect(() => {
    fetchData();
  }, []);

  useEffect(() => {
    filterUsers();
  }, [users, searchTerm, roleFilter]);

  const fetchData = async () => {
    try {
      setLoading(true);
      const [usersData, statsData] = await Promise.all([
        getAllUsers(),
        getUserStats()
      ]);
      
      setUsers(usersData);
      setStats(statsData);
    } catch (error) {
      console.error('Erreur lors du chargement des données:', error);
      alert('Erreur lors du chargement des utilisateurs');
    } finally {
      setLoading(false);
    }
  };

  const filterUsers = () => {
    let filtered = users;

    // Filtrer par terme de recherche
    if (searchTerm) {
      filtered = filtered.filter(user =>
        user.nom.toLowerCase().includes(searchTerm.toLowerCase()) ||
        user.prenom.toLowerCase().includes(searchTerm.toLowerCase()) ||
        user.email.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    // Filtrer par rôle
    if (roleFilter !== 'all') {
      filtered = filtered.filter(user => user.role === roleFilter);
    }

    setFilteredUsers(filtered);
  };

  const handlePromoteToAdmin = async (userId: number) => {
    if (!window.confirm('Êtes-vous sûr de vouloir promouvoir cet utilisateur en administrateur ?')) {
      return;
    }

    try {
      setActionLoading(userId);
      await promoteToAdmin(userId);
      
      // Mettre à jour localement
      setUsers(users.map(u => 
        u.id === userId ? { ...u, role: 'admin' as const } : u
      ));
      
      alert('Utilisateur promu en administrateur avec succès');
      
      // Recharger les statistiques
      const newStats = await getUserStats();
      setStats(newStats);
    } catch (error: any) {
      alert(`Erreur: ${error.message}`);
    } finally {
      setActionLoading(null);
    }
  };

  const handleDemoteFromAdmin = async (userId: number) => {
    const user = users.find(u => u.id === userId);
    
    if (user && user.id === currentUser?.id) {
      alert('Vous ne pouvez pas vous rétrograder vous-même !');
      return;
    }

    if (!window.confirm('Êtes-vous sûr de vouloir rétrograder cet administrateur en client normal ?')) {
      return;
    }

    try {
      setActionLoading(userId);
      await demoteFromAdmin(userId);
      
      // Mettre à jour localement
      setUsers(users.map(u => 
        u.id === userId ? { ...u, role: 'client' as const } : u
      ));
      
      alert('Administrateur rétrogradé en client avec succès');
      
      // Recharger les statistiques
      const newStats = await getUserStats();
      setStats(newStats);
    } catch (error: any) {
      alert(`Erreur: ${error.message}`);
    } finally {
      setActionLoading(null);
    }
  };

  const handleDeleteUser = async (userId: number, userName: string) => {
    if (!window.confirm(`Êtes-vous sûr de vouloir supprimer l'utilisateur ${userName} ? Cette action est irréversible.`)) {
      return;
    }

    try {
      setActionLoading(userId);
      await deleteUser(userId);
      
      // Mettre à jour localement
      setUsers(users.filter(u => u.id !== userId));
      setFilteredUsers(filteredUsers.filter(u => u.id !== userId));
      
      alert('Utilisateur supprimé avec succès');
      
      // Recharger les statistiques
      const newStats = await getUserStats();
      setStats(newStats);
    } catch (error: any) {
      alert(`Erreur: ${error.message}`);
    } finally {
      setActionLoading(null);
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('fr-FR', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const StatCard: React.FC<{
    title: string;
    value: number;
    icon: React.ReactNode;
    color: string;
  }> = ({ title, value, icon, color }) => (
    <div className="bg-white p-4 rounded-lg shadow-md border-l-4" style={{ borderLeftColor: color }}>
      <div className="flex items-center justify-between">
        <div>
          <p className="text-gray-600 text-sm font-medium">{title}</p>
          <p className="text-2xl font-bold text-gray-800 mt-1">{value}</p>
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
      <div className="flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-600"></div>
      </div>
    );
  }

  return (
    <div className="p-6">
      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-3xl font-bold text-gray-800">Gestion des Utilisateurs</h1>
          <p className="text-gray-600 mt-1">Voir et gérer tous les utilisateurs inscrits</p>
        </div>
        <button
          onClick={fetchData}
          className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 flex items-center space-x-2"
        >
          <Eye className="h-5 w-5" />
          <span>Actualiser</span>
        </button>
      </div>

      {/* Statistics */}
      {stats && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4 mb-6">
          <StatCard
            title="Total Utilisateurs"
            value={stats.totalUsers}
            icon={<Users />}
            color="#8B5CF6"
          />
          <StatCard
            title="Administrateurs"
            value={stats.totalAdmins}
            icon={<Shield />}
            color="#DC2626"
          />
          <StatCard
            title="Clients"
            value={stats.totalClients}
            icon={<UserCheck />}
            color="#059669"
          />
          <StatCard
            title="Nouveaux ce mois"
            value={stats.newThisMonth}
            icon={<Calendar />}
            color="#D97706"
          />
          <StatCard
            title="Récents (7j)"
            value={stats.recentUsers}
            icon={<UserX />}
            color="#7C3AED"
          />
        </div>
      )}

      {/* Filters and Search */}
      <div className="bg-white p-4 rounded-lg shadow-md mb-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {/* Search */}
          <div className="relative">
            <Search className="h-5 w-5 absolute left-3 top-3 text-gray-400" />
            <input
              type="text"
              placeholder="Rechercher par nom, prénom ou email..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-300"
            />
          </div>

          {/* Role Filter */}
          <div className="relative">
            <Filter className="h-5 w-5 absolute left-3 top-3 text-gray-400" />
            <select
              value={roleFilter}
              onChange={(e) => setRoleFilter(e.target.value as 'all' | 'admin' | 'client')}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-300"
            >
              <option value="all">Tous les rôles</option>
              <option value="admin">Administrateurs</option>
              <option value="client">Clients</option>
            </select>
          </div>

          {/* Results count */}
          <div className="flex items-center justify-end">
            <span className="text-gray-600">
              {filteredUsers.length} utilisateur{filteredUsers.length > 1 ? 's' : ''} trouvé{filteredUsers.length > 1 ? 's' : ''}
            </span>
          </div>
        </div>
      </div>

      {/* Users Table */}
      <div className="bg-white rounded-lg shadow-md overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Utilisateur
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Email
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Rôle
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Inscription
                </th>
                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {filteredUsers.map((user) => (
                <tr key={user.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <div className="h-10 w-10 rounded-full bg-purple-100 flex items-center justify-center">
                        <span className="text-purple-600 font-semibold text-sm">
                          {user.prenom.charAt(0)}{user.nom.charAt(0)}
                        </span>
                      </div>
                      <div className="ml-4">
                        <div className="text-sm font-medium text-gray-900">
                          {user.prenom} {user.nom}
                        </div>
                        <div className="text-sm text-gray-500">ID: {user.id}</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <Mail className="h-4 w-4 text-gray-400 mr-2" />
                      <span className="text-sm text-gray-900">{user.email}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                      user.role === 'admin' 
                        ? 'bg-red-100 text-red-800' 
                        : 'bg-green-100 text-green-800'
                    }`}>
                      {user.role === 'admin' ? (
                        <>
                          <Crown className="h-3 w-3 mr-1" />
                          Administrateur
                        </>
                      ) : (
                        <>
                          <UserCheck className="h-3 w-3 mr-1" />
                          Client
                        </>
                      )}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    <div className="flex items-center">
                      <Calendar className="h-4 w-4 mr-2" />
                      {formatDate(user.created_at)}
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                    <div className="flex justify-end space-x-2">
                      {user.role === 'client' ? (
                        <button
                          onClick={() => handlePromoteToAdmin(user.id)}
                          disabled={actionLoading === user.id}
                          className="bg-blue-600 text-white px-3 py-1 rounded hover:bg-blue-700 disabled:opacity-50 flex items-center space-x-1 text-xs"
                        >
                          {actionLoading === user.id ? (
                            <div className="animate-spin rounded-full h-3 w-3 border-b-2 border-white"></div>
                          ) : (
                            <>
                              <Crown className="h-3 w-3" />
                              <span>Promouvoir</span>
                            </>
                          )}
                        </button>
                      ) : (
                        user.id !== currentUser?.id && (
                          <button
                            onClick={() => handleDemoteFromAdmin(user.id)}
                            disabled={actionLoading === user.id}
                            className="bg-orange-600 text-white px-3 py-1 rounded hover:bg-orange-700 disabled:opacity-50 flex items-center space-x-1 text-xs"
                          >
                            {actionLoading === user.id ? (
                              <div className="animate-spin rounded-full h-3 w-3 border-b-2 border-white"></div>
                            ) : (
                              <>
                                <UserX className="h-3 w-3" />
                                <span>Rétrograder</span>
                              </>
                            )}
                          </button>
                        )
                      )}
                      {/* Bouton de suppression */}
                      {user.id !== currentUser?.id && (
                        <button
                          onClick={() => handleDeleteUser(user.id, `${user.prenom} ${user.nom}`)}
                          disabled={actionLoading === user.id}
                          className="bg-red-600 text-white px-3 py-1 rounded hover:bg-red-700 disabled:opacity-50 flex items-center space-x-1 text-xs"
                        >
                          {actionLoading === user.id ? (
                            <div className="animate-spin rounded-full h-3 w-3 border-b-2 border-white"></div>
                          ) : (
                            <>
                              <Trash2 className="h-3 w-3" />
                              <span>Supprimer</span>
                            </>
                          )}
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {filteredUsers.length === 0 && (
          <div className="text-center py-12">
            <Users className="h-12 w-12 text-gray-400 mx-auto mb-4" />
            <div className="text-gray-500 text-lg">Aucun utilisateur trouvé</div>
            <p className="text-gray-400 mt-2">
              Essayez de modifier vos critères de recherche
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default UserManagement;