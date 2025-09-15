import React, { useState, useEffect } from 'react';
import { Search, Filter, Eye, Trash2, Mail, Phone, Calendar, CheckCircle, Clock } from 'lucide-react';
import { replyToContactMessage } from '../../data/api';

interface ContactMessage {
  id: number;
  name: string;
  email: string;
  phone?: string;
  subject: string;
  message: string;
  reply?: string;
  reply_date?: string;
  status: 'new' | 'read' | 'replied' | 'archived';
  created_at: string;
  updated_at: string;
}

const ContactManagement: React.FC = () => {
  const [messages, setMessages] = useState<ContactMessage[]>([]);
  const [filteredMessages, setFilteredMessages] = useState<ContactMessage[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedStatus, setSelectedStatus] = useState('tous');
  const [selectedMessage, setSelectedMessage] = useState<ContactMessage | null>(null);
  const [showMessageModal, setShowMessageModal] = useState(false);
  const [showReplyModal, setShowReplyModal] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Fetch messages from backend
  useEffect(() => {
    const fetchMessages = async () => {
      try {
        setLoading(true);
        const token = localStorage.getItem('token');
        const response = await fetch("http://localhost:5000/api/contact", {
          method: "GET",
          headers: { 
            "Authorization": `Bearer ${token}`,
            "Content-Type": "application/json"
          },
        });
        
        if (!response.ok) {
          throw new Error('Erreur lors de la récupération des messages');
        }
        
        const data = await response.json();
        setMessages(data);
        setError(null);
      } catch (err) {
        console.error('Erreur lors de la récupération des messages:', err);
        setError('Impossible de charger les messages. Veuillez réessayer.');
      } finally {
        setLoading(false);
      }
    };

    fetchMessages();
  }, []);

  useEffect(() => {
    filterMessages();
  }, [messages, searchTerm, selectedStatus]);

  const filterMessages = () => {
    let filtered = messages;

    if (searchTerm) {
      filtered = filtered.filter(message =>
        message.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        message.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
        message.subject.toLowerCase().includes(searchTerm.toLowerCase()) ||
        message.message.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    if (selectedStatus !== 'tous') {
      filtered = filtered.filter(message => message.status === selectedStatus);
    }

    setFilteredMessages(filtered);
  };

  const updateMessageStatus = async (messageId: number, newStatus: ContactMessage['status']) => {
    try {
      const token = localStorage.getItem('token');
      const response = await fetch(`http://localhost:5000/api/contact/${messageId}/status`, {
        method: "PUT",
        headers: { 
          "Authorization": `Bearer ${token}`,
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ status: newStatus })
      });
      
      if (!response.ok) {
        throw new Error('Erreur lors de la mise à jour du statut');
      }
      
      const data = await response.json();
      setMessages(messages.map(message =>
        message.id === messageId ? { ...message, status: data.message.status } : message
      ));
    } catch (err) {
      console.error('Erreur lors de la mise à jour du statut:', err);
      alert('Erreur lors de la mise à jour du statut du message');
    }
  };

  const deleteMessage = async (messageId: number) => {
    if (window.confirm('Êtes-vous sûr de vouloir supprimer ce message ?')) {
      try {
        const token = localStorage.getItem('token');
        const response = await fetch(`http://localhost:5000/api/contact/${messageId}`, {
          method: "DELETE",
          headers: { 
            "Authorization": `Bearer ${token}`,
            "Content-Type": "application/json"
          },
        });
        
        if (!response.ok) {
          throw new Error('Erreur lors de la suppression du message');
        }
        
        setMessages(messages.filter(message => message.id !== messageId));
      } catch (err) {
        console.error('Erreur lors de la suppression du message:', err);
        alert('Erreur lors de la suppression du message');
      }
    }
  };

  const markAsRead = (messageId: number) => {
    const message = messages.find(m => m.id === messageId);
    if (message && message.status === 'new') {
      updateMessageStatus(messageId, 'read');
    }
  };

  const getStatusIcon = (status: ContactMessage['status']) => {
    switch (status) {
      case 'new':
        return <Clock className="h-4 w-4" />;
      case 'read':
        return <Eye className="h-4 w-4" />;
      case 'replied':
        return <CheckCircle className="h-4 w-4" />;
      case 'archived':
        return <Archive className="h-4 w-4" />;
      default:
        return <Clock className="h-4 w-4" />;
    }
  };

  const getStatusColor = (status: ContactMessage['status']) => {
    switch (status) {
      case 'new':
        return 'bg-red-100 text-red-800';
      case 'read':
        return 'bg-blue-100 text-blue-800';
      case 'replied':
        return 'bg-green-100 text-green-800';
      case 'archived':
        return 'bg-gray-100 text-gray-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusText = (status: ContactMessage['status']) => {
    switch (status) {
      case 'new':
        return 'Nouveau';
      case 'read':
        return 'Lu';
      case 'replied':
        return 'Répondu';
      case 'archived':
        return 'Archivé';
      default:
        return status;
    }
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return new Intl.DateTimeFormat('fr-FR', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    }).format(date);
  };

  const getMessageCount = (status: string) => {
    return messages.filter(message => message.status === status).length;
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-600"></div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="p-6">
        <div className="bg-red-50 border border-red-200 rounded-lg p-4">
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <svg className="h-5 w-5 text-red-400" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
              </svg>
            </div>
            <div className="ml-3">
              <h3 className="text-sm font-medium text-red-800">Erreur</h3>
              <div className="mt-2 text-sm text-red-700">
                <p>{error}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="p-6">
      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-gray-800">Gestion des Messages</h1>
        <div className="text-sm text-gray-600">
          {filteredMessages.length} message{filteredMessages.length > 1 ? 's' : ''}
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
        <div className="bg-red-50 p-4 rounded-lg border border-red-200">
          <div className="flex items-center">
            <Clock className="h-8 w-8 text-red-600 mr-3" />
            <div>
              <p className="text-sm text-red-600">Nouveaux</p>
              <p className="text-2xl font-bold text-red-700">{getMessageCount('new')}</p>
            </div>
          </div>
        </div>

        <div className="bg-blue-50 p-4 rounded-lg border border-blue-200">
          <div className="flex items-center">
            <Eye className="h-8 w-8 text-blue-600 mr-3" />
            <div>
              <p className="text-sm text-blue-600">Lus</p>
              <p className="text-2xl font-bold text-blue-700">{getMessageCount('read')}</p>
            </div>
          </div>
        </div>

        <div className="bg-green-50 p-4 rounded-lg border border-green-200">
          <div className="flex items-center">
            <CheckCircle className="h-8 w-8 text-green-600 mr-3" />
            <div>
              <p className="text-sm text-green-600">Répondus</p>
              <p className="text-2xl font-bold text-green-700">{getMessageCount('replied')}</p>
            </div>
          </div>
        </div>

        <div className="bg-gray-50 p-4 rounded-lg border border-gray-200">
          <div className="flex items-center">
            <Mail className="h-8 w-8 text-gray-600 mr-3" />
            <div>
              <p className="text-sm text-gray-600">Total</p>
              <p className="text-2xl font-bold text-gray-700">{messages.length}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Filters and Search */}
      <div className="bg-white p-4 rounded-lg shadow-md mb-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Search */}
          <div className="relative">
            <Search className="h-5 w-5 absolute left-3 top-3 text-gray-400" />
            <input
              type="text"
              placeholder="Rechercher un message..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-300"
            />
          </div>

          {/* Status Filter */}
          <div className="relative">
            <Filter className="h-5 w-5 absolute left-3 top-3 text-gray-400" />
            <select
              value={selectedStatus}
              onChange={(e) => setSelectedStatus(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-300"
            >
              <option value="tous">Tous les statuts</option>
              <option value="new">Nouveaux</option>
              <option value="read">Lus</option>
              <option value="replied">Répondus</option>
              <option value="archived">Archivés</option>
            </select>
          </div>
        </div>
      </div>

      {/* Messages Table */}
      <div className="bg-white rounded-lg shadow-md overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Expéditeur
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Sujet
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Statut
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Date
                </th>
                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {filteredMessages.map((message) => (
                <tr 
                  key={message.id} 
                  className={`hover:bg-gray-50 cursor-pointer ${message.status === 'new' ? 'bg-red-25' : ''}`}
                  onClick={() => {
                    markAsRead(message.id);
                    setSelectedMessage(message);
                    setShowMessageModal(true);
                  }}
                >
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <div className="flex-shrink-0">
                        {message.status === 'new' && (
                          <div className="h-2 w-2 bg-red-500 rounded-full mr-2"></div>
                        )}
                      </div>
                      <div>
                        <div className="text-sm font-medium text-gray-900">{message.name}</div>
                        <div className="text-sm text-gray-500 flex items-center">
                          <Mail className="h-3 w-3 mr-1" />
                          {message.email}
                        </div>
                        {message.phone && (
                          <div className="text-sm text-gray-500 flex items-center">
                            <Phone className="h-3 w-3 mr-1" />
                            {message.phone}
                          </div>
                        )}
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="text-sm font-medium text-gray-900">{message.subject}</div>
                    <div className="text-sm text-gray-500 truncate max-w-xs">
                      {message.message}
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor(message.status)}`}>
                      {getStatusIcon(message.status)}
                      <span className="ml-1">{getStatusText(message.status)}</span>
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    <div className="flex items-center">
                      <Calendar className="h-4 w-4 text-gray-400 mr-1" />
                      {formatDate(message.created_at)}
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                    <div className="flex justify-end space-x-2">
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          setSelectedMessage(message);
                          setShowReplyModal(true);
                        }}
                        className="text-blue-600 hover:text-blue-900 p-1"
                        title="Répondre"
                      >
                        <Mail className="h-4 w-4" />
                      </button>
                      <select
                        value={message.status}
                        onClick={(e) => e.stopPropagation()}
                        onChange={(e) => updateMessageStatus(message.id, e.target.value as ContactMessage['status'])}
                        className="text-xs border border-gray-300 rounded px-2 py-1 focus:ring-2 focus:ring-purple-300"
                      >
                        <option value="new">Nouveau</option>
                        <option value="read">Lu</option>
                        <option value="replied">Répondu</option>
                        <option value="archived">Archivé</option>
                      </select>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          deleteMessage(message.id);
                        }}
                        className="text-red-600 hover:text-red-900 p-1"
                        title="Supprimer"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {filteredMessages.length === 0 && (
          <div className="text-center py-12">
            <div className="text-gray-500 text-lg">Aucun message trouvé</div>
            <p className="text-gray-400 mt-2">
              Aucun message ne correspond à vos critères de recherche
            </p>
          </div>
        )}
      </div>

      {/* Message Details Modal */}
      {showMessageModal && selectedMessage && (
        <MessageDetailsModal
          message={selectedMessage}
          onClose={() => {
            setShowMessageModal(false);
            setSelectedMessage(null);
          }}
          onReply={() => {
            setShowMessageModal(false);
            setShowReplyModal(true);
          }}
          onStatusUpdate={(newStatus) => {
            updateMessageStatus(selectedMessage.id, newStatus);
            setSelectedMessage({ ...selectedMessage, status: newStatus } as ContactMessage);
          }}
        />
      )}

      {/* Reply Modal */}
      {showReplyModal && selectedMessage && (
        <ReplyModal
          message={selectedMessage}
          onClose={() => {
            setShowReplyModal(false);
            setSelectedMessage(null);
          }}
          onSend={async (reply) => {
            try {
              // Envoyer la réponse via l'API
              await replyToContactMessage(selectedMessage.id, reply);
              
              // Mettre à jour l'état local
              const updatedMessages = messages.map(m => 
                m.id === selectedMessage.id 
                  ? { 
                      ...m, 
                      reply: reply,
                      reply_date: new Date().toISOString(),
                      status: 'replied'
                    } 
                  : m
              );
              
              setMessages(updatedMessages);
              setShowReplyModal(false);
              setSelectedMessage(null);
              alert('Réponse envoyée avec succès');
            } catch (err) {
              console.error('Erreur lors de l\'envoi de la réponse:', err);
              alert('Erreur lors de l\'envoi de la réponse');
            }
          }}
        />
      )}
    </div>
  );
};

// Message Details Modal Component
interface MessageDetailsModalProps {
  message: ContactMessage;
  onClose: () => void;
  onReply: () => void;
  onStatusUpdate: (status: ContactMessage['status']) => void;
}

const MessageDetailsModal: React.FC<MessageDetailsModalProps> = ({ 
  message, 
  onClose, 
  onReply, 
  onStatusUpdate 
}) => {
  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return new Intl.DateTimeFormat('fr-FR', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    }).format(date);
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg p-6 w-full max-w-2xl max-h-[90vh] overflow-y-auto">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold">Détails du message</h2>
          <button
            onClick={onClose}
            className="text-gray-500 hover:text-gray-700"
          >
            ✕
          </button>
        </div>

        {/* Sender Info */}
        <div className="bg-gray-50 p-4 rounded-lg mb-4">
          <h3 className="text-lg font-semibold mb-2">Expéditeur</h3>
          <div className="space-y-1">
            <p><span className="font-medium">Nom:</span> {message.name}</p>
            <p><span className="font-medium">Email:</span> {message.email}</p>
            {message.phone && <p><span className="font-medium">Téléphone:</span> {message.phone}</p>}
            <p><span className="font-medium">Date:</span> {formatDate(message.created_at)}</p>
          </div>
        </div>

        {/* Message */}
        <div className="mb-4">
          <h3 className="text-lg font-semibold mb-2">Sujet: {message.subject}</h3>
          <div className="bg-white border border-gray-200 p-4 rounded-lg">
            <p className="text-gray-800 whitespace-pre-wrap">{message.message}</p>
          </div>
        </div>

        {/* Reply if exists */}
        {message.reply && message.reply_date && (
          <div className="mb-4">
            <h3 className="text-lg font-semibold mb-2">
              Réponse envoyée le {formatDate(message.reply_date)}
            </h3>
            <div className="bg-blue-50 border border-blue-200 p-4 rounded-lg">
              <p className="text-gray-800 whitespace-pre-wrap">{message.reply}</p>
            </div>
          </div>
        )}

        {/* Status Update */}
        <div className="mb-6">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Statut du message
          </label>
          <select
            value={message.status}
            onChange={(e) => onStatusUpdate(e.target.value as ContactMessage['status'])}
            className="border border-gray-300 rounded px-3 py-2 focus:ring-2 focus:ring-purple-300"
          >
            <option value="new">Nouveau</option>
            <option value="read">Lu</option>
            <option value="replied">Répondu</option>
            <option value="archived">Archivé</option>
          </select>
        </div>

        {/* Actions */}
        <div className="flex justify-end space-x-4">
          <button
            onClick={onClose}
            className="px-4 py-2 text-gray-600 border border-gray-300 rounded-lg hover:bg-gray-50"
          >
            Fermer
          </button>
          <button
            onClick={onReply}
            className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 flex items-center space-x-2"
          >
            <Mail className="h-4 w-4" />
            <span>Répondre</span>
          </button>
        </div>
      </div>
    </div>
  );
};

// Reply Modal Component
interface ReplyModalProps {
  message: ContactMessage;
  onClose: () => void;
  onSend: (reply: string) => void;
}

const ReplyModal: React.FC<ReplyModalProps> = ({ message, onClose, onSend }) => {
  const [reply, setReply] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (reply.trim()) {
      onSend(reply);
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg p-6 w-full max-w-2xl max-h-[90vh] overflow-y-auto">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold">Répondre à {message.name}</h2>
          <button
            onClick={onClose}
            className="text-gray-500 hover:text-gray-700"
          >
            ✕
          </button>
        </div>

        {/* Original Message */}
        <div className="bg-gray-50 p-4 rounded-lg mb-4">
          <h3 className="font-semibold mb-2">Message original:</h3>
          <p className="text-sm text-gray-600">{message.message}</p>
        </div>

        {/* Reply Form */}
        <form onSubmit={handleSubmit}>
          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Votre réponse
            </label>
            <textarea
              value={reply}
              onChange={(e) => setReply(e.target.value)}
              placeholder="Tapez votre réponse ici..."
              className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-300"
              rows={6}
              required
            />
          </div>

          <div className="flex justify-end space-x-4">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-gray-600 border border-gray-300 rounded-lg hover:bg-gray-50"
            >
              Annuler
            </button>
            <button
              type="submit"
              className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 flex items-center space-x-2"
            >
              <Mail className="h-4 w-4" />
              <span>Envoyer</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

// Archive icon component (missing from lucide-react import)
const Archive: React.FC<{ className?: string }> = ({ className }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 8l6 6 6-6" />
  </svg>
);

export default ContactManagement;