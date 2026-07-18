import React, { useState, useEffect, useRef } from 'react';
import { FaBell, FaCheckDouble, FaShoppingBag, FaStar, FaGift, FaTimes } from 'react-icons/fa';
import { useAuth } from '../../context/AuthContext';
import { notificationAPI } from '../../services/api';

const typeIcon = (type) => {
  if (type?.includes('ORDER'))   return <FaShoppingBag style={{ color:'var(--primary)' }} />;
  if (type?.includes('LOYALTY')) return <FaGift        style={{ color:'var(--primary)' }} />;
  if (type?.includes('REVIEW'))  return <FaStar        style={{ color:'var(--primary)' }} />;
  return                                <FaBell        style={{ color:'var(--primary)' }} />;
};

const timeAgo = (d) => {
  const s = (Date.now() - new Date(d)) / 1000;
  if (s < 60)    return 'just now';
  if (s < 3600)  return `${Math.floor(s/60)}m ago`;
  if (s < 86400) return `${Math.floor(s/3600)}h ago`;
  return `${Math.floor(s/86400)}d ago`;
};

/* ── inDrawer: renders compact inline list (for mobile drawer) ── */
const NotificationBell = ({ iconColor, inDrawer = false }) => {
  const { isGuest } = useAuth();
  const [unread, setUnread]   = useState(0);
  const [notifs, setNotifs]   = useState([]);
  const [open,   setOpen]     = useState(false);
  const [loading, setLoading] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    if (isGuest) return;
    const fetch = async () => {
      try { const r = await notificationAPI.getUnread(); setUnread(r.data.data.unreadCount || 0); } catch {}
    };
    fetch();
    const id = setInterval(fetch, 30000);
    return () => clearInterval(id);
  }, [isGuest]);

  useEffect(() => {
    const h = (e) => { if (ref.current && !ref.current.contains(e.target)) setOpen(false); };
    document.addEventListener('mousedown', h);
    return () => document.removeEventListener('mousedown', h);
  }, []);

  if (isGuest) return null;

  const handleOpen = async () => {
    if (open) { setOpen(false); return; }
    setOpen(true);
    setLoading(true);
    try {
      const r = await notificationAPI.getAll();
      setNotifs(r.data.data || []);
      if (unread > 0) { await notificationAPI.markAllRead(); setUnread(0); }
    } catch {}
    setLoading(false);
  };

  /* ── Compact inline version for mobile drawer ── */
  if (inDrawer) {
    return (
      <div>
        <button onClick={handleOpen} style={{
          display:'flex', alignItems:'center', gap:8, width:'100%',
          background:'none', border:'none', cursor:'pointer', padding:'8px 0', fontFamily:'inherit',
          color:'var(--text-main)',
        }}>
          <span style={{ width:30, height:30, background:'var(--primary-light)', borderRadius:8, display:'flex', alignItems:'center', justifyContent:'center', color:'var(--primary)', fontSize:13, position:'relative', flexShrink:0 }}>
            <FaBell />
            {unread > 0 && <span style={{ position:'absolute', top:-4, right:-4, background:'var(--primary)', color:'#fff', fontSize:8, fontWeight:700, borderRadius:99, width:14, height:14, display:'flex', alignItems:'center', justifyContent:'center' }}>{unread}</span>}
          </span>
          <span style={{ fontWeight:600, fontSize:13 }}>Notifications {unread > 0 ? `(${unread})` : ''}</span>
        </button>
        {open && (
          <div style={{ background:'var(--bg-input)', borderRadius:12, marginTop:4, maxHeight:200, overflowY:'auto', border:'1px solid var(--border)' }}>
            {loading ? (
              <div style={{ padding:16, textAlign:'center' }}><div className="animate-spin" style={{ width:18, height:18, border:'2px solid var(--primary)', borderTopColor:'transparent', borderRadius:'50%', margin:'auto' }} /></div>
            ) : notifs.length === 0 ? (
              <p style={{ padding:'12px 14px', color:'var(--text-sub)', fontSize:12, textAlign:'center' }}>No notifications</p>
            ) : notifs.slice(0,5).map(n => (
              <div key={n.id} style={{ padding:'10px 12px', borderBottom:'1px solid var(--border)', display:'flex', gap:8 }}>
                <div style={{ width:28, height:28, borderRadius:'50%', background:'var(--bg-card)', display:'flex', alignItems:'center', justifyContent:'center', flexShrink:0, fontSize:12 }}>{typeIcon(n.notificationType)}</div>
                <div style={{ flex:1, minWidth:0 }}>
                  <p style={{ fontSize:11, fontWeight:600, color:'var(--text-main)', margin:0, lineHeight:1.3 }}>{n.title}</p>
                  <p style={{ fontSize:10, color:'var(--text-sub)', margin:'2px 0 0' }}>{timeAgo(n.createdAt)}</p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    );
  }

  /* ── Desktop dropdown bell ── */
  return (
    <div ref={ref} style={{ position:'relative' }}>
      <button onClick={handleOpen} style={{
        background:'none', border:'none', cursor:'pointer', padding:'8px 9px', borderRadius:9,
        color: iconColor || 'var(--text-main)',
        transition:'background 0.2s',
        display:'flex', alignItems:'center', justifyContent:'center', position:'relative',
      }}
        onMouseEnter={e => e.currentTarget.style.background='rgba(var(--primary-rgb),0.12)'}
        onMouseLeave={e => e.currentTarget.style.background='none'}
        title="Notifications"
      >
        {/* SAME SIZE as other nav icons */}
        <FaBell style={{ fontSize:18 }} />
        {unread > 0 && (
          <span style={{
            position:'absolute', top:4, right:4,
            background:'var(--primary)', color:'#fff', fontSize:9, fontWeight:700,
            borderRadius:99, minWidth:16, height:16, padding:'0 3px',
            display:'flex', alignItems:'center', justifyContent:'center',
          }}>
            {unread > 9 ? '9+' : unread}
          </span>
        )}
      </button>

      {open && (
        <div className="notif-dropdown" style={{
          position:'absolute', right:0, top:46, width:300,
          background:'var(--bg-card)', borderRadius:16, border:'1px solid var(--border)',
          boxShadow:'0 12px 48px rgba(0,0,0,0.22)', zIndex:999,
          display:'flex', flexDirection:'column', maxHeight:380, overflow:'hidden',
        }}>
          <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', padding:'12px 14px', borderBottom:'1px solid var(--border)', flexShrink:0 }}>
            <span style={{ fontWeight:700, color:'var(--text-main)', fontSize:13 }}>Notifications</span>
            <button onClick={() => setOpen(false)} style={{ background:'none', border:'none', cursor:'pointer', color:'var(--text-sub)', padding:4, display:'flex' }}><FaTimes style={{ fontSize:11 }} /></button>
          </div>
          <div style={{ overflowY:'auto', flex:1 }}>
            {loading ? (
              <div style={{ padding:20, textAlign:'center' }}><div className="animate-spin" style={{ width:20, height:20, border:'2px solid var(--primary)', borderTopColor:'transparent', borderRadius:'50%', margin:'auto' }} /></div>
            ) : notifs.length === 0 ? (
              <div style={{ padding:28, textAlign:'center' }}>
                <FaBell style={{ fontSize:32, color:'var(--primary)', opacity:0.2, display:'block', margin:'0 auto 8px' }} />
                <p style={{ color:'var(--text-sub)', fontSize:12 }}>No notifications yet</p>
              </div>
            ) : notifs.map(n => (
              <div key={n.id} style={{
                display:'flex', gap:10, padding:'10px 14px', borderBottom:'1px solid var(--border)',
                background: !n.isRead ? 'var(--primary-light)' : 'transparent',
              }}>
                <div style={{ width:32, height:32, borderRadius:'50%', background:'var(--bg-base)', display:'flex', alignItems:'center', justifyContent:'center', flexShrink:0, fontSize:13 }}>{typeIcon(n.notificationType)}</div>
                <div style={{ flex:1, minWidth:0 }}>
                  <p style={{ fontSize:12, fontWeight:600, color:'var(--text-main)', margin:0, lineHeight:1.3 }}>{n.title}</p>
                  <p style={{ fontSize:11, color:'var(--text-sub)', margin:'2px 0 0', lineHeight:1.3 }}>{n.message}</p>
                  <p style={{ fontSize:10, color:'var(--text-sub)', opacity:0.6, marginTop:3 }}>{timeAgo(n.createdAt)}</p>
                </div>
                {!n.isRead && <span style={{ width:7, height:7, borderRadius:'50%', background:'var(--primary)', flexShrink:0, marginTop:5 }} />}
              </div>
            ))}
          </div>
          {notifs.length > 0 && (
            <div style={{ padding:'8px 14px', borderTop:'1px solid var(--border)', textAlign:'center', flexShrink:0 }}>
              <FaCheckDouble style={{ fontSize:10, color:'var(--primary)', marginRight:4 }} />
              <span style={{ fontSize:10, color:'var(--text-sub)' }}>All caught up</span>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default NotificationBell;
