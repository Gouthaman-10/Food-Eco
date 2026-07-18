import React, { useState, useEffect } from 'react';
import { AuthProvider } from './context/AuthContext';
import { CartProvider, useCart } from './context/CartContext';
import { ThemeProvider } from './context/ThemeContext';
import { useAuth } from './context/AuthContext';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import Hero from './components/home/Hero';
import CategoryButtons from './components/home/CategoryButtons';
import CategorySlider from './components/home/CategorySlider';
import FoodCard from './components/home/FoodCard';
import CartModal from './components/cart/CartModal';
import LoginModal from './components/auth/LoginModal';
import ProfileModal from './components/user/ProfileModal';
import OrderConfirmation from './components/modals/OrderConfirmation';
import CustomFoodModal from './components/modals/CustomFoodModal';
import ContactPage from './components/contact/ContactPage';
import TestimonialsSection from './components/features/TestimonialsSection';
import { foodData, categoryNames } from './data/foodData';
import { FaArrowLeft, FaSearch, FaTimes } from 'react-icons/fa';
import { orderAPI } from './services/api';
import NetworkStatus from './components/layout/NetworkStatus';
import './index.css';

const allFoods = Object.values(foodData).flat();

const MobileSearchBar = ({ onSearch }) => {
  const [q, setQ] = useState('');
  const handleSubmit = e => {
    e.preventDefault();
    if (q.trim()) { onSearch(q.trim()); setQ(''); }
  };
  return (
    <div className="mobile-search-bar" style={{ display:'none', padding:'10px 16px', background:'var(--bg-card)', borderBottom:'1px solid var(--border)' }}>
      <form onSubmit={handleSubmit} style={{ display:'flex', gap:8, alignItems:'center', background:'var(--bg-input)', borderRadius:12, padding:'8px 14px', border:'1.5px solid var(--border)' }}>
        <FaSearch style={{ color:'var(--text-sub)', fontSize:13, flexShrink:0 }} />
        <input type="text" value={q} onChange={e => setQ(e.target.value)}
          placeholder="Search food, drinks, combos…"
          style={{ flex:1, background:'transparent', border:'none', outline:'none', fontSize:13, color:'var(--text-main)', fontFamily:'inherit', fontWeight:500 }} />
        {q && <button type="button" onClick={() => setQ('')} style={{ background:'none', border:'none', cursor:'pointer', color:'var(--text-sub)', padding:0 }}><FaTimes style={{ fontSize:11 }} /></button>}
        <button type="submit" style={{ background:'var(--primary)', color:'#fff', border:'none', padding:'6px 14px', borderRadius:8, fontSize:12, fontWeight:700, cursor:'pointer', flexShrink:0, fontFamily:'inherit' }}>Go</button>
      </form>
    </div>
  );
};

