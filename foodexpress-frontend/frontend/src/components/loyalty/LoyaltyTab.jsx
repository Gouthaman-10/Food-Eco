import React, { useState, useEffect } from 'react';
import {
  FaGift, FaStar, FaHistory, FaArrowUp, FaArrowDown, FaCrown,
  FaFire, FaLock, FaCheckCircle, FaBolt, FaPercent, FaChartLine,
  FaTag, FaTruck, FaUtensils, FaUserFriends, FaBirthdayCake, FaPen,
  FaMedal, FaGem, FaAward, FaTrophy, FaBoxOpen, FaCookie,
} from 'react-icons/fa';
import { loyaltyAPI } from '../../services/api';
import { useAuth } from '../../context/AuthContext';

/* ── Tier config — icons replaced with react-icons ── */
const TIERS = [
  { name:'Bronze',   min:0,    max:199,   color:'#c97c37', grad:'135deg,#c97c37,#e8a558', Icon:FaMedal,  desc:'Welcome member' },
  { name:'Silver',   min:200,  max:499,   color:'#8e8e9e', grad:'135deg,#8e8e9e,#bdbdcc', Icon:FaAward,  desc:'Rising foodie'   },
  { name:'Gold',     min:500,  max:999,   color:'#d4a017', grad:'135deg,#d4a017,#f0c842', Icon:FaTrophy, desc:'Food champion'   },
  { name:'Platinum', min:1000, max:99999, color:'#6c63ff', grad:'135deg,#6c63ff,#a89cff', Icon:FaGem,    desc:'Elite gourmet'   },
];
const PERKS = {
  Bronze:   ['10 pts per order', 'Points never expire', 'Birthday bonus 50 pts'],
  Silver:   ['12 pts per order', 'Free delivery on 5th order', 'Priority support'],
  Gold:     ['15 pts per order', 'Free delivery every order', 'Exclusive deals'],
  Platinum: ['20 pts per order', 'VIP support 24/7', 'Monthly surprise gift'],
};
const REWARDS = [
  { id:1, title:'Free Delivery',   pts:100,  Icon:FaTruck,    desc:'Valid on next order',  category:'delivery' },
  { id:2, title:'Rs.50 Off',       pts:200,  Icon:FaTag,      desc:'Min order Rs.300',      category:'discount' },
  { id:3, title:'Free Dessert',    pts:300,  Icon:FaCookie,   desc:'Any dessert item',      category:'food'     },
  { id:4, title:'Rs.100 Off',      pts:400,  Icon:FaPercent,  desc:'Min order Rs.500',      category:'discount' },
  { id:5, title:'Rs.200 Off',      pts:800,  Icon:FaGift,     desc:'Min order Rs.1000',     category:'discount' },
  { id:6, title:'Free Meal Combo', pts:1500, Icon:FaUtensils, desc:'Up to Rs.400 value',    category:'food'     },
];

const EARN_ACTIONS = [
  { Icon:FaBoxOpen,      action:'Place any order',   pts:'+10 pts' },
  { Icon:FaBolt,         action:'First order bonus',  pts:'+50 pts' },
  { Icon:FaUserFriends,  action:'Refer a friend',     pts:'+100 pts'},
  { Icon:FaBirthdayCake, action:'Birthday month',     pts:'+50 pts' },
  { Icon:FaPen,          action:'Write a review',     pts:'+5 pts'  },
];

const getTier     = pts => TIERS.find(t => pts >= t.min && pts <= t.max) || TIERS[0];
const getNextTier = pts => { const i = TIERS.findIndex(t => pts >= t.min && pts <= t.max); return i < TIERS.length - 1 ? TIERS[i + 1] : null; };

