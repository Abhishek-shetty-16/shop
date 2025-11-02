import { useState } from 'react';
import { ShoppingCart, Edit, Trash2, Package } from 'lucide-react';

function SweetCard({ sweet, isAdmin, onPurchase, onEdit, onDelete, onRestock }) {
  const [quantity, setQuantity] = useState(1);
  const [restockQuantity, setRestockQuantity] = useState(10);
  const [showRestockModal, setShowRestockModal] = useState(false);

  const handlePurchase = () => {
    if (quantity > 0 && quantity <= sweet.quantity) {
      onPurchase(sweet.id, quantity);
      setQuantity(1);
    }
  };

  const handleRestock = () => {
    if (restockQuantity > 0) {
      onRestock(sweet.id, restockQuantity);
      setShowRestockModal(false);
      setRestockQuantity(10);
    }
  };

  return (
    <>
      <div className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition-shadow duration-300">
        <div className="h-48 bg-gradient-to-br from-orange-100 to-amber-100 flex items-center justify-center">
          {sweet.image_url ? (
            <img
              src={sweet.image_url}
              alt={sweet.name}
              className="w-full h-full object-cover"
            />
          ) : (
            <span className="text-6xl">🍬</span>
          )}
        </div>

        <div className="p-5">
          <div className="flex justify-between items-start mb-2">
            <h3 className="text-xl font-bold text-gray-900">{sweet.name}</h3>
            <span className="px-3 py-1 bg-orange-100 text-orange-700 text-xs font-semibold rounded-full">
              {sweet.category}
            </span>
          </div>

          <p className="text-gray-600 text-sm mb-4 line-clamp-2">
            {sweet.description || 'Delicious sweet treat'}
          </p>

          <div className="flex justify-between items-center mb-4">
            <span className="text-2xl font-bold text-orange-500">
              ${parseFloat(sweet.price).toFixed(2)}
            </span>
            <span className={`text-sm font-semibold ${sweet.quantity > 0 ? 'text-green-600' : 'text-red-600'}`}>
              {sweet.quantity > 0 ? `${sweet.quantity} in stock` : 'Out of stock'}
            </span>
          </div>

          {!isAdmin && (
            <div className="space-y-3">
              <div className="flex gap-2">
                <input
                  type="number"
                  min="1"
                  max={sweet.quantity}
                  value={quantity}
                  onChange={(e) => setQuantity(parseInt(e.target.value) || 1)}
                  className="w-20 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent outline-none"
                  disabled={sweet.quantity === 0}
                />
                <button
                  onClick={handlePurchase}
                  disabled={sweet.quantity === 0}
                  className="flex-1 flex items-center justify-center gap-2 bg-orange-500 hover:bg-orange-600 text-white font-semibold py-2 px-4 rounded-lg transition duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <ShoppingCart className="w-4 h-4" />
                  Purchase
                </button>
              </div>
            </div>
          )}

          {isAdmin && (
            <div className="grid grid-cols-3 gap-2">
              <button
                onClick={() => onEdit(sweet)}
                className="flex items-center justify-center gap-1 bg-blue-500 hover:bg-blue-600 text-white font-semibold py-2 px-3 rounded-lg transition duration-200 text-sm"
              >
                <Edit className="w-4 h-4" />
                Edit
              </button>
              <button
                onClick={() => setShowRestockModal(true)}
                className="flex items-center justify-center gap-1 bg-green-500 hover:bg-green-600 text-white font-semibold py-2 px-3 rounded-lg transition duration-200 text-sm"
              >
                <Package className="w-4 h-4" />
                Restock
              </button>
              <button
                onClick={() => onDelete(sweet.id)}
                className="flex items-center justify-center gap-1 bg-red-500 hover:bg-red-600 text-white font-semibold py-2 px-3 rounded-lg transition duration-200 text-sm"
              >
                <Trash2 className="w-4 h-4" />
                Delete
              </button>
            </div>
          )}
        </div>
      </div>

      {showRestockModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-xl p-6 max-w-md w-full">
            <h3 className="text-xl font-bold text-gray-900 mb-4">Restock {sweet.name}</h3>
            <p className="text-gray-600 mb-4">Current stock: {sweet.quantity}</p>
            
            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Quantity to add
              </label>
              <input
                type="number"
                min="1"
                value={restockQuantity}
                onChange={(e) => setRestockQuantity(parseInt(e.target.value) || 1)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent outline-none"
              />
            </div>

            <div className="flex gap-3">
              <button
                onClick={handleRestock}
                className="flex-1 bg-green-500 hover:bg-green-600 text-white font-semibold py-2 px-4 rounded-lg transition duration-200"
              >
                Restock
              </button>
              <button
                onClick={() => setShowRestockModal(false)}
                className="flex-1 bg-gray-200 hover:bg-gray-300 text-gray-700 font-semibold py-2 px-4 rounded-lg transition duration-200"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export default SweetCard;