const AppContent = () => {
  const [activeCategory, setActiveCategory]           = useState('all');
  const [isCartOpen, setIsCartOpen]                   = useState(false);
  const [isLoginOpen, setIsLoginOpen]                 = useState(false);
  const [isProfileOpen, setIsProfileOpen]             = useState(false);
  const [isConfirmationOpen, setIsConfirmationOpen]   = useState(false);
  const [isCustomFoodOpen, setIsCustomFoodOpen]       = useState(false);
  const [selectedCustomItem, setSelectedCustomItem]   = useState(null);
  const [trackingId, setTrackingId]                   = useState('');
  const [favorites, setFavorites]                     = useState([]);
  const [allItemsView, setAllItemsView]               = useState(false);
  const [selectedCategoryItems, setSelectedCategoryItems] = useState([]);
  const [selectedCategoryName, setSelectedCategoryName]   = useState('');
  const [searchQuery, setSearchQuery]                 = useState('');
  const [searchResults, setSearchResults]             = useState([]);
  const [isSearching, setIsSearching]                 = useState(false);

  const { addToCart, clearCart, cart } = useCart();
  const { user, isGuest, addOrder }   = useAuth();

  useEffect(() => {
    const saved = localStorage.getItem('favorites');
    if (saved) setFavorites(JSON.parse(saved));
  }, []);

  const toggleFavorite = (itemId) => {
    const next = favorites.includes(itemId)
      ? favorites.filter(id => id !== itemId)
      : [...favorites, itemId];
    setFavorites(next);
    localStorage.setItem('favorites', JSON.stringify(next));
  };
  const isFavorite = (id) => favorites.includes(id);

  const handleSearch = (q) => {
    setSearchQuery(q);
    const lower = q.toLowerCase();
    const results = allFoods.filter(f =>
      f.name.toLowerCase().includes(lower) ||
      f.description?.toLowerCase().includes(lower)
    );
    setSearchResults(results);
    setIsSearching(true);
    setAllItemsView(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const clearSearch = () => { setIsSearching(false); setSearchQuery(''); setSearchResults([]); };

  const handleCheckout = async (pointsToRedeem = 0) => {
    if (isGuest) { setIsCartOpen(false); setIsLoginOpen(true); return; }
    const localTid = 'FX-' + Math.floor(100000 + Math.random() * 900000);
    const orderSummary = { items: cart.reduce((s,i)=>s+i.quantity,0), total: cart.reduce((s,i)=>s+i.price*i.quantity,0)+2.99, cart, status:'Confirmed' };

    if (!user?._localMode) {
      try {
        const payload = {
          deliveryAddress: user?.address||'123 Main Street', pointsToRedeem,
          items: cart.map(item => ({ foodId:item.id, foodName:item.name, quantity:item.quantity, unitPrice:item.price, customInstructions:item.customInstructions||null, foodImage:item.image })),
        };
        const res = await orderAPI.place(payload);
        const { trackingId: tid } = res.data.data;
        setTrackingId(tid);
        addOrder({ ...orderSummary, trackingId: tid });
        setIsCartOpen(false); setIsConfirmationOpen(true); clearCart();
        return;
      } catch (err) { console.warn('Backend order failed, using local mode:', err.message); }
    }
    setTrackingId(localTid);
    addOrder({ ...orderSummary, trackingId: localTid });
    setIsCartOpen(false); setIsConfirmationOpen(true); clearCart();
  };

  const handleViewAll = (categoryId) => {
    setSelectedCategoryItems(foodData[categoryId]);
    setSelectedCategoryName(categoryNames[categoryId]);
    setAllItemsView(true); setIsSearching(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleBackToHome = () => { setAllItemsView(false); setSelectedCategoryItems([]); setActiveCategory('all'); };

  const foodCardProps = (item) => ({
    item, onAddToCart: addToCart,
    onCustomize: (i) => { setSelectedCustomItem(i); setIsCustomFoodOpen(true); },
    isFavorite: isFavorite(item.id), onToggleFavorite: toggleFavorite,
  });

  return (
    <div className="app-wrapper min-h-screen flex flex-col base-bg">
      <NetworkStatus />
      <Navbar
        onCartClick={() => setIsCartOpen(true)}
        onProfileClick={() => setIsProfileOpen(true)}
        onSearch={handleSearch}
      />

      {isSearching ? (
        <section style={{ padding:'80px 0 48px', flex:1 }}>
          <div style={{ maxWidth:1280, margin:'0 auto', padding:'0 16px' }}>
            <div style={{ display:'flex', alignItems:'center', gap:12, marginBottom:24, flexWrap:'wrap' }}>
              <button onClick={clearSearch}
                style={{ display:'flex', alignItems:'center', gap:6, background:'var(--primary-light)', color:'var(--primary)', border:'none', padding:'8px 16px', borderRadius:12, fontSize:13, fontWeight:700, cursor:'pointer', fontFamily:'inherit', transition:'all 0.2s' }}
                onMouseEnter={e => { e.currentTarget.style.background='var(--primary)'; e.currentTarget.style.color='#fff'; }}
                onMouseLeave={e => { e.currentTarget.style.background='var(--primary-light)'; e.currentTarget.style.color='var(--primary)'; }}>
                <FaArrowLeft style={{ fontSize:11 }} /> Back
              </button>
              <span style={{ color:'var(--text-sub)', fontSize:13 }}>›</span>
              <span style={{ fontWeight:700, color:'var(--text-main)', fontSize:13, display:'flex', alignItems:'center', gap:6 }}>
                <FaSearch style={{ color:'var(--primary)', fontSize:11 }} /> "{searchQuery}"
              </span>
              <span style={{ marginLeft:'auto', color:'var(--text-sub)', fontSize:12 }}>{searchResults.length} result{searchResults.length!==1?'s':''}</span>
            </div>
            {searchResults.length === 0 ? (
              <div style={{ textAlign:'center', padding:'80px 0' }}>
                <FaSearch style={{ fontSize:44, color:"var(--primary)", opacity:0.3, display:"block", margin:"0 auto 16px" }} />
                <h3 style={{ color:'var(--text-main)', fontWeight:800, margin:'0 0 8px' }}>No results found</h3>
                <p style={{ color:'var(--text-sub)', fontSize:13 }}>Try a different search term</p>
              </div>
            ) : (
              <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fill,minmax(220px,1fr))', gap:18 }}>
                {searchResults.map(item => <FoodCard key={item.id} {...foodCardProps(item)} />)}
              </div>
            )}
          </div>
        </section>

      ) : !allItemsView ? (
        <>
          <Hero />
          <MobileSearchBar onSearch={handleSearch} />
          <CategoryButtons activeCategory={activeCategory} onCategoryChange={setActiveCategory} />
          <section id="categories" style={{ padding:'56px 0', flex:1 }}>
            <div style={{ maxWidth:1280, margin:'0 auto', padding:'0 16px' }}>
              {activeCategory === 'all' ? (
                <>
                  <div style={{ textAlign:'center', marginBottom:48 }}>
                    <h2 className="text-main" style={{ marginBottom:10 }}>Our Food Categories</h2>
                    <p className="text-sub" style={{ maxWidth:460, margin:'0 auto', fontSize:13 }}>Explore our wide variety of delicious food</p>
                  </div>
                  {Object.keys(foodData).map(catId => (
                    <CategorySlider key={catId} title={categoryNames[catId]} items={foodData[catId]}
                      onAddToCart={addToCart}
                      onCustomize={(item) => { setSelectedCustomItem(item); setIsCustomFoodOpen(true); }}
                      onViewAll={handleViewAll} categoryId={catId}
                      isFavorite={isFavorite} onToggleFavorite={toggleFavorite} />
                  ))}
                </>
              ) : (
                <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fill,minmax(220px,1fr))', gap:18 }}>
                  {foodData[activeCategory]?.map(item => <FoodCard key={item.id} {...foodCardProps(item)} />)}
                </div>
              )}
            </div>
          </section>
        </>

      ) : (
        <section style={{ padding:'80px 0 48px', flex:1 }}>
          <div style={{ maxWidth:1280, margin:'0 auto', padding:'0 16px' }}>
            <div style={{ display:'flex', alignItems:'center', gap:12, marginBottom:28, flexWrap:'wrap' }}>
              <button onClick={handleBackToHome}
                style={{ display:'flex', alignItems:'center', gap:6, background:'var(--primary-light)', color:'var(--primary)', border:'none', padding:'8px 16px', borderRadius:12, fontSize:13, fontWeight:700, cursor:'pointer', fontFamily:'inherit', transition:'all 0.2s' }}
                onMouseEnter={e => { e.currentTarget.style.background='var(--primary)'; e.currentTarget.style.color='#fff'; }}
                onMouseLeave={e => { e.currentTarget.style.background='var(--primary-light)'; e.currentTarget.style.color='var(--primary)'; }}>
                <FaArrowLeft style={{ fontSize:11 }} /> Back to Home
              </button>
              <span style={{ color:'var(--text-sub)' }}>›</span>
              <span style={{ color:'var(--text-main)', fontWeight:700, fontSize:13 }}>{selectedCategoryName}</span>
              <span style={{ marginLeft:'auto', color:'var(--text-sub)', fontSize:12 }}>{selectedCategoryItems.length} items</span>
            </div>
            <h2 className="text-main" style={{ marginBottom:20 }}>{selectedCategoryName}</h2>
            <div style={{ height:1, background:'var(--border)', marginBottom:28 }} />
            <div>Main Course</div>
            <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fill,minmax(220px,1fr))', gap:18 }}>
              {selectedCategoryItems.map(item => <FoodCard key={item.id} {...foodCardProps(item)} />)}
            </div>
          </div>
        </section>
      )}

      <TestimonialsSection />
      <ContactPage />
      <Footer />

      <CartModal isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} onCheckout={handleCheckout} />
      <LoginModal isOpen={isLoginOpen} onClose={() => setIsLoginOpen(false)} />
      <ProfileModal isOpen={isProfileOpen} onClose={() => setIsProfileOpen(false)} onShowLogin={() => setIsLoginOpen(true)} />
      <OrderConfirmation isOpen={isConfirmationOpen} onClose={() => setIsConfirmationOpen(false)} trackingId={trackingId} />
      <CustomFoodModal isOpen={isCustomFoodOpen} onClose={() => setIsCustomFoodOpen(false)} item={selectedCustomItem} onAddToCart={addToCart} />
    </div>
  );
};

function App() {
  return (
    <AuthProvider>
      <CartProvider>
        <ThemeProvider>
          <AppContent />
        </ThemeProvider>
      </CartProvider>
    </AuthProvider>
  );
}
export default App;
