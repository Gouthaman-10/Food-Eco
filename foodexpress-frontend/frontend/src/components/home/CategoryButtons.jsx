import React from 'react';
import { FaLeaf, FaDrumstickBite, FaHamburger, FaGlassWhiskey, FaMugHot, FaCookieBite, FaMagic, FaBorderAll } from 'react-icons/fa';

const categories = [
  { id:'all',        name:'All',          icon:<FaBorderAll /> },
  { id:'veg',        name:'Veg',          icon:<FaLeaf /> },
  { id:'non-veg',    name:'Non-Veg',      icon:<FaDrumstickBite /> },
  { id:'fast-food',  name:'Fast Food',    icon:<FaHamburger /> },
  { id:'drinks',     name:'Drinks',       icon:<FaGlassWhiskey /> },
  { id:'coffee-tea', name:'Coffee & Tea', icon:<FaMugHot /> },
  { id:'snacks',     name:'Snacks',       icon:<FaCookieBite /> },
  { id:'custom',     name:'Custom',       icon:<FaMagic /> },
];

const CategoryButtons = ({ activeCategory, onCategoryChange }) => (
  <section className="py-3 card-bg border-b border-theme sticky top-16 z-30 shadow-sm">
    <div className="max-w-7xl mx-auto px-4">
      {/* justify-center: center on desktop, scroll on small */}
      <div className="flex overflow-x-auto gap-2 pb-1 hide-scrollbar justify-start sm:justify-center">
        {categories.map(cat => (
          <button key={cat.id} onClick={() => onCategoryChange(cat.id)}
            className={`category-btn flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap border flex-shrink-0
              ${activeCategory === cat.id
                ? 'bg-primary text-white border-primary shadow-md'
                : 'border-transparent text-sub bg-primary-light hover:text-white'}`}>
            <span className={activeCategory === cat.id ? 'text-white' : 'text-primary'}>{cat.icon}</span>
            {cat.name}
          </button>
        ))}
      </div>
    </div>
  </section>
);

export default CategoryButtons;
