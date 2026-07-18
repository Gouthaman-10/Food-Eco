import React, { useState } from 'react';
import { FaTimes, FaStar, FaRegStar, FaPlus } from 'react-icons/fa';
import { useAuth } from '../../context/AuthContext';

const CustomFoodModal = ({ isOpen, onClose, item, onAddToCart }) => {
  const [instructions, setInstructions] = useState('');
  const { isGuest } = useAuth();

  if (!isOpen || !item) return null;

  const handleAddToCart = () => {
    if (isGuest) {
      alert('Please login to add items to cart');
      onClose();
      return;
    }
    onAddToCart(item, instructions);
    onClose();
    setInstructions('');
  };

  const renderStars = (rating) => {
    let stars = [];
    for (let i = 0; i < Math.floor(rating); i++) {
      stars.push(<FaStar key={i} className="text-yellow-400" />);
    }
    for (let i = 0; i < 5 - Math.floor(rating); i++) {
      stars.push(<FaRegStar key={`empty-${i}`} className="text-yellow-400" />);
    }
    return stars;
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <div className="flex justify-between items-center p-4 border-b">
          <h2 className="text-2xl font-bold">Customize {item.name}</h2>
          <button onClick={onClose} className="text-gray-500 hover:text-gray-700">
            <FaTimes className="text-xl" />
          </button>
        </div>
        
        <div className="p-6">
          <img src={item.image} alt={item.name} className="w-full h-48 object-cover rounded-lg mb-4" />
          <p className="text-gray-600 mb-4">{item.description}</p>
          <div className="flex justify-between items-center mb-6">
            <span className="text-2xl font-bold text-primary">${item.price.toFixed(2)}</span>
            <div className="flex items-center gap-1">
              {renderStars(item.rating)}
              <span className="text-gray-700 ml-1">{item.rating}</span>
            </div>
          </div>
          
          <div className="mb-6">
            <label className="block text-gray-700 mb-2 font-medium">Custom Instructions</label>
            <textarea
              value={instructions}
              onChange={(e) => setInstructions(e.target.value)}
              className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary resize-none"
              rows="4"
              placeholder="Please specify your custom requirements, ingredients, allergies, or any special instructions..."
            />
          </div>
          
          <button
            onClick={handleAddToCart}
            className="w-full bg-primary text-white py-3 rounded-lg font-medium hover:bg-orange-700 transition flex items-center justify-center gap-2"
          >
            <FaPlus className="inline mr-1" /> Add to Cart with Customizations
          </button>
        </div>
      </div>
    </div>
  );
};

export default CustomFoodModal;