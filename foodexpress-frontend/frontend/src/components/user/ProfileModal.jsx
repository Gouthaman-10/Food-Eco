import React, { useState, useRef } from 'react';
import {
  FaTimes, FaEdit, FaBoxOpen, FaHeart, FaSignOutAlt, FaCamera,
  FaMapMarkerAlt, FaPhone, FaStar, FaRegStar, FaTrash, FaMoon, FaSun,
  FaUser, FaShieldAlt, FaCheckCircle, FaClock, FaTruck, FaCrown,
  FaMedal, FaAward, FaTrophy, FaGem,
} from 'react-icons/fa';
import { useAuth } from '../../context/AuthContext';
import { useTheme } from '../../context/ThemeContext';
import { foodData } from '../../data/foodData';
import LoyaltyTab from '../loyalty/LoyaltyTab';

const COLOR_THEMES = [
  { name:'orange', color:'#ff6b35', label:'Orange' },
  { name:'red',    color:'#e8192c', label:'Red' },
  { name:'blue',   color:'#2563eb', label:'Blue' },
  { name:'green',  color:'#16a34a', label:'Green' },
  { name:'purple', color:'#9333ea', label:'Purple' },
  { name:'yellow', color:'#f59e0b', label:'Yellow' },
];

const TIERS = [
  { name:'Bronze',   min:0,    max:199,   color:'#c97c37' },
  { name:'Silver',   min:200,  max:499,   color:'#8e8e9e' },
  { name:'Gold',     min:500,  max:999,   color:'#d4a017' },
  { name:'Platinum', min:1000, max:99999, color:'#6c63ff' },
];

const TIER_ICON_MAP = { Bronze: FaMedal, Silver: FaAward, Gold: FaTrophy, Platinum: FaGem };
const getTier = pts => TIERS.find(t => pts >= t.min && pts <= t.max) || TIERS[0];

const Tab = ({ label, icon, active, onClick }) => (
  <button onClick={onClick}
    style={{
      display:'flex', alignItems:'center', gap:6, padding:'9px 14px', borderRadius:12,
      border:'none', cursor:'pointer', fontFamily:'inherit', fontSize:12, fontWeight:700,
      transition:'all 0.2s', whiteSpace:'nowrap',
      background: active ? 'var(--primary)' : 'transparent',
      color:      active ? '#fff' : 'var(--text-sub)',
      boxShadow:  active ? '0 3px 12px rgba(var(--primary-rgb),0.35)' : 'none',
    }}>
    {icon}{label}
  </button>
);

const StarPicker = ({ value, onChange }) => (
  <div style={{ display:'flex', gap:4 }}>
    {[1,2,3,4,5].map(s => (
      <button key={s} onClick={() => onChange(s)} style={{ background:'none', border:'none', cursor:'pointer', fontSize:20, padding:0 }}>
        {s <= value ? <FaStar style={{ color:'#f59e0b' }} /> : <FaRegStar style={{ color:'var(--border)' }} />}
      </button>
    ))}
  </div>
);

