import React, { useState, useEffect } from 'react';
import {
  FaTimes, FaEye, FaEyeSlash, FaUtensils,
  FaUser, FaEnvelope, FaLock, FaSignInAlt, FaUserPlus,
  FaCheckCircle, FaExclamationTriangle, FaWifi, FaServer,
  FaRedo,
} from 'react-icons/fa';
import { useAuth } from '../../context/AuthContext';

const BASE_URL = process.env.REACT_APP_API_BASE_URL || 'http://localhost:8080/api';

/* ─────────────────────────────────────────────────────────────────
   SERVER HEALTH HOOK
   Polls every 12 s. status: 'checking' | 'online' | 'offline'
───────────────────────────────────────────────────────────────── */
const useServerStatus = () => {
  const [status, setStatus] = useState('checking');

  const check = async () => {
    try {
      const res = await fetch(`${BASE_URL}/health`, {
        signal: AbortSignal.timeout(3500),
      });
      setStatus(res.ok ? 'online' : 'offline');
    } catch {
      setStatus('offline');
    }
  };

  useEffect(() => {
    check();
    const t = setInterval(check, 12000);
    return () => clearInterval(t);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return { status, recheck: check };
};

/* ─────────────────────────────────────────────────────────────────
   GOOGLE SVG ICON
───────────────────────────────────────────────────────────────── */
const GoogleIcon = () => (
  <svg width="15" height="15" viewBox="0 0 18 18" fill="none" style={{ flexShrink:0 }}>
    <path d="M17.64 9.2c0-.637-.057-1.251-.164-1.84H9v3.481h4.844c-.209 1.125-.843 2.078-1.796 2.717v2.258h2.908C16.702 14.433 17.64 11.92 17.64 9.2z" fill="#4285F4"/>
    <path d="M9 18c2.43 0 4.467-.806 5.956-2.18l-2.908-2.259c-.806.54-1.837.86-3.048.86-2.344 0-4.328-1.584-5.036-3.711H.957v2.332C2.438 15.983 5.482 18 9 18z" fill="#34A853"/>
    <path d="M3.964 10.71A5.41 5.41 0 0 1 3.682 9c0-.593.102-1.17.282-1.71V4.958H.957A8.996 8.996 0 0 0 0 9c0 1.452.348 2.827.957 4.042l3.007-2.332z" fill="#FBBC05"/>
    <path d="M9 3.58c1.321 0 2.508.454 3.44 1.345l2.582-2.58C13.463.891 11.426 0 9 0 5.482 0 2.438 2.017.957 4.958L3.964 6.29C4.672 4.163 6.656 3.58 9 3.58z" fill="#EA4335"/>
  </svg>
);

/* ─────────────────────────────────────────────────────────────────
   INPUT FIELD
───────────────────────────────────────────────────────────────── */
const Field = ({ label, icon, type = 'text', placeholder, value, onChange, rightEl, disabled }) => (
  <div>
    <label style={{
      fontSize:11, fontWeight:700, color:'var(--text-sub)', marginBottom:5,
      display:'block', textTransform:'uppercase', letterSpacing:0.5,
    }}>
      {label}
    </label>
    <div style={{ position:'relative', display:'flex', alignItems:'center' }}>
      <span style={{ position:'absolute', left:12, color:'var(--text-sub)', fontSize:13, pointerEvents:'none', zIndex:1 }}>
        {icon}
      </span>
      <input
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        disabled={disabled}
        required
        onFocus={e  => !disabled && (e.target.style.borderColor = 'var(--primary)')}
        onBlur={e   => (e.target.style.borderColor = 'var(--border)')}
        style={{
          width:'100%', padding:'11px 38px 11px 36px', borderRadius:12,
          fontSize:13, background: disabled ? 'var(--bg-base)' : 'var(--bg-input)',
          color: disabled ? 'var(--text-sub)' : 'var(--text-main)',
          border:'1.5px solid var(--border)', outline:'none',
          fontFamily:'inherit', boxSizing:'border-box',
          transition:'border-color 0.2s', fontWeight:500,
          cursor: disabled ? 'not-allowed' : 'text',
          opacity: disabled ? 0.6 : 1,
        }}
      />
      {rightEl && !disabled && (
        <span style={{ position:'absolute', right:10 }}>{rightEl}</span>
      )}
    </div>
  </div>
);

/* ─────────────────────────────────────────────────────────────────
   OFFLINE WALL — shown when backend is unreachable
───────────────────────────────────────────────────────────────── */
const OfflineWall = ({ onRetry, isRetrying }) => (
  <div style={{
    display:'flex', flexDirection:'column', alignItems:'center',
    justifyContent:'center', padding:'36px 24px 28px', textAlign:'center',
    gap:0,
  }}>
    {/* Icon */}
    <div style={{
      width:72, height:72, borderRadius:'50%',
      background:'rgba(220,38,38,0.08)',
      display:'flex', alignItems:'center', justifyContent:'center',
      marginBottom:18, border:'2px solid rgba(220,38,38,0.15)',
    }}>
      <FaServer style={{ fontSize:28, color:'#dc2626', opacity:0.75 }} />
    </div>

    <h3 style={{ fontWeight:900, fontSize:17, color:'var(--text-main)', margin:'0 0 8px' }}>
      Server is Offline
    </h3>
    <p style={{ color:'var(--text-sub)', fontSize:13, lineHeight:1.6, margin:'0 0 6px', maxWidth:280 }}>
      Our server is currently unreachable. Login and signup are only available when the server is connected.
    </p>
    <p style={{ color:'var(--text-sub)', fontSize:11, margin:'0 0 24px' }}>
      Please try again in a moment.
    </p>

    {/* Status pill */}
    <div style={{
      display:'inline-flex', alignItems:'center', gap:7,
      background:'rgba(220,38,38,0.08)', border:'1px solid rgba(220,38,38,0.2)',
      borderRadius:40, padding:'6px 14px', marginBottom:20,
    }}>
      <span style={{
        width:7, height:7, borderRadius:'50%', background:'#dc2626',
        animation:'pulse-dot 1.4s infinite', flexShrink:0,
      }} />
      <span style={{ fontSize:11, fontWeight:700, color:'#dc2626' }}>Server Offline</span>
    </div>

    {/* Retry button */}
    <button
      onClick={onRetry}
      disabled={isRetrying}
      style={{
        display:'inline-flex', alignItems:'center', gap:7,
        padding:'10px 24px', borderRadius:12,
        background: isRetrying ? 'var(--bg-base)' : 'var(--primary)',
        color: isRetrying ? 'var(--text-sub)' : '#fff',
        border:'none', cursor: isRetrying ? 'wait' : 'pointer',
        fontSize:13, fontWeight:700, fontFamily:'inherit',
        transition:'all 0.2s', boxShadow: isRetrying ? 'none' : '0 4px 16px rgba(var(--primary-rgb),0.35)',
      }}
    >
      {isRetrying
        ? <><span style={{ width:13, height:13, border:'2px solid var(--text-sub)', borderTopColor:'transparent', borderRadius:'50%', display:'inline-block', animation:'spin 0.7s linear infinite' }} /> Checking…</>
        : <><FaRedo style={{ fontSize:11 }} /> Retry Connection</>
      }
    </button>
  </div>
);

/* ─────────────────────────────────────────────────────────────────
   CHECKING STATE — shown on first load while probing server
───────────────────────────────────────────────────────────────── */
const CheckingState = () => (
  <div style={{
    display:'flex', flexDirection:'column', alignItems:'center',
    justifyContent:'center', padding:'48px 24px', gap:14, textAlign:'center',
  }}>
    <div style={{
      width:56, height:56, borderRadius:'50%',
      background:'var(--primary-light)',
      display:'flex', alignItems:'center', justifyContent:'center',
    }}>
      <FaWifi style={{ fontSize:22, color:'var(--primary)' }} />
    </div>
    <div>
      <p style={{ fontWeight:800, fontSize:15, color:'var(--text-main)', margin:'0 0 4px' }}>
        Checking Server…
      </p>
      <p style={{ color:'var(--text-sub)', fontSize:12, margin:0 }}>
        Verifying backend connection before login
      </p>
    </div>
    <div style={{ display:'flex', gap:5, marginTop:4 }}>
      {[0,1,2].map(i => (
        <span key={i} style={{
          width:7, height:7, borderRadius:'50%', background:'var(--primary)',
          animation:`bounce-dot 1.2s ease ${i * 0.18}s infinite`,
        }} />
      ))}
    </div>
  </div>
);

/* ═══════════════════════════════════════════════════════════════
   MAIN COMPONENT
═══════════════════════════════════════════════════════════════ */
export default function LoginModal({ isOpen, onClose }) {
  const [tab,       setTab]      = useState('login');
  const [name,      setName]     = useState('');
  const [email,     setEmail]    = useState('');
  const [pass,      setPass]     = useState('');
  const [rePass,    setRePass]   = useState('');
  const [showP,     setShowP]    = useState(false);
  const [showRP,    setShowRP]   = useState(false);
  const [error,     setError]    = useState('');
  const [toast,     setToast]    = useState(null);
  const [loading,   setLoading]  = useState(false);
  const [retrying,  setRetrying] = useState(false);

  const { login, signup } = useAuth();
  const { status, recheck } = useServerStatus();

  // Reset form whenever modal opens
  useEffect(() => {
    if (isOpen) {
      setTab('login'); setError('');
      setName(''); setEmail(''); setPass(''); setRePass('');
    }
  }, [isOpen]);

  if (!isOpen) return null;

  /* ── Helpers ── */
  const showToast = (msg, type = 'success') => {
    setToast({ msg, type });
    setTimeout(() => setToast(null), 3000);
  };

  const switchTab = t => {
    setTab(t); setError('');
    setName(''); setEmail(''); setPass(''); setRePass('');
  };

  const eyeBtn = (show, toggle) => (
    <button type="button" onClick={toggle}
      style={{ background:'none', border:'none', cursor:'pointer', color:'var(--text-sub)', padding:2, display:'flex' }}>
      {show ? <FaEyeSlash style={{ fontSize:14 }} /> : <FaEye style={{ fontSize:14 }} />}
    </button>
  );

  /* ── Retry handler ── */
  const handleRetry = async () => {
    setRetrying(true);
    await recheck();
    setRetrying(false);
  };

  /* ── Form submit — only reachable when server is online ── */
  const handleSubmit = async e => {
    if (e?.preventDefault) e.preventDefault();

    // Hard guard: should never reach here if offline, but safety net
    if (status !== 'online') {
      setError('Server is offline. Please try again later.');
      return;
    }

    setError('');
    if (tab === 'signup' && pass !== rePass)   { setError('Passwords do not match.'); return; }
    if (tab === 'signup' && pass.length < 6)   { setError('Password must be at least 6 characters.'); return; }
    if (!email.trim() || !pass.trim())         { setError('Please fill in all required fields.'); return; }

    setLoading(true);
    try {
      if (tab === 'login') {
        const ok = await login(email, pass);
        if (ok)  { showToast('Welcome back!'); setTimeout(onClose, 1300); }
        else     { setError('Invalid email or password. Please try again.'); }
      } else {
        const ok = await signup(name, email, pass);
        if (ok === 'duplicate')   setError('This email is already registered. Try logging in.');
        else if (ok)              { showToast('Account created! Welcome.'); setTimeout(onClose, 1300); }
        else                      setError('Signup failed. Please try again.');
      }
    } catch {
      setError('Something went wrong. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  /* ── Social login — also blocked if offline ── */
  const handleSocial = async provider => {
    if (status !== 'online') return;
    setLoading(true);
    const demoEmail = `${provider.toLowerCase()}_user@demo.com`;
    const demoName  = `${provider} User`;
    try {
      let ok = await login(demoEmail, 'social123');
      if (!ok) ok = await signup(demoName, demoEmail, 'social123');
      if (ok && ok !== 'duplicate') { showToast(`Signed in with ${provider}!`); setTimeout(onClose, 1300); }
    } catch {}
    setLoading(false);
  };

  /* ── Status badge config ── */
  const statusConfig = {
    online:   { bg:'rgba(22,163,74,0.08)',  dot:'#16a34a', text:'Server Online',   color:'#16a34a' },
    offline:  { bg:'rgba(220,38,38,0.08)',  dot:'#dc2626', text:'Server Offline',  color:'#dc2626' },
    checking: { bg:'rgba(245,158,11,0.08)', dot:'#f59e0b', text:'Checking…',       color:'#f59e0b' },
  };
  const sc = statusConfig[status] || statusConfig.checking;
  // const isBlocked = status !== 'online';   // form disabled when offline or still checking

  return (
    <>
      {/* ── Toast ── */}
      {toast && (
        <div style={{
          position:'fixed', top:18, left:'50%', transform:'translateX(-50%)', zIndex:9999,
          display:'flex', alignItems:'center', gap:8,
          background: toast.type === 'success' ? '#16a34a' : '#dc2626',
          color:'#fff', padding:'11px 22px', borderRadius:40,
          fontSize:13, fontWeight:700, boxShadow:'0 8px 32px rgba(0,0,0,0.22)',
          animation:'slideDown 0.3s ease', whiteSpace:'nowrap',
        }}>
          <FaCheckCircle style={{ fontSize:14 }} /> {toast.msg}
        </div>
      )}

      {/* ── Modal overlay ── */}
      <div className="modal-overlay" onClick={onClose}>
        <div className="modal-content card-bg" onClick={e => e.stopPropagation()} style={{ maxWidth:420 }}>

          {/* ── Status banner (always visible at top) ── */}
          <div style={{
            display:'flex', alignItems:'center', gap:9, padding:'9px 18px',
            background: sc.bg, borderBottom:'1px solid var(--border)',
          }}>
            <span style={{
              width:8, height:8, borderRadius:'50%', background: sc.dot, flexShrink:0,
              animation: status === 'checking' ? 'pulse-dot 1s infinite' : status === 'online' ? 'none' : 'pulse-dot 1.4s infinite',
            }} />
            <span style={{ fontSize:11, fontWeight:700, color: sc.color, flex:1 }}>
              {sc.text}
            </span>
            {/* Live indicator dot for online */}
            {status === 'online' && (
              <span style={{
                fontSize:9, fontWeight:700, color:'#16a34a',
                background:'rgba(22,163,74,0.12)', padding:'2px 8px', borderRadius:20,
                display:'flex', alignItems:'center', gap:4,
              }}>
                <span style={{ width:5, height:5, borderRadius:'50%', background:'#16a34a', display:'inline-block' }} />
                Connected
              </span>
            )}
            {/* Retry link for offline */}
            {status === 'offline' && (
              <button onClick={handleRetry} disabled={retrying}
                style={{
                  fontSize:10, fontWeight:700, color:'#dc2626', background:'none', border:'none',
                  cursor: retrying ? 'wait' : 'pointer', display:'flex', alignItems:'center', gap:4, padding:0,
                }}>
                <FaRedo style={{ fontSize:9 }} /> {retrying ? 'Retrying…' : 'Retry'}
              </button>
            )}
          </div>

          {/* ── Modal header ── */}
          <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', padding:'16px 20px 0' }}>
            <div style={{ display:'flex', alignItems:'center', gap:10 }}>
              <div style={{ width:34, height:34, background:'var(--primary)', borderRadius:9, display:'flex', alignItems:'center', justifyContent:'center', boxShadow:'0 4px 16px rgba(var(--primary-rgb),0.35)' }}>
                <FaUtensils style={{ color:'#fff', fontSize:13 }} />
              </div>
              <div>
                <p style={{ fontWeight:800, color:'var(--text-main)', fontSize:15, margin:0 }}>
                  {tab === 'login' ? 'Welcome Back!' : 'Create Account'}
                </p>
                <p style={{ color:'var(--text-sub)', fontSize:11, margin:0 }}>
                  {tab === 'login' ? 'Sign in to continue' : 'Join FoodExpress today'}
                </p>
              </div>
            </div>
            <button onClick={onClose} style={{
              background:'var(--primary-light)', border:'none', cursor:'pointer',
              width:32, height:32, borderRadius:9, display:'flex', alignItems:'center', justifyContent:'center', color:'var(--primary)',
            }}>
              <FaTimes style={{ fontSize:12 }} />
            </button>
          </div>

          {/* ══════════════════════════════════════════
              CONDITIONAL BODY
              • checking  → skeleton/checking state
              • offline   → offline wall
              • online    → full form
          ══════════════════════════════════════════ */}
          {status === 'checking' ? (
            <CheckingState />

          ) : status === 'offline' ? (
            <OfflineWall onRetry={handleRetry} isRetrying={retrying} />

          ) : (
            <div style={{ padding:'14px 20px 22px' }}>

              {/* Tab switcher */}
              <div style={{ display:'flex', background:'var(--bg-input)', borderRadius:12, padding:3, marginBottom:16 }}>
                {[
                  ['login',  'Login',      <FaSignInAlt  style={{ fontSize:11 }} />],
                  ['signup', 'Sign Up',    <FaUserPlus   style={{ fontSize:11 }} />],
                ].map(([t, lbl, ic]) => (
                  <button key={t} onClick={() => switchTab(t)} style={{
                    flex:1, padding:'9px 0', borderRadius:10, border:'none', cursor:'pointer',
                    fontSize:12, fontWeight:700, transition:'all 0.22s',
                    display:'flex', alignItems:'center', justifyContent:'center', gap:5, fontFamily:'inherit',
                    background: tab === t ? 'var(--primary)' : 'transparent',
                    color:      tab === t ? '#fff' : 'var(--text-sub)',
                    boxShadow:  tab === t ? '0 2px 12px rgba(var(--primary-rgb),0.30)' : 'none',
                  }}>
                    {ic}{lbl}
                  </button>
                ))}
              </div>

              {/* Social login */}
              <div style={{ display:'flex', gap:8, marginBottom:14 }}>
                {[
                  { name:'Google',   icon:<GoogleIcon />,                                                                bg:'#fff',     border:'#dadce0', color:'#3c4043' },
                  { name:'Facebook', icon:<span style={{ fontWeight:900, fontSize:14, color:'#fff' }}>f</span>,         bg:'#1877F2',  border:'#1877F2', color:'#fff'    },
                  { name:'Twitter',  icon:<span style={{ fontWeight:900, fontSize:13, color:'#fff' }}>X</span>,         bg:'#000',     border:'#000',    color:'#fff'    },
                ].map(s => (
                  <button key={s.name} onClick={() => handleSocial(s.name)} title={`Continue with ${s.name}`}
                    style={{
                      flex:1, display:'flex', alignItems:'center', justifyContent:'center', gap:6,
                      padding:'9px 4px', borderRadius:10, cursor:'pointer',
                      background: s.bg, border:`1.5px solid ${s.border}`, color: s.color,
                      fontSize:12, fontWeight:700, transition:'all 0.2s', fontFamily:'inherit',
                    }}
                    onMouseEnter={e => { e.currentTarget.style.opacity='0.8'; e.currentTarget.style.transform='translateY(-1px)'; }}
                    onMouseLeave={e => { e.currentTarget.style.opacity='1'; e.currentTarget.style.transform=''; }}
                  >
                    {s.icon}
                  </button>
                ))}
              </div>

              {/* Divider */}
              <div style={{ display:'flex', alignItems:'center', gap:10, marginBottom:14 }}>
                <div style={{ flex:1, height:1, background:'var(--border)' }} />
                <span style={{ color:'var(--text-sub)', fontSize:10, fontWeight:700 }}>or with email</span>
                <div style={{ flex:1, height:1, background:'var(--border)' }} />
              </div>

              {/* Form fields */}
              <div style={{ display:'flex', flexDirection:'column', gap:11 }}>
                {tab === 'signup' && (
                  <Field label="Full Name" icon={<FaUser />} placeholder="Your name"
                    value={name} onChange={e => setName(e.target.value)} />
                )}
                <Field label="Email" icon={<FaEnvelope />} type="email"
                  placeholder="you@example.com"
                  value={email} onChange={e => setEmail(e.target.value)} />
                <Field label="Password" icon={<FaLock />}
                  type={showP ? 'text' : 'password'} placeholder="••••••••"
                  value={pass} onChange={e => setPass(e.target.value)}
                  rightEl={eyeBtn(showP, () => setShowP(v => !v))} />
                {tab === 'signup' && (
                  <Field label="Confirm Password" icon={<FaLock />}
                    type={showRP ? 'text' : 'password'} placeholder="••••••••"
                    value={rePass} onChange={e => setRePass(e.target.value)}
                    rightEl={eyeBtn(showRP, () => setShowRP(v => !v))} />
                )}

                {/* Error box */}
                {error && (
                  <div style={{
                    background:'rgba(220,38,38,0.07)', border:'1.5px solid rgba(220,38,38,0.2)',
                    borderRadius:10, padding:'9px 12px', color:'#dc2626',
                    fontSize:12, fontWeight:600, display:'flex', alignItems:'center', gap:7,
                  }}>
                    <FaExclamationTriangle style={{ fontSize:12, flexShrink:0 }} /> {error}
                  </div>
                )}

                {/* Submit */}
                <button
                  type="button"
                  onClick={handleSubmit}
                  disabled={loading}
                  style={{
                    width:'100%', padding:'12px', borderRadius:12, border:'none',
                    cursor: loading ? 'wait' : 'pointer',
                    background: 'var(--primary)', color:'#fff',
                    fontSize:13, fontWeight:700, opacity: loading ? 0.75 : 1,
                    transition:'opacity 0.2s, transform 0.15s', fontFamily:'inherit',
                    display:'flex', alignItems:'center', justifyContent:'center', gap:7, marginTop:2,
                    boxShadow:'0 4px 16px rgba(var(--primary-rgb),0.35)',
                  }}
                  onMouseEnter={e => !loading && (e.currentTarget.style.transform = 'scale(0.985)')}
                  onMouseLeave={e => (e.currentTarget.style.transform = '')}
                >
                  {loading
                    ? <><span style={{ width:14, height:14, border:'2px solid rgba(255,255,255,0.4)', borderTopColor:'#fff', borderRadius:'50%', display:'inline-block', animation:'spin 0.7s linear infinite' }} /> Please wait…</>
                    : tab === 'login'
                      ? <><FaSignInAlt style={{ fontSize:13 }} /> Login</>
                      : <><FaUserPlus  style={{ fontSize:13 }} /> Create Account</>
                  }
                </button>
              </div>

              {/* Switch tab link */}
              <p style={{ textAlign:'center', color:'var(--text-sub)', fontSize:11, marginTop:14, marginBottom:0 }}>
                {tab === 'login' ? "Don't have an account? " : 'Already have an account? '}
                <button
                  onClick={() => switchTab(tab === 'login' ? 'signup' : 'login')}
                  style={{ background:'none', border:'none', cursor:'pointer', color:'var(--primary)', fontWeight:700, fontSize:11, padding:0 }}>
                  {tab === 'login' ? 'Sign Up' : 'Login'}
                </button>
              </p>
            </div>
          )}
        </div>
      </div>

      <style>{`
        @keyframes spin      { to { transform: rotate(360deg); } }
        @keyframes slideDown { from { opacity:0; transform:translateX(-50%) translateY(-14px); } to { opacity:1; transform:translateX(-50%) translateY(0); } }
        @keyframes bounce-dot {
          0%,80%,100% { transform: scale(0.6); opacity:0.4; }
          40%         { transform: scale(1);   opacity:1;   }
        }
      `}</style>
    </>
  );
}
