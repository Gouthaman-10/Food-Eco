import React, { useState } from 'react';
import { FaStar, FaHeart, FaRegHeart, FaPlus, FaMagic, FaChevronDown, FaChevronUp } from 'react-icons/fa';
import { useAuth } from '../../context/AuthContext';
import ReviewSection from '../features/ReviewSection';

const FoodCard = ({ item, onAddToCart, onCustomize, isFavorite = false, onToggleFavorite }) => {
  const { isGuest } = useAuth();
  const isCustom = !!item.custom;
  const [showReviews, setShowReviews] = useState(false);

  const stars = Array.from({ length: 5 }, (_, i) =>
    i < Math.floor(item.rating)
      ? <FaStar key={i} className="text-yellow-400 text-xs" />
      : <FaStar key={i} className="text-gray-300 text-xs" />
  );

  return (
    <div className="food-card card-bg rounded-2xl overflow-hidden shadow-md hover:shadow-xl border border-theme group relative">
      {/* Image */}
      <div className="relative h-44 overflow-hidden">
        <img src={item.image} alt={item.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />

        {/* Favourite */}
        <button
          onClick={() => !isGuest && onToggleFavorite?.(item.id)}
          className={`absolute top-3 right-3 w-9 h-9 rounded-full flex items-center justify-center shadow-lg
            transition-all duration-200
            ${isFavorite ? 'bg-primary text-white scale-110' : 'bg-white/90 text-gray-400 hover:text-primary'}`}
        >
          {isFavorite ? <FaHeart className="text-sm" /> : <FaRegHeart className="text-sm" />}
        </button>

        {/* Price badge */}
        <span className="absolute bottom-3 left-3 bg-primary text-white text-xs font-bold px-2.5 py-1 rounded-lg shadow">
          ₹{(item.price * 83).toFixed(0)}
        </span>
      </div>

      {/* Body */}
      <div className="p-4">
        <h3 className="font-bold text-main text-sm mb-1 truncate">{item.name}</h3>
        <p className="text-sub text-xs mb-3 line-clamp-2">{item.description}</p>

        <div className="flex items-center justify-between">
          {/* Stars */}
          <div className="flex items-center gap-0.5">
            {stars}
            <span className="text-sub text-xs ml-1">{item.rating}</span>
          </div>

          {/* Add / Customize */}
          <button
            onClick={() => isCustom ? onCustomize?.(item) : onAddToCart(item)}
            className="flex items-center gap-1.5 bg-primary text-white px-3 py-1.5 rounded-lg text-xs font-semibold
              hover:bg-primary-dark transition shadow-md hover:shadow-lg active:scale-95"
          >
            {isCustom ? <><FaMagic className="text-xs" /> Customize</> : <><FaPlus className="text-xs" /> Add</>}
          </button>
        </div>

        {/* Inline reviews */}
        {showReviews && <ReviewSection foodId={item.id} foodName={item.name} />}
      </div>
    </div>
  );
};

export default FoodCard;
