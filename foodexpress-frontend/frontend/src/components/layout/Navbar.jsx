import React, { useState, useEffect, useRef } from 'react';
import {
  FaUtensils, FaShoppingCart, FaUser, FaBars, FaTimes,
  FaHome, FaTh, FaEnvelope, FaSearch,
} from 'react-icons/fa';
import { useCart }  from '../../context/CartContext';
import { useAuth }  from '../../context/AuthContext';
import NotificationBell from '../features/NotificationBell';

export default function Navbar({ onCartClick, onProfileClick, onSearch }) {
  const [scrolled, setScrolled] = useState(false);
  const [drawer,   setDrawer]   = useState(false);
  const [srch,     setSrch]     = useState(false);
  const [q,        setQ]        = useState('');
  const { cartCount }           = useCart();
  const { user, isGuest }       = useAuth();
  const inpRef                  = useRef(null);
  const mobileInpRef            = useRef(null);

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', fn, { passive: true });
    return () => window.removeEventListener('scroll', fn);
  }, []);
  useEffect(() => { document.body.style.overflow = drawer ? 'hidden' : ''; }, [drawer]);
  useEffect(() => { if (srch && inpRef.current) inpRef.current.focus(); }, [srch]);

  const links = [
    { href: '#home',       label: 'Home',       icon: <FaHome /> },
    { href: '#categories', label: 'Categories', icon: <FaTh /> },
    { href: '#contact',    label: 'Contact',    icon: <FaEnvelope /> },
  ];

  const submit = e => {
    e.preventDefault();
    if (q.trim()) { onSearch?.(q.trim()); setSrch(false); setQ(''); }
  };

  const mobileSubmit = e => {
    e.preventDefault();
    const val = mobileInpRef.current?.value?.trim();
    if (val) { onSearch?.(val); setDrawer(false); mobileInpRef.current.value = ''; }
  };

  const iconColor = scrolled ? 'var(--text-main)' : '#fff';

  /* Shared icon button — hover turns primary */
  const IconBtn = ({ onClick, children, badge, title, style = {} }) => (
    <button onClick={onClick} title={title}
      style={{ background:'none', border:'none', cursor:'pointer', padding:'8px 9px', borderRadius:9,
        color: iconColor, transition:'color 0.2s', position:'relative',
        display:'flex', alignItems:'center', ...style }}
      onMouseEnter={e => e.currentTarget.style.color = 'var(--primary)'}
      onMouseLeave={e => e.currentTarget.style.color = iconColor}
    >
      {children}
      {badge > 0 && (
        <span style={{ position:'absolute', top:2, right:2, background:'var(--primary)', color:'#fff',
          width:16, height:16, borderRadius:'50%', fontSize:9, fontWeight:800,
          display:'flex', alignItems:'center', justifyContent:'center' }}>
          {badge > 9 ? '9+' : badge}
        </span>
      )}
    </button>
  );

  return (
    <>
      {/* ════ FULL-SCREEN SEARCH OVERLAY (desktop) ════ */}
      {srch && (
        <div style={{ position:'fixed', inset:0, zIndex:200, background:'rgba(0,0,0,0.55)',
          backdropFilter:'blur(10px)', WebkitBackdropFilter:'blur(10px)',
          display:'flex', alignItems:'flex-start', justifyContent:'center',
          paddingTop:88, animation:'fadeIn 0.2s ease' }}
          onClick={() => { setSrch(false); setQ(''); }}>
          <form onSubmit={submit} onClick={e => e.stopPropagation()}
            style={{ width:'100%', maxWidth:580, margin:'0 20px',
              display:'flex', gap:10, animation:'slideUp 0.25s ease' }}>
            <input ref={inpRef} value={q} onChange={e => setQ(e.target.value)}
              placeholder="Search food, drinks, desserts…"
              style={{ flex:1, padding:'14px 20px', borderRadius:14,
                border:'2px solid var(--primary)', background:'var(--bg-card)',
                color:'var(--text-main)', fontSize:15, outline:'none',
                fontFamily:'inherit', fontWeight:600 }} />
            <button type="submit"
              style={{ background:'var(--primary)', color:'#fff', border:'none',
                borderRadius:14, padding:'0 24px', cursor:'pointer',
                fontWeight:700, fontSize:14, fontFamily:'inherit' }}>
              Search
            </button>
            <button type="button" onClick={() => { setSrch(false); setQ(''); }}
              style={{ background:'rgba(255,255,255,0.12)', color:'#fff', border:'none',
                borderRadius:14, padding:'0 14px', cursor:'pointer', fontSize:18 }}>
              <FaTimes />
            </button>
          </form>
        </div>
      )}

      {/* ════ NAVBAR ════ */}
      <header style={{
        position:'fixed', top:0, left:0, right:0, zIndex:50,
        background:           scrolled ? 'var(--nav)' : 'transparent',
        backdropFilter:       scrolled ? 'blur(20px)' : 'none',
        WebkitBackdropFilter: scrolled ? 'blur(20px)' : 'none',
        boxShadow:            scrolled ? '0 1px 24px rgba(0,0,0,0.10)' : 'none',
        transition:'background 0.4s, box-shadow 0.4s',
      }}>
        <div style={{ maxWidth:1280, margin:'0 auto', padding:'0 16px' }}>
          <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', height:64 }}>

            {/* ── LOGO ── */}
            <a href="#home" style={{ display:'flex', alignItems:'center', gap:9,
              textDecoration:'none', flexShrink:0 }}>
              <div style={{ width:34, height:34, background:'var(--primary)', borderRadius:9,
                display:'flex', alignItems:'center', justifyContent:'center',
                boxShadow:'0 3px 12px rgba(0,0,0,0.22)' }}>
                <FaUtensils style={{ color:'#fff', fontSize:13 }} />
              </div>
              <span style={{ fontWeight:800, fontSize:'clamp(14px,2.4vw,17px)',
                color: scrolled ? 'var(--text-main)' : '#fff', transition:'color 0.3s' }}>
                Food<span style={{ color:'var(--primary)' }}>Express</span>
              </span>
            </a>

            {/* ── CENTER NAV (desktop ≥1024px) ── */}
            <nav className="fe-desktop-nav"
              style={{ position:'absolute', left:'50%', transform:'translateX(-50%)',
                display:'none', gap:30, alignItems:'center' }}>
              {links.map(l => (
                <a key={l.href} href={l.href}
                  style={{ display:'flex', alignItems:'center', gap:6, fontSize:13,
                    fontWeight:700, textDecoration:'none',
                    color: scrolled ? 'var(--text-main)' : '#fff', transition:'color 0.2s' }}
                  onMouseEnter={e => e.currentTarget.style.color = 'var(--primary)'}
                  onMouseLeave={e => e.currentTarget.style.color = scrolled ? 'var(--text-main)' : '#fff'}
                >
                  <span style={{ color:'var(--primary)', fontSize:12 }}>{l.icon}</span>
                  {l.label}
                </a>
              ))}
            </nav>

            {/* ── RIGHT ACTIONS ── */}
            <div style={{ display:'flex', alignItems:'center', gap:0 }}>

              {/* Search icon — DESKTOP always, MOBILE/TABLET only in drawer */}
              <span className="fe-desktop-icon">
                <IconBtn onClick={() => setSrch(v => !v)} title="Search">
                  <FaSearch style={{ fontSize:15 }} />
                </IconBtn>
              </span>

              {/* Notifications — DESKTOP only */}
              <span className="fe-desktop-icon" style={{ display:'none', color:iconColor }}>
                <NotificationBell iconColor={iconColor} />
              </span>

              {/* Cart — DESKTOP only (shown in drawer on mobile) */}
              <span className="fe-desktop-icon">
                <IconBtn onClick={onCartClick} badge={cartCount} title="Cart">
                  <FaShoppingCart style={{ fontSize:16 }} />
                </IconBtn>
              </span>

              {/* Profile avatar — DESKTOP only */}
              <span className="fe-desktop-icon">
                <IconBtn onClick={onProfileClick} title="Profile">
                  {user?.profileImage && !isGuest
                    ? <img src={user.profileImage} alt=""
                        style={{ width:28, height:28, borderRadius:'50%',
                          objectFit:'cover', border:'2px solid var(--primary)' }} />
                    : <FaUser style={{ fontSize:15 }} />}
                </IconBtn>
              </span>

              {/* ── MOBILE/TABLET: Search icon + Hamburger ── */}
              {/* Search icon — visible on tablet+mobile, hidden on desktop */}
              <span className="fe-mobile-icon">
                <IconBtn onClick={() => setSrch(v => !v)} title="Search">
                  <FaSearch style={{ fontSize:15 }} />
                </IconBtn>
              </span>

              {/* Cart badge visible on mobile too */}
              <span className="fe-mobile-icon">
                <IconBtn onClick={onCartClick} badge={cartCount} title="Cart">
                  <FaShoppingCart style={{ fontSize:16 }} />
                </IconBtn>
              </span>

              {/* Hamburger — tablet/mobile only */}
              <button className="fe-hamburger"
                onClick={() => setDrawer(true)}
                style={{ background:'none', border:'none', cursor:'pointer',
                  padding:'8px 7px', color:iconColor, display:'none',
                  alignItems:'center', transition:'color 0.2s' }}
                onMouseEnter={e => e.currentTarget.style.color = 'var(--primary)'}
                onMouseLeave={e => e.currentTarget.style.color = iconColor}
              >
                <FaBars style={{ fontSize:19 }} />
              </button>
            </div>
          </div>
        </div>

        {/* ── Responsive rules ── */}
        <style>{`
          /* Desktop (≥1024px): show all icons, hide mobile-only */
          @media (min-width: 1024px) {
            .fe-desktop-nav    { display: flex !important; }
            .fe-desktop-icon   { display: flex !important; }
            .fe-mobile-icon    { display: none  !important; }
            .fe-hamburger      { display: none  !important; }
          }
          /* Tablet & Mobile (<1024px): show only search + cart + hamburger */
          @media (max-width: 1023px) {
            .fe-desktop-nav    { display: none  !important; }
            .fe-desktop-icon   { display: none  !important; }
            .fe-mobile-icon    { display: flex  !important; }
            .fe-hamburger      { display: flex  !important; }
          }
        `}</style>
      </header>

      {/* ════ DRAWER OVERLAY ════ */}
      {drawer && (
        <>
          <div style={{ position:'fixed', inset:0, zIndex:55,
            background:'rgba(0,0,0,0.55)', backdropFilter:'blur(6px)',
            WebkitBackdropFilter:'blur(6px)' }}
            onClick={() => setDrawer(false)} />

          <aside style={{ position:'fixed', top:0, right:0, bottom:0, zIndex:60,
            width:290, background:'var(--bg-card)',
            boxShadow:'-8px 0 40px rgba(0,0,0,0.25)',
            display:'flex', flexDirection:'column',
            animation:'slideRight 0.3s cubic-bezier(0.4,0,0.2,1)' }}>

            {/* Drawer header */}
            <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between',
              padding:'18px 20px', borderBottom:'1px solid var(--border)', flexShrink:0 }}>
              <div style={{ display:'flex', alignItems:'center', gap:8 }}>
                <div style={{ width:30, height:30, background:'var(--primary)', borderRadius:8,
                  display:'flex', alignItems:'center', justifyContent:'center' }}>
                  <FaUtensils style={{ color:'#fff', fontSize:12 }} />
                </div>
                <span style={{ fontWeight:800, fontSize:15, color:'var(--text-main)' }}>
                  Food<span style={{ color:'var(--primary)' }}>Express</span>
                </span>
              </div>
              <button onClick={() => setDrawer(false)}
                style={{ background:'var(--primary-light)', border:'none', cursor:'pointer',
                  width:32, height:32, borderRadius:9, display:'flex', alignItems:'center',
                  justifyContent:'center', color:'var(--primary)' }}>
                <FaTimes style={{ fontSize:14 }} />
              </button>
            </div>

            {/* Drawer search */}
            <div style={{ padding:'14px 16px', borderBottom:'1px solid var(--border)', flexShrink:0 }}>
              <form onSubmit={mobileSubmit}
                style={{ display:'flex', gap:8, background:'var(--bg-input)',
                  borderRadius:12, padding:'8px 12px', border:'1.5px solid var(--border)' }}>
                <FaSearch style={{ color:'var(--text-sub)', fontSize:12, flexShrink:0, alignSelf:'center' }} />
                <input ref={mobileInpRef} placeholder="Search food…"
                  style={{ flex:1, background:'transparent', border:'none', outline:'none',
                    fontSize:13, color:'var(--text-main)', fontFamily:'inherit', fontWeight:500 }}
                  onFocus={e => e.target.closest('form').style.borderColor='var(--primary)'}
                  onBlur={e => e.target.closest('form').style.borderColor='var(--border)'} />
                <button type="submit"
                  style={{ background:'var(--primary)', color:'#fff', border:'none',
                    borderRadius:8, padding:'5px 12px', cursor:'pointer', flexShrink:0 }}>
                  <FaSearch style={{ fontSize:11 }} />
                </button>
              </form>
            </div>

            {/* Drawer nav links */}
            <nav style={{ flex:1, padding:'10px 12px', overflowY:'auto' }}>
              {links.map(l => (
                <a key={l.href} href={l.href} onClick={() => setDrawer(false)}
                  style={{ display:'flex', alignItems:'center', gap:12, padding:'12px 14px',
                    borderRadius:12, textDecoration:'none', color:'var(--text-main)',
                    fontWeight:600, fontSize:14, marginBottom:3, transition:'all 0.18s' }}
                  onMouseEnter={e => { e.currentTarget.style.background='var(--primary-light)'; e.currentTarget.style.color='var(--primary)'; }}
                  onMouseLeave={e => { e.currentTarget.style.background='none'; e.currentTarget.style.color='var(--text-main)'; }}>
                  <span style={{ color:'var(--primary)', fontSize:14, width:20, textAlign:'center', flexShrink:0 }}>
                    {l.icon}
                  </span>
                  {l.label}
                </a>
              ))}

              {/* Notifications in drawer */}
              {!isGuest && (
                <div style={{ padding:'8px 14px' }}>
                  <NotificationBell iconColor="var(--text-main)" inDrawer />
                </div>
              )}
            </nav>

            {/* Drawer bottom actions */}
            <div style={{ padding:'14px 16px', borderTop:'1px solid var(--border)',
              display:'flex', gap:10, flexShrink:0 }}>
              <button onClick={() => { onProfileClick(); setDrawer(false); }}
                style={{ flex:1, display:'flex', alignItems:'center', justifyContent:'center',
                  gap:8, padding:'11px 0', borderRadius:12, background:'var(--primary-light)',
                  color:'var(--primary)', border:'none', cursor:'pointer',
                  fontWeight:700, fontSize:13, fontFamily:'inherit', transition:'all 0.2s' }}
                onMouseEnter={e => { e.currentTarget.style.background='var(--primary)'; e.currentTarget.style.color='#fff'; }}
                onMouseLeave={e => { e.currentTarget.style.background='var(--primary-light)'; e.currentTarget.style.color='var(--primary)'; }}>
                <FaUser style={{ fontSize:13 }} />
                {isGuest ? 'Login' : (user?.name?.split(' ')[0] || 'Profile')}
              </button>

              <button onClick={() => { onCartClick(); setDrawer(false); }}
                style={{ position:'relative', padding:'11px 18px', borderRadius:12,
                  background:'var(--primary)', color:'#fff', border:'none', cursor:'pointer',
                  transition:'opacity 0.2s' }}
                onMouseEnter={e => e.currentTarget.style.opacity='0.85'}
                onMouseLeave={e => e.currentTarget.style.opacity='1'}>
                <FaShoppingCart style={{ fontSize:16 }} />
                {cartCount > 0 && (
                  <span style={{ position:'absolute', top:-5, right:-5, background:'#fff',
                    color:'var(--primary)', width:18, height:18, borderRadius:'50%',
                    fontSize:9, fontWeight:900, display:'flex', alignItems:'center',
                    justifyContent:'center', border:'2px solid var(--primary)' }}>
                    {cartCount}
                  </span>
                )}
              </button>
            </div>
          </aside>
        </>
      )}

      <style>{`
        @keyframes slideRight {
          from { transform: translateX(100%); opacity: 0; }
          to   { transform: translateX(0);    opacity: 1; }
        }
        @keyframes fadeIn  { from { opacity: 0 } to { opacity: 1 } }
        @keyframes slideUp { from { opacity: 0; transform: translateY(20px) } to { opacity: 1; transform: none } }
      `}</style>
    </>
  );
}