const ProfileModal = ({ isOpen, onClose, onShowLogin }) => {
  const { user, isGuest, logout, updateUser, clearOrderHistory, addReview } = useAuth();
  const { colorTheme, darkMode, changeColorTheme, toggleDarkMode } = useTheme();

  const [tab, setTab]           = useState('profile');
  const [editing, setEditing]   = useState(false);
  const [form, setForm]         = useState({ name:user?.name||'', email:user?.email||'', phone:user?.phone||'', address:user?.address||'' });
  const [reviewOpen, setReviewOpen] = useState(null);
  const [reviewText, setReviewText] = useState('');
  const [reviewStars, setReviewStars] = useState(5);
  const [removedFavs, setRemovedFavs] = useState([]);
  const fileRef = useRef(null);

  if (!isOpen) return null;

  const orders = (JSON.parse(localStorage.getItem('orderHistory')||'[]')).filter(o => o.userId === user?.email);
  const pts = user?.loyaltyPoints || 0;
  const tier = getTier(pts);
  const nextTier = TIERS[TIERS.findIndex(t => t.name === tier.name) + 1];
  const progress = nextTier ? Math.round(((pts - tier.min) / (nextTier.min - tier.min)) * 100) : 100;

  const handleSave = () => { updateUser({ ...user, ...form }); setEditing(false); };

  const handleImageUpload = e => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = ev => updateUser({ ...user, profileImage: ev.target.result });
    reader.readAsDataURL(file);
  };

  const handleReviewSubmit = order => {
    addReview(order.trackingId, { text:reviewText, stars:reviewStars });
    setReviewOpen(null); setReviewText(''); setReviewStars(5);
    alert('Review submitted! Thank you.');
  };

  const favIds = JSON.parse(localStorage.getItem('favorites')||'[]').filter(id => !removedFavs.includes(id));
  const allFoods = Object.values(foodData).flat();
  const favFoods = allFoods.filter(f => favIds.includes(f.id));

  const removeFav = id => {
    const next = [...removedFavs, id];
    setRemovedFavs(next);
    const saved = JSON.parse(localStorage.getItem('favorites')||'[]').filter(fid => !next.includes(fid));
    localStorage.setItem('favorites', JSON.stringify(saved));
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content card-bg" style={{ maxWidth:540 }} onClick={e => e.stopPropagation()}>

        {/* Header */}
        <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', padding:'18px 20px', borderBottom:'1px solid var(--border)' }}>
          <h2 style={{ fontWeight:800, fontSize:17, color:'var(--text-main)', margin:0, display:'flex', alignItems:'center', gap:8 }}>
            <FaUser style={{ color:'var(--primary)', fontSize:15 }} /> My Profile
          </h2>
          <button onClick={onClose} style={{ width:34, height:34, borderRadius:10, background:'var(--primary-light)', border:'none', cursor:'pointer', display:'flex', alignItems:'center', justifyContent:'center', color:'var(--primary)' }}>
            <FaTimes style={{ fontSize:13 }} />
          </button>
        </div>

        {isGuest ? (
          <div style={{ padding:48, textAlign:'center' }}>
            <div style={{ width:80, height:80, borderRadius:'50%', background:'var(--primary-light)', display:'flex', alignItems:'center', justifyContent:'center', margin:'0 auto 20px' }}>
              <FaUser style={{ color:'var(--primary)', fontSize:32 }} />
            </div>
            <h3 style={{ fontWeight:800, fontSize:18, color:'var(--text-main)', margin:'0 0 8px' }}>Welcome, Guest!</h3>
            <p style={{ color:'var(--text-sub)', fontSize:13, margin:'0 0 24px' }}>Login to access your profile, orders & more</p>
            <button onClick={() => { onClose(); onShowLogin(); }}
              style={{ background:'linear-gradient(135deg,var(--primary),var(--primary-dark))', color:'#fff', border:'none', padding:'13px 36px', borderRadius:14, fontWeight:800, fontSize:14, cursor:'pointer', fontFamily:'inherit', boxShadow:'0 6px 20px rgba(var(--primary-rgb),0.4)' }}>
              Login / Sign Up
            </button>
          </div>
        ) : (
          <>
            {/* ── PREMIUM PROFILE HERO ── */}
            <div style={{ margin:'16px 16px 0', borderRadius:20, padding:20, background:`linear-gradient(135deg, var(--primary), var(--primary-dark))`, position:'relative', overflow:'hidden' }}>
              <div style={{ position:'absolute', top:-30, right:-30, width:120, height:120, borderRadius:'50%', background:'rgba(255,255,255,0.08)' }} />
              <div style={{ display:'flex', alignItems:'center', gap:14, position:'relative', zIndex:1 }}>
                <div style={{ position:'relative', flexShrink:0 }}>
                  <div style={{ width:64, height:64, borderRadius:'50%', overflow:'hidden', background:'rgba(255,255,255,0.2)', display:'flex', alignItems:'center', justifyContent:'center', color:'#fff', fontSize:24, fontWeight:900, border:'3px solid rgba(255,255,255,0.3)' }}>
                    {user?.profileImage
                      ? <img src={user.profileImage} alt="" style={{ width:'100%', height:'100%', objectFit:'cover' }} />
                      : <span>{user?.name?.charAt(0)?.toUpperCase()}</span>}
                  </div>
                  <button onClick={() => fileRef.current.click()}
                    style={{ position:'absolute', bottom:-2, right:-2, width:24, height:24, borderRadius:'50%', background:'#fff', border:'none', cursor:'pointer', display:'flex', alignItems:'center', justifyContent:'center', boxShadow:'0 2px 8px rgba(0,0,0,0.2)' }}>
                    <FaCamera style={{ fontSize:10, color:'var(--primary)' }} />
                  </button>
                  <input ref={fileRef} type="file" accept="image/*" style={{ display:'none' }} onChange={handleImageUpload} />
                </div>
                <div style={{ flex:1, minWidth:0 }}>
                  <p style={{ color:'#fff', fontWeight:900, fontSize:16, margin:'0 0 2px', overflow:'hidden', textOverflow:'ellipsis', whiteSpace:'nowrap' }}>{user?.name}</p>
                  <p style={{ color:'rgba(255,255,255,0.7)', fontSize:11, margin:'0 0 8px' }}>{user?.email}</p>
                  <div style={{ display:'inline-flex', alignItems:'center', gap:5, background:'rgba(255,255,255,0.18)', borderRadius:20, padding:'4px 12px' }}>
                    {(() => { const TI = TIER_ICON_MAP[tier.name]; return TI ? <TI style={{ fontSize:14, color:'#fff' }} /> : null; })()
}
                    <span style={{ color:'#fff', fontSize:11, fontWeight:700 }}>{tier.name} Member</span>
                  </div>
                </div>
                <div style={{ textAlign:'right', flexShrink:0 }}>
                  <p style={{ color:'#fff', fontWeight:900, fontSize:22, margin:'0 0 2px' }}>{pts}</p>
                  <p style={{ color:'rgba(255,255,255,0.65)', fontSize:10, margin:0 }}>Points</p>
                </div>
              </div>

              {/* Progress */}
              {nextTier && (
                <div style={{ marginTop:14, position:'relative', zIndex:1 }}>
                  <div style={{ height:5, borderRadius:99, background:'rgba(255,255,255,0.2)', overflow:'hidden' }}>
                    <div style={{ height:'100%', borderRadius:99, background:'#fff', width:`${progress}%`, transition:'width 1s ease' }} />
                  </div>
                  <div style={{ display:'flex', justifyContent:'space-between', marginTop:4 }}>
                    <span style={{ color:'rgba(255,255,255,0.55)', fontSize:9 }}>{tier.name}</span>
                    <span style={{ color:'rgba(255,255,255,0.8)', fontSize:9, fontWeight:700 }}>{nextTier.min - pts} pts to {nextTier.name}</span>
                    <span style={{ color:'rgba(255,255,255,0.55)', fontSize:9 }}>{nextTier.name}</span>
                  </div>
                </div>
              )}
            </div>

            {/* Stats row */}
            <div style={{ display:'grid', gridTemplateColumns:'repeat(3,1fr)', gap:8, padding:'10px 16px 0' }}>
              {[['Orders', user?.totalOrders||0],['Points', pts],['Member', user?.memberSince||'—']].map(([l,v]) => (
                <div key={l} style={{ background:'var(--bg-base)', borderRadius:12, padding:'10px 8px', textAlign:'center', border:'1px solid var(--border)' }}>
                          <p style={{ fontWeight:900, fontSize:14, color:'var(--primary)', margin:'0 0 2px' }}>{v}</p>
                  <p style={{ color:'var(--text-sub)', fontSize:9, fontWeight:600, textTransform:'uppercase', margin:0 }}>{l}</p>
                </div>
              ))}
            </div>

            {/* Tabs */}
            <div style={{ display:'flex', gap:4, padding:'10px 12px 0', overflowX:'auto' }} className="hide-scrollbar">
              <Tab label="Profile" icon={<FaUser style={{ fontSize:10 }} />} active={tab==='profile'} onClick={() => setTab('profile')} />
              <Tab label="Orders"  icon={<FaBoxOpen style={{ fontSize:10 }} />} active={tab==='orders'} onClick={() => setTab('orders')} />
              <Tab label="Faves"   icon={<FaHeart style={{ fontSize:10 }} />} active={tab==='fav'} onClick={() => setTab('fav')} />
              <Tab label="Loyalty" icon={<FaCrown style={{ fontSize:10 }} />} active={tab==='loyalty'} onClick={() => setTab('loyalty')} />
              <Tab label="Settings" icon={<FaShieldAlt style={{ fontSize:10 }} />} active={tab==='settings'} onClick={() => setTab('settings')} />
            </div>
            <div style={{ height:1, background:'var(--border)', margin:'10px 16px 0' }} />

            {/* Tab Content */}
            <div style={{ padding:'14px 16px 20px', overflowY:'auto', maxHeight:'42vh' }}>

              {/* ── PROFILE ── */}
              {tab === 'profile' && (
                <div style={{ display:'flex', flexDirection:'column', gap:12 }}>
                  {editing ? (
                    <>
                      {[{ label:'Full Name', key:'name' },{ label:'Email', key:'email' },{ label:'Phone', key:'phone' },{ label:'Address', key:'address' }].map(f => (
                        <div key={f.key}>
                          <label style={{ display:'block', fontSize:10, fontWeight:700, color:'var(--text-sub)', textTransform:'uppercase', letterSpacing:0.5, marginBottom:5 }}>{f.label}</label>
                          <input value={form[f.key]} onChange={e => setForm({...form,[f.key]:e.target.value})}
                            style={{ width:'100%', padding:'10px 14px', borderRadius:12, border:'1.5px solid var(--border)', background:'var(--bg-input)', color:'var(--text-main)', fontSize:13, outline:'none', fontFamily:'inherit', transition:'border-color 0.2s' }}
                            onFocus={e => e.target.style.borderColor='var(--primary)'}
                            onBlur={e => e.target.style.borderColor='var(--border)'} />
                        </div>
                      ))}
                      <div style={{ display:'flex', gap:8, paddingTop:4 }}>
                        <button onClick={handleSave} style={{ flex:1, background:'var(--primary)', color:'#fff', border:'none', padding:'11px 0', borderRadius:12, fontWeight:700, fontSize:13, cursor:'pointer', fontFamily:'inherit' }}>Save Changes</button>
                        <button onClick={() => setEditing(false)} style={{ flex:1, background:'var(--primary-light)', color:'var(--primary)', border:'none', padding:'11px 0', borderRadius:12, fontWeight:700, fontSize:13, cursor:'pointer', fontFamily:'inherit' }}>Cancel</button>
                      </div>
                    </>
                  ) : (
                    <>
                      {[{ label:'Name', val:user?.name, icon:<FaUser /> },{ label:'Email', val:user?.email, icon:<FaUser /> },{ label:'Phone', val:user?.phone||'Not set', icon:<FaPhone /> },{ label:'Address', val:user?.address||'Not set', icon:<FaMapMarkerAlt /> }].map(r => (
                        <div key={r.label} style={{ display:'flex', alignItems:'flex-start', gap:12, padding:'12px 14px', background:'var(--bg-base)', borderRadius:14, border:'1px solid var(--border)' }}>
                          <span style={{ color:'var(--primary)', marginTop:2, fontSize:13, flexShrink:0 }}>{r.icon}</span>
                          <div>
                            <p style={{ fontSize:10, color:'var(--text-sub)', fontWeight:600, textTransform:'uppercase', letterSpacing:0.5, margin:'0 0 3px' }}>{r.label}</p>
                            <p style={{ fontSize:13, color:'var(--text-main)', fontWeight:700, margin:0 }}>{r.val}</p>
                          </div>
                        </div>
                      ))}
                      <button onClick={() => setEditing(true)} style={{ width:'100%', display:'flex', alignItems:'center', justifyContent:'center', gap:8, background:'var(--primary)', color:'#fff', border:'none', padding:'12px 0', borderRadius:14, fontWeight:700, fontSize:13, cursor:'pointer', fontFamily:'inherit', marginTop:4 }}>
                        <FaEdit /> Edit Profile
                      </button>
                      <button onClick={() => { logout(); onClose(); }} style={{ width:'100%', display:'flex', alignItems:'center', justifyContent:'center', gap:8, background:'rgba(220,38,38,0.08)', color:'#dc2626', border:'1.5px solid rgba(220,38,38,0.2)', padding:'11px 0', borderRadius:14, fontWeight:700, fontSize:13, cursor:'pointer', fontFamily:'inherit' }}>
                        <FaSignOutAlt /> Logout
                      </button>
                    </>
                  )}
                </div>
              )}

              {/* ── ORDERS ── */}
              {tab === 'orders' && (
                <div>
                  {orders.length === 0 ? (
                    <div style={{ textAlign:'center', padding:'40px 0' }}>
                      <FaBoxOpen style={{ fontSize:36, color:"var(--primary)", opacity:0.35, display:"block", margin:"0 auto 12px" }} />
                      <p style={{ color:'var(--text-sub)', fontSize:13 }}>No orders yet. Start ordering!</p>
                    </div>
                  ) : (
                    <>
                      <div style={{ display:'flex', flexDirection:'column', gap:10, marginBottom:12 }}>
                        {orders.map((o,i) => (
                          <div key={i} style={{ border:'1.5px solid var(--border)', borderRadius:16, padding:14, transition:'border-color 0.2s' }}
                            onMouseEnter={e => e.currentTarget.style.borderColor='var(--primary)'}
                            onMouseLeave={e => e.currentTarget.style.borderColor='var(--border)'}>
                            <div style={{ display:'flex', justifyContent:'space-between', alignItems:'flex-start', marginBottom:8 }}>
                              <div>
                                <p style={{ fontWeight:800, fontSize:13, color:'var(--text-main)', margin:'0 0 2px' }}>#{o.trackingId}</p>
                                <p style={{ fontSize:11, color:'var(--text-sub)', margin:0 }}>{new Date(o.date).toLocaleDateString('en-IN',{day:'2-digit',month:'short',year:'numeric'})}</p>
                              </div>
                              <span style={{ fontSize:11, fontWeight:700, padding:'4px 10px', borderRadius:20, background: o.status==='Delivered'?'rgba(22,163,74,0.12)':'rgba(37,99,235,0.12)', color: o.status==='Delivered'?'#16a34a':'#2563eb' }}>
                                {o.status||'Delivered'}
                              </span>
                            </div>
                            <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:10 }}>
                              <span style={{ fontSize:11, color:'var(--text-sub)' }}>{o.items} item{o.items!==1?'s':''}</span>
                              <span style={{ fontWeight:900, fontSize:14, color:'var(--primary)' }}>₹{((o.total||0)*83).toFixed(0)}</span>
                            </div>
                            <button onClick={() => setReviewOpen(reviewOpen===i?null:i)}
                              style={{ width:'100%', display:'flex', alignItems:'center', justifyContent:'center', gap:6, background:'var(--primary-light)', color:'var(--primary)', border:'none', padding:'8px 0', borderRadius:10, fontSize:11, fontWeight:700, cursor:'pointer', fontFamily:'inherit', transition:'all 0.2s' }}
                              onMouseEnter={e => { e.currentTarget.style.background='var(--primary)'; e.currentTarget.style.color='#fff'; }}
                              onMouseLeave={e => { e.currentTarget.style.background='var(--primary-light)'; e.currentTarget.style.color='var(--primary)'; }}>
                              <FaStar style={{ fontSize:10 }} /> {reviewOpen===i?'Close Review':'Write Review'}
                            </button>
                            {reviewOpen===i && (
                              <div style={{ marginTop:12, paddingTop:12, borderTop:'1px solid var(--border)', display:'flex', flexDirection:'column', gap:10 }}>
                                <StarPicker value={reviewStars} onChange={setReviewStars} />
                                <textarea rows={2} placeholder="Share your experience..." value={reviewText} onChange={e => setReviewText(e.target.value)}
                                  style={{ width:'100%', padding:'8px 12px', borderRadius:10, border:'1.5px solid var(--border)', background:'var(--bg-input)', color:'var(--text-main)', fontSize:12, resize:'none', outline:'none', fontFamily:'inherit' }} />
                                <button onClick={() => handleReviewSubmit(o)}
                                  style={{ background:'var(--primary)', color:'#fff', border:'none', padding:'9px 0', borderRadius:10, fontSize:12, fontWeight:700, cursor:'pointer', fontFamily:'inherit' }}>
                                  Submit Review
                                </button>
                              </div>
                            )}
                          </div>
                        ))}
                      </div>
                      <button onClick={() => { if(window.confirm('Clear all order history?')) clearOrderHistory(); }}
                        style={{ width:'100%', display:'flex', alignItems:'center', justifyContent:'center', gap:6, border:'1.5px solid rgba(220,38,38,0.3)', color:'#dc2626', background:'rgba(220,38,38,0.05)', padding:'10px 0', borderRadius:12, fontSize:12, fontWeight:700, cursor:'pointer', fontFamily:'inherit' }}>
                        <FaTrash style={{ fontSize:10 }} /> Clear History
                      </button>
                    </>
                  )}
                </div>
              )}

              {/* ── FAVOURITES ── */}
              {tab === 'fav' && (
                favFoods.length === 0 ? (
                  <div style={{ textAlign:'center', padding:'40px 0' }}>
                    <FaHeart style={{ fontSize:32, color:"#dc2626", opacity:0.35, display:"block", margin:"0 auto 12px" }} />
                    <p style={{ color:'var(--text-sub)', fontSize:13 }}>No favourites yet. Heart items to save them!</p>
                  </div>
                ) : (
                  <div style={{ display:'flex', flexDirection:'column', gap:10 }}>
                    {favFoods.map(f => (
                      <div key={f.id} style={{ display:'flex', alignItems:'center', gap:12, padding:'10px 12px', border:'1.5px solid var(--border)', borderRadius:16, transition:'all 0.2s' }}
                        onMouseEnter={e => e.currentTarget.style.borderColor='var(--primary)'}
                        onMouseLeave={e => e.currentTarget.style.borderColor='var(--border)'}>
                        <img src={f.image} alt={f.name} style={{ width:52, height:52, borderRadius:12, objectFit:'cover', flexShrink:0 }} />
                        <div style={{ flex:1, minWidth:0 }}>
                          <p style={{ fontWeight:700, fontSize:13, color:'var(--text-main)', margin:'0 0 3px', overflow:'hidden', textOverflow:'ellipsis', whiteSpace:'nowrap' }}>{f.name}</p>
                          <p style={{ color:'var(--text-sub)', fontSize:11, margin:0 }}>{f.description?.slice(0,38)}...</p>
                        </div>
                        <div style={{ display:'flex', flexDirection:'column', alignItems:'flex-end', gap:6, flexShrink:0 }}>
                          <span style={{ fontWeight:800, fontSize:13, color:'var(--primary)' }}>₹{(f.price*83).toFixed(0)}</span>
                          <button onClick={() => removeFav(f.id)}
                            style={{ display:'flex', alignItems:'center', gap:4, background:'rgba(220,38,38,0.08)', color:'#dc2626', border:'none', padding:'4px 8px', borderRadius:8, fontSize:10, fontWeight:700, cursor:'pointer', fontFamily:'inherit', transition:'background 0.2s' }}
                            onMouseEnter={e => e.currentTarget.style.background='rgba(220,38,38,0.18)'}
                            onMouseLeave={e => e.currentTarget.style.background='rgba(220,38,38,0.08)'}>
                            <FaTrash style={{ fontSize:9 }} /> Remove
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )
              )}

              {/* ── LOYALTY ── */}
              {tab === 'loyalty' && <LoyaltyTab />}

              {/* ── SETTINGS ── */}
              {tab === 'settings' && (
                <div style={{ display:'flex', flexDirection:'column', gap:18 }}>
                  {/* Dark/Light */}
                  <div style={{ background:'var(--bg-base)', borderRadius:16, padding:16, border:'1px solid var(--border)' }}>
                    <p style={{ fontSize:10, fontWeight:700, color:'var(--text-sub)', textTransform:'uppercase', letterSpacing:0.5, margin:'0 0 12px' }}>Appearance</p>
                    <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between' }}>
                      <div style={{ display:'flex', alignItems:'center', gap:10 }}>
                        {darkMode ? <FaMoon style={{ color:'var(--primary)', fontSize:16 }} /> : <FaSun style={{ color:'var(--primary)', fontSize:16 }} />}
                        <div>
                          <p style={{ fontWeight:700, fontSize:13, color:'var(--text-main)', margin:0 }}>{darkMode?'Dark Mode':'Light Mode'}</p>
                          <p style={{ color:'var(--text-sub)', fontSize:11, margin:0 }}>Toggle site theme</p>
                        </div>
                      </div>
                      <button onClick={toggleDarkMode}
                        style={{ width:48, height:26, borderRadius:99, border:'none', cursor:'pointer', padding:3, transition:'background 0.3s', background: darkMode ? 'var(--primary)' : '#d1d5db', display:'flex', alignItems:'center', justifyContent: darkMode ? 'flex-end' : 'flex-start' }}>
                        <span style={{ width:20, height:20, borderRadius:'50%', background:'#fff', display:'block', boxShadow:'0 1px 4px rgba(0,0,0,0.2)', transition:'transform 0.3s' }} />
                      </button>
                    </div>
                  </div>

                  {/* Color theme */}
                  <div style={{ background:'var(--bg-base)', borderRadius:16, padding:16, border:'1px solid var(--border)' }}>
                    <p style={{ fontSize:10, fontWeight:700, color:'var(--text-sub)', textTransform:'uppercase', letterSpacing:0.5, margin:'0 0 12px' }}>Accent Color</p>
                    <div style={{ display:'flex', gap:10, flexWrap:'wrap' }}>
                      {COLOR_THEMES.map(t => (
                        <button key={t.name} onClick={() => changeColorTheme(t.name)} title={t.label}
                          style={{ width:36, height:36, borderRadius:'50%', background:t.color, border: colorTheme===t.name ? `3px solid var(--text-main)` : '3px solid transparent', cursor:'pointer', transform: colorTheme===t.name?'scale(1.15)':'scale(1)', transition:'all 0.2s', boxShadow:'0 2px 8px rgba(0,0,0,0.18)', outline: colorTheme===t.name ? '2px solid var(--bg-card)' : 'none', outlineOffset:2 }} />
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default ProfileModal;
