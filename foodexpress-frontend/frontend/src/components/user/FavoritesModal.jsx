import React, { useState, useEffect } from 'react';
import { FaTimes } from 'react-icons/fa';
import FoodCard from '../home/FoodCard';
import { foodData } from '../../data/foodData';
import { useCart } from '../../context/CartContext';

const FavoritesModal = ({ isOpen, onClose }) => {
  const [favorites, setFavorites] = useState([]);
  const [favoriteItems, setFavoriteItems] = useState([]);
  const { addToCart } = useCart();

  useEffect(() => {
    const savedFavorites = JSON.parse(localStorage.getItem('favorites')) || [];
    setFavorites(savedFavorites);
    
    const items = [];
    for (const cat in foodData) {
      foodData[cat].forEach(item => {
        if (savedFavorites.includes(item.id)) {
          items.push({ ...item, category: cat });
        }
      });
    }
    setFavoriteItems(items);
  }, []);

  const toggleFavorite = (itemId) => {
    const newFavorites = favorites.filter(id => id !== itemId);
    setFavorites(newFavorites);
    localStorage.setItem('favorites', JSON.stringify(newFavorites));
    setFavoriteItems(prev => prev.filter(item => item.id !== itemId));
  };

  if (!isOpen) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content max-w-3xl" onClick={(e) => e.stopPropagation()}>
        <div className="flex justify-between items-center p-4 border-b">
          <h2 className="text-2xl font-bold">Favorite Items</h2>
          <button onClick={onClose} className="text-gray-500 hover:text-gray-700">
            <FaTimes className="text-xl" />
          </button>
        </div>
        
        <div className="p-4 max-h-96 overflow-y-auto">
          {favoriteItems.length === 0 ? (
            <div className="text-center py-8 text-gray-500">
              <p>No favorite items yet</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {favoriteItems.map(item => (
                <FoodCard
                  key={item.id}
                  item={item}
                  onAddToCart={addToCart}
                  isFavorite={true}
                  onToggleFavorite={toggleFavorite}
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default FavoritesModal;