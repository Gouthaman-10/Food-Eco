import React, { useState, useEffect, useCallback, useRef } from 'react';
import FoodCard from './FoodCard';
import { FaLeaf, FaDrumstickBite, FaHamburger, FaGlassWhiskey, FaMugHot, FaCookieBite, FaMagic } from 'react-icons/fa';

const CATEGORY_ICONS = {
  'veg':        <FaLeaf className="text-green-500" />,
  'non-veg':    <FaDrumstickBite className="text-red-500" />,
  'fast-food':  <FaHamburger className="text-yellow-500" />,
  'drinks':     <FaGlassWhiskey className="text-blue-500" />,
  'coffee-tea': <FaMugHot className="text-amber-700" />,
  'snacks':     <FaCookieBite className="text-orange-400" />,
  'custom':     <FaMagic className="text-purple-500" />,
};

const CategorySlider = ({ title, items, onAddToCart, onCustomize, onViewAll, categoryId, isFavorite, onToggleFavorite }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [itemsPerPage, setItemsPerPage] = useState(4);
  const [isMobile, setIsMobile] = useState(false);
  const intervalRef = useRef(null);

  const updateLayout = useCallback(() => {
    const w = window.innerWidth;
    if (w < 640)       { setItemsPerPage(1); setIsMobile(true); }
    else if (w < 1024) { setItemsPerPage(2); setIsMobile(true); }
    else               { setItemsPerPage(4); setIsMobile(false); }
  }, []);

  useEffect(() => {
    updateLayout();
    window.addEventListener('resize', updateLayout);
    return () => window.removeEventListener('resize', updateLayout);
  }, [updateLayout]);

  const totalPages = Math.ceil(items.length / itemsPerPage);

  const startAuto = useCallback(() => {
    if (intervalRef.current) clearInterval(intervalRef.current);
    if (isMobile && totalPages > 1) {
      intervalRef.current = setInterval(() =>
        setCurrentIndex(p => (p + 1) % totalPages), 4000);
    }
  }, [isMobile, totalPages]);

  useEffect(() => { startAuto(); return () => clearInterval(intervalRef.current); }, [startAuto]);

  return (
    <div className="mb-14">
      {/* Title row */}
      <div className="flex items-center gap-2 mb-6">
        <span className="text-2xl">{CATEGORY_ICONS[categoryId]}</span>
        <h3 className="text-xl font-bold text-main">{title}</h3>
      </div>

      {/* DESKTOP grid */}
      <div className="hidden md:grid md:grid-cols-2 lg:grid-cols-4 gap-5">
        {items.slice(0, 4).map(item => (
          <FoodCard key={item.id} item={item}
            onAddToCart={onAddToCart} onCustomize={onCustomize}
            isFavorite={isFavorite(item.id)} onToggleFavorite={onToggleFavorite} />
        ))}
      </div>

      {/* MOBILE slider */}
      <div className="md:hidden overflow-hidden">
        <div className="flex transition-transform duration-500 ease-in-out"
          style={{ transform: `translateX(-${currentIndex * 100}%)` }}>
          {Array.from({ length: totalPages }, (_, pi) => (
            <div key={pi} className="w-full flex-shrink-0">
              <div className={`grid gap-4 px-1 ${itemsPerPage === 2 ? 'grid-cols-2' : 'grid-cols-1'}`}>
                {items.slice(pi * itemsPerPage, (pi + 1) * itemsPerPage).map(item => (
                  <FoodCard key={item.id} item={item}
                    onAddToCart={onAddToCart} onCustomize={onCustomize}
                    isFavorite={isFavorite(item.id)} onToggleFavorite={onToggleFavorite} />
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Dots */}
        {totalPages > 1 && (
          <div className="flex justify-center gap-1.5 mt-4">
            {Array.from({ length: totalPages }, (_, i) => (
              <button key={i} onClick={() => { setCurrentIndex(i); startAuto(); }}
                className={`h-2 rounded-full transition-all duration-300
                  ${currentIndex === i ? 'w-6 bg-primary' : 'w-2 bg-gray-300'}`} />
            ))}
          </div>
        )}
      </div>

      {/* VIEW ALL — centered with full-width line below cards */}
      <div className="view-all-line mt-6">
        <button
          onClick={() => onViewAll(categoryId)}
          className="flex-shrink-0 px-6 py-2 rounded-full border border-primary text-primary text-sm font-semibold
            hover:bg-primary hover:text-white transition-all duration-200 shadow-sm">
          View All {title}
        </button>
      </div>
    </div>
  );
};

export default CategorySlider;
