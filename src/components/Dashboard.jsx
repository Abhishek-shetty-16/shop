import { useState, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { api } from '../lib/api';
import SearchBar from './SearchBar';
import SweetCard from './SweetCard';
import SweetModal from './SweetModal';
import { Plus, LogOut, User } from 'lucide-react';

function Dashboard() {
  const { user, logout } = useAuth();
  const [sweets, setSweets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [editingSweet, setEditingSweet] = useState(null);

  const isAdmin = user?.is_admin || false;

  useEffect(() => {
    loadSweets();
  }, []);

  const loadSweets = async () => {
    try {
      setLoading(true);
      setError('');
      const data = await api.getSweets();
      setSweets(data);
    } catch (err) {
      setError(err.message || 'Failed to load sweets');
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = async (filters) => {
    try {
      setLoading(true);
      setError('');
      
      if (Object.keys(filters).length === 0) {
        await loadSweets();
      } else {
        const data = await api.searchSweets(filters);
        setSweets(data);
      }
    } catch (err) {
      setError(err.message || 'Failed to search sweets');
    } finally {
      setLoading(false);
    }
  };

  const handlePurchase = async (sweetId, quantity) => {
    try {
      await api.purchaseSweet(sweetId, quantity);
      await loadSweets();
      alert('Purchase successful!');
    } catch (err) {
      alert(err.message || 'Failed to purchase sweet');
    }
  };

  const handleAddSweet = () => {
    setEditingSweet(null);
    setShowModal(true);
  };

  const handleEditSweet = (sweet) => {
    setEditingSweet(sweet);
    setShowModal(true);
  };

  const handleSaveSweet = async (sweetData) => {
    try {
      if (editingSweet) {
        await api.updateSweet(editingSweet.id, sweetData);
      } else {
        await api.createSweet(sweetData);
      }
      
      setShowModal(false);
      setEditingSweet(null);
      await loadSweets();
      alert(editingSweet ? 'Sweet updated successfully!' : 'Sweet added successfully!');
    } catch (err) {
      alert(err.message || 'Failed to save sweet');
    }
  };

  const handleDeleteSweet = async (sweetId) => {
    if (!confirm('Are you sure you want to delete this sweet?')) {
      return;
    }

    try {
      await api.deleteSweet(sweetId);
      await loadSweets();
      alert('Sweet deleted successfully!');
    } catch (err) {
      alert(err.message || 'Failed to delete sweet');
    }
  };

  const handleRestock = async (sweetId, quantity) => {
    try {
      await api.restockSweet(sweetId, quantity);
      await loadSweets();
      alert('Sweet restocked successfully!');
    } catch (err) {
      alert(err.message || 'Failed to restock sweet');
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 to-amber-50">
      {/* Header */}
      <header className="bg-white shadow-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex justify-between items-center">
            <div className="flex items-center gap-3">
              <h1 className="text-3xl font-bold text-gray-900">🍬 Sweet Shop</h1>
              {isAdmin && (
                <span className="px-3 py-1 bg-purple-100 text-purple-700 text-sm font-semibold rounded-full">
                  Admin
                </span>
              )}
            </div>
            
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2 text-gray-700">
                <User className="w-5 h-5" />
                <span className="font-medium">{user?.full_name || user?.email}</span>
              </div>
              
              {isAdmin && (
                <button
                  onClick={handleAddSweet}
                  className="flex items-center gap-2 bg-orange-500 hover:bg-orange-600 text-white font-semibold py-2 px-4 rounded-lg transition duration-200"
                >
                  <Plus className="w-5 h-5" />
                  Add Sweet
                </button>
              )}
              
              <button
                onClick={logout}
                className="flex items-center gap-2 bg-gray-200 hover:bg-gray-300 text-gray-700 font-semibold py-2 px-4 rounded-lg transition duration-200"
              >
                <LogOut className="w-5 h-5" />
                Logout
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <SearchBar onSearch={handleSearch} />

        {error && (
          <div className="mb-6 p-4 bg-red-50 border border-red-200 text-red-700 rounded-lg">
            {error}
          </div>
        )}

        {loading ? (
          <div className="text-center py-12">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-orange-500 mx-auto"></div>
            <p className="mt-4 text-gray-600">Loading sweets...</p>
          </div>
        ) : sweets.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-xl text-gray-600">No sweets found</p>
            {isAdmin && (
              <button
                onClick={handleAddSweet}
                className="mt-4 inline-flex items-center gap-2 bg-orange-500 hover:bg-orange-600 text-white font-semibold py-2 px-6 rounded-lg transition duration-200"
              >
                <Plus className="w-5 h-5" />
                Add Your First Sweet
              </button>
            )}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {sweets.map((sweet) => (
              <SweetCard
                key={sweet.id}
                sweet={sweet}
                isAdmin={isAdmin}
                onPurchase={handlePurchase}
                onEdit={handleEditSweet}
                onDelete={handleDeleteSweet}
                onRestock={handleRestock}
              />
            ))}
          </div>
        )}
      </main>

      {/* Modal */}
      {showModal && (
        <SweetModal
          sweet={editingSweet}
          onClose={() => {
            setShowModal(false);
            setEditingSweet(null);
          }}
          onSave={handleSaveSweet}
        />
      )}
    </div>
  );
}

export default Dashboard;