const SubTab = ({ active, onClick, icon, label }) => (
  <button onClick={onClick} style={{
    flex:1, padding:'8px 4px', border:'none', cursor:'pointer', borderRadius:10,
    fontFamily:'inherit', fontSize:11, fontWeight:700, transition:'all 0.22s',
    display:'flex', flexDirection:'column', alignItems:'center', gap:3,
    background: active ? 'var(--bg-card)' : 'transparent',
    color:      active ? 'var(--primary)'  : 'var(--text-sub)',
    boxShadow:  active ? '0 2px 12px rgba(0,0,0,0.08)' : 'none',
  }}>
    <span style={{ fontSize:14 }}>{icon}</span>
    {label}
  </button>
);

const LoyaltyTab = () => {
  const { user, isGuest } = useAuth();
  const [tab,     setTab]     = useState('overview');
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(false);
  const [redeemed,setRedeemed]= useState(null);

  const pts      = user?.loyaltyPoints || 0;
  const tier     = getTier(pts);
  const nextTier = getNextTier(pts);
  const progress = nextTier ? Math.round(((pts - tier.min) / (nextTier.min - tier.min)) * 100) : 100;
  const TierIcon = tier.Icon;
  const NextIcon = nextTier?.Icon;

  useEffect(() => {
    if (isGuest || tab !== 'history') return;
    setLoading(true);
    loyaltyAPI.getHistory()
      .then(r => setHistory(r.data.data || []))
      .catch(() => setHistory([]))
      .finally(() => setLoading(false));
  }, [tab, isGuest]);

  const handleRedeem = r => {
    if (pts < r.pts) return;
    setRedeemed(r);
    setTimeout(() => setRedeemed(null), 3500);
  };

  return (
    <div style={{ display:'flex', flexDirection:'column', gap:14 }}>

      {/* ════ TIER HERO CARD ════ */}
      <div className="loyalty-tier-card"
        style={{ '--tier-color': tier.color, background:`linear-gradient(${tier.grad})` }}>
        <div style={{ display:'flex', justifyContent:'space-between', alignItems:'flex-start', position:'relative', zIndex:1 }}>
          <div>
            <p style={{ color:'rgba(255,255,255,0.7)', fontSize:10, fontWeight:600, textTransform:'uppercase', letterSpacing:1.5, margin:0 }}>
              Membership Tier
            </p>
            <div style={{ display:'flex', alignItems:'center', gap:8, margin:'4px 0 2px' }}>
              <TierIcon style={{ color:'#fff', fontSize:20 }} />
              <p style={{ color:'#fff', fontSize:22, fontWeight:900, margin:0, lineHeight:1 }}>{tier.name}</p>
            </div>
            <p style={{ color:'rgba(255,255,255,0.75)', fontSize:11, margin:0 }}>{tier.desc}</p>
            {nextTier && NextIcon && (
              <p style={{ color:'rgba(255,255,255,0.85)', fontSize:11, marginTop:6, display:'flex', alignItems:'center', gap:5 }}>
                <FaBolt style={{ fontSize:10 }} />
                {nextTier.min - pts} pts to <NextIcon style={{ fontSize:11 }} /> {nextTier.name}
              </p>
            )}
            {!nextTier && (
              <p style={{ color:'rgba(255,255,255,0.9)', fontSize:11, marginTop:6, display:'flex', alignItems:'center', gap:5 }}>
                <FaCheckCircle style={{ fontSize:11 }} /> Max tier achieved!
              </p>
            )}
          </div>
          <div style={{ textAlign:'right' }}>
            <p style={{ color:'#fff', fontSize:34, fontWeight:900, margin:0, lineHeight:1 }}>{pts}</p>
            <p style={{ color:'rgba(255,255,255,0.65)', fontSize:11, margin:'2px 0 4px' }}>points</p>
            <div style={{ background:'rgba(255,255,255,0.18)', borderRadius:20, padding:'3px 10px', display:'inline-block' }}>
              <p style={{ color:'#fff', fontSize:11, fontWeight:700, margin:0 }}>Rs.{(pts * 0.83).toFixed(0)} value</p>
            </div>
          </div>
        </div>

        {nextTier && (
          <div style={{ marginTop:14, position:'relative', zIndex:1 }}>
            <div style={{ height:6, borderRadius:99, background:'rgba(255,255,255,0.25)', overflow:'hidden' }}>
              <div style={{ height:'100%', borderRadius:99, background:'#fff', width:`${progress}%`, transition:'width 0.8s cubic-bezier(0.34,1.56,0.64,1)' }} />
            </div>
            <div style={{ display:'flex', justifyContent:'space-between', marginTop:4 }}>
              <span style={{ color:'rgba(255,255,255,0.55)', fontSize:9 }}>{tier.name} ({tier.min})</span>
              <span style={{ color:'rgba(255,255,255,0.75)', fontSize:9, fontWeight:700 }}>{progress}%</span>
              <span style={{ color:'rgba(255,255,255,0.55)', fontSize:9 }}>{nextTier.name} ({nextTier.min})</span>
            </div>
          </div>
        )}
      </div>

      {/* ════ QUICK STATS ════ */}
      <div style={{ display:'grid', gridTemplateColumns:'repeat(3,1fr)', gap:8 }}>
        {[
          { label:'Balance', value:pts,                    icon:<FaStar     style={{ color:'var(--primary)', fontSize:14 }} />, sub:'points' },
          { label:'Orders',  value:user?.totalOrders || 0, icon:<FaChartLine style={{ color:'var(--primary)', fontSize:14 }} />, sub:'total'  },
          { label:'Value',   value:`Rs.${(pts*0.83).toFixed(0)}`, icon:<FaTag style={{ color:'var(--primary)', fontSize:14 }} />, sub:'earned' },
        ].map(s => (
          <div key={s.label} className="loyalty-stat-card">
            <div style={{ display:'flex', justifyContent:'center', marginBottom:4 }}>{s.icon}</div>
            <p style={{ fontWeight:900, color:'var(--text-main)', fontSize:15, margin:0 }}>{s.value}</p>
            <p style={{ color:'var(--text-sub)', fontSize:9, textTransform:'uppercase', letterSpacing:0.5, margin:'2px 0 0' }}>{s.label}</p>
          </div>
        ))}
      </div>

      {/* ════ SUB TABS ════ */}
      <div style={{ display:'flex', gap:4, padding:4, borderRadius:14, background:'var(--bg-base)' }}>
        <SubTab active={tab==='overview'} onClick={() => setTab('overview')} icon={<FaFire />}    label="Overview" />
        <SubTab active={tab==='rewards'}  onClick={() => setTab('rewards')}  icon={<FaGift />}    label="Rewards"  />
        <SubTab active={tab==='history'}  onClick={() => setTab('history')}  icon={<FaHistory />} label="History"  />
        <SubTab active={tab==='perks'}    onClick={() => setTab('perks')}    icon={<FaCrown />}   label="Perks"    />
      </div>

      {/* ════ OVERVIEW ════ */}
      {tab === 'overview' && (
        <div style={{ display:'flex', flexDirection:'column', gap:10 }}>
          <div style={{ background:'var(--bg-base)', borderRadius:14, padding:14 }}>
            <p style={{ fontSize:12, fontWeight:700, color:'var(--text-main)', margin:'0 0 10px', display:'flex', alignItems:'center', gap:6 }}>
              <FaBolt style={{ color:'var(--primary)', fontSize:12 }} /> How to Earn Points
            </p>
            <div style={{ display:'flex', flexDirection:'column', gap:8 }}>
              {EARN_ACTIONS.map(({ Icon, action, pts: p }) => (
                <div key={action} style={{ display:'flex', alignItems:'center', gap:10 }}>
                  <div style={{ width:28, height:28, borderRadius:8, background:'var(--primary-light)', display:'flex', alignItems:'center', justifyContent:'center', flexShrink:0 }}>
                    <Icon style={{ color:'var(--primary)', fontSize:12 }} />
                  </div>
                  <span style={{ flex:1, fontSize:11, color:'var(--text-sub)' }}>{action}</span>
                  <span style={{ fontSize:11, fontWeight:800, color:'#16a34a', background:'rgba(22,163,74,0.1)', padding:'2px 8px', borderRadius:20 }}>{p}</span>
                </div>
              ))}
            </div>
          </div>
          <div style={{ background:'var(--primary-light)', borderRadius:14, padding:12, border:'1px dashed var(--primary)' }}>
            <p style={{ fontSize:11, fontWeight:700, color:'var(--primary)', margin:'0 0 5px', display:'flex', alignItems:'center', gap:5 }}>
              <FaPercent style={{ fontSize:10 }} /> Redemption Rate
            </p>
            <p style={{ fontSize:11, color:'var(--text-sub)', margin:0, lineHeight:1.5 }}>
              <strong style={{ color:'var(--text-main)' }}>100 pts = Rs.1 discount.</strong>{' '}
              Apply in cart at checkout — use the Loyalty slider to redeem.
            </p>
          </div>
        </div>
      )}

      {/* ════ REWARDS ════ */}
      {tab === 'rewards' && (
        <div style={{ display:'flex', flexDirection:'column', gap:8 }}>
          {redeemed && (
            <div style={{ background:'rgba(22,163,74,0.1)', border:'1px solid rgba(22,163,74,0.3)', borderRadius:12, padding:'10px 14px', display:'flex', alignItems:'center', gap:8 }}>
              <FaCheckCircle style={{ color:'#16a34a', flexShrink:0 }} />
              <p style={{ fontSize:11, color:'#16a34a', fontWeight:600, margin:0 }}>"{redeemed.title}" redeemed! Apply at checkout.</p>
            </div>
          )}
          {REWARDS.map(r => {
            const ok = pts >= r.pts;
            const RewardIcon = r.Icon;
            return (
              <div key={r.id}
                className={`loyalty-reward-card ${ok ? 'unlocked' : 'locked'}`}
                style={{ borderColor: ok ? 'var(--primary)' : 'var(--border)', background: ok ? 'var(--primary-light)' : 'var(--bg-base)', opacity: ok ? 1 : 0.65 }}
                onClick={() => handleRedeem(r)}
              >
                <div style={{ width:38, height:38, borderRadius:10, background: ok ? 'var(--primary)' : 'var(--border)', display:'flex', alignItems:'center', justifyContent:'center', flexShrink:0 }}>
                  <RewardIcon style={{ color: ok ? '#fff' : 'var(--text-sub)', fontSize:15 }} />
                </div>
                <div style={{ flex:1, minWidth:0 }}>
                  <p style={{ fontSize:13, fontWeight:700, color:'var(--text-main)', margin:0 }}>{r.title}</p>
                  <p style={{ fontSize:10, color:'var(--text-sub)', margin:'2px 0 0' }}>{r.desc}</p>
                  <p style={{ fontSize:10, fontWeight:700, marginTop:3, color: ok ? 'var(--primary)' : 'var(--text-sub)' }}>
                    {r.pts} pts required
                  </p>
                </div>
                <div style={{ display:'flex', alignItems:'center', justifyContent:'center', width:72, height:32, borderRadius:8, border:'none', cursor: ok ? 'pointer' : 'not-allowed', fontFamily:'inherit', fontSize:11, fontWeight:700, background: ok ? 'var(--primary)' : 'var(--bg-base)', color: ok ? '#fff' : 'var(--text-sub)', flexShrink:0, gap:4 }}>
                  {ok ? <><FaCheckCircle style={{ fontSize:9 }} />Redeem</> : <><FaLock style={{ fontSize:9 }} />Locked</>}
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* ════ HISTORY ════ */}
      {tab === 'history' && (
        <div>
          {loading ? (
            <div style={{ padding:28, textAlign:'center' }}>
              <div style={{ width:22, height:22, border:'2px solid var(--primary)', borderTopColor:'transparent', borderRadius:'50%', margin:'auto', animation:'spin 0.7s linear infinite' }} />
            </div>
          ) : history.length === 0 ? (
            <div style={{ padding:28, textAlign:'center' }}>
              <FaHistory style={{ fontSize:28, color:'var(--primary)', opacity:0.25, display:'block', margin:'0 auto 8px' }} />
              <p style={{ color:'var(--text-sub)', fontSize:12 }}>
                {user?._localMode ? 'Connect backend to see full history' : 'No transactions yet — start ordering!'}
              </p>
            </div>
          ) : (
            <div style={{ display:'flex', flexDirection:'column', gap:6, maxHeight:220, overflowY:'auto' }}>
              {history.map(tx => (
                <div key={tx.id} style={{ display:'flex', alignItems:'center', gap:10, padding:'9px 12px', borderRadius:12, background:'var(--bg-base)' }}>
                  <div style={{ width:32, height:32, borderRadius:'50%', display:'flex', alignItems:'center', justifyContent:'center', flexShrink:0, background: tx.transactionType==='EARNED' ? 'rgba(22,163,74,0.12)' : 'rgba(234,88,12,0.12)' }}>
                    {tx.transactionType === 'EARNED'
                      ? <FaArrowUp   style={{ color:'#16a34a', fontSize:11 }} />
                      : <FaArrowDown style={{ color:'#ea580c', fontSize:11 }} />}
                  </div>
                  <div style={{ flex:1, minWidth:0 }}>
                    <p style={{ fontSize:11, fontWeight:600, color:'var(--text-main)', margin:0, overflow:'hidden', textOverflow:'ellipsis', whiteSpace:'nowrap' }}>{tx.description}</p>
                    <p style={{ fontSize:10, color:'var(--text-sub)', margin:'1px 0 0' }}>{tx.createdAt ? new Date(tx.createdAt).toLocaleDateString('en-IN') : ''}</p>
                  </div>
                  <span style={{ fontSize:12, fontWeight:900, flexShrink:0, color: tx.transactionType==='EARNED' ? '#16a34a' : '#ea580c' }}>
                    {tx.transactionType === 'EARNED' ? '+' : ''}{tx.points} pts
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* ════ PERKS ════ */}
      {tab === 'perks' && (
        <div style={{ display:'flex', flexDirection:'column', gap:10 }}>
          {TIERS.map(t => {
            const isCurrent  = tier.name === t.name;
            const isUnlocked = pts >= t.min;
            const TIcon = t.Icon;
            return (
              <div key={t.name} style={{ borderRadius:14, padding:'12px 14px', border:`2px solid ${isCurrent ? t.color : 'var(--border)'}`, background: isCurrent ? `${t.color}15` : 'var(--bg-base)', transition:'all 0.2s' }}>
                <div style={{ display:'flex', alignItems:'center', gap:10, marginBottom:8 }}>
                  <div style={{ width:36, height:36, borderRadius:10, background:`${t.color}22`, display:'flex', alignItems:'center', justifyContent:'center' }}>
                    <TIcon style={{ color:t.color, fontSize:16 }} />
                  </div>
                  <div style={{ flex:1 }}>
                    <p style={{ fontSize:13, fontWeight:800, color:t.color, margin:0 }}>{t.name}</p>
                    <p style={{ fontSize:10, color:'var(--text-sub)', margin:0 }}>{t.min}+ points &bull; {t.desc}</p>
                  </div>
                  {isCurrent && (
                    <span style={{ fontSize:9, fontWeight:700, padding:'3px 9px', borderRadius:20, background:t.color, color:'#fff' }}>CURRENT</span>
                  )}
                  {!isUnlocked && !isCurrent && <FaLock style={{ color:'var(--text-sub)', fontSize:11 }} />}
                </div>
                <div style={{ display:'flex', flexDirection:'column', gap:5 }}>
                  {PERKS[t.name].map(perk => (
                    <div key={perk} style={{ display:'flex', alignItems:'center', gap:7 }}>
                      <FaCheckCircle style={{ fontSize:10, flexShrink:0, color: isUnlocked ? '#16a34a' : 'var(--border)' }} />
                      <span style={{ fontSize:11, color: isUnlocked ? 'var(--text-main)' : 'var(--text-sub)' }}>{perk}</span>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default LoyaltyTab;
