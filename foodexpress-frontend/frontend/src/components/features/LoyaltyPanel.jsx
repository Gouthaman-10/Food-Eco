import React, { useState, useEffect } from 'react';
import { FaGift, FaHistory, FaStar, FaArrowUp, FaArrowDown } from 'react-icons/fa';
import { loyaltyAPI } from '../../services/api';
import { useAuth } from '../../context/AuthContext';

const LoyaltyPanel = ({ pointsToRedeem, setPointsToRedeem, maxPoints }) => {
  const { user, isGuest } = useAuth();
  const [summary, setSummary]     = useState(null);
  const [history, setHistory]     = useState([]);
  const [tab, setTab]             = useState('redeem');
  const [loading, setLoading]     = useState(false);

  useEffect(() => {
    if (isGuest) return;
    const load = async () => {
      setLoading(true);
      try {
        const [sm, hi] = await Promise.all([
          loyaltyAPI.getSummary(),
          loyaltyAPI.getHistory(),
        ]);
        setSummary(sm.data.data);
        setHistory(hi.data.data || []);
      } catch {}
      setLoading(false);
    };
    load();
  }, [isGuest]);

  if (isGuest || !summary) return null;

  const pts = summary.currentPoints || 0;
  const maxRedeem = Math.min(pts, maxPoints * 100);          // cap at order total
  const dollarValue = (pointsToRedeem / 100).toFixed(2);
  const progress = ((pts % 100) / 100) * 100;

  return (
    <div className="rounded-2xl border overflow-hidden" style={{ borderColor: 'var(--border)', background: 'var(--bg-card)' }}>
      {/* Header */}
      <div className="px-4 py-3 flex items-center gap-2"
           style={{ background: 'linear-gradient(135deg, var(--primary) 0%, #f97316 100%)' }}>
        <FaGift className="text-white text-lg" />
        <div className="flex-1">
          <p className="text-white font-bold text-sm">Loyalty Points</p>
          <p className="text-white/80 text-xs">{pts} pts = ${(pts / 100).toFixed(2)} value</p>
        </div>
        <FaStar className="text-yellow-300 text-xl animate-pulse" />
      </div>

      {/* Tabs */}
      <div className="flex border-b" style={{ borderColor: 'var(--border)' }}>
        {['redeem', 'history'].map((t) => (
          <button key={t} onClick={() => setTab(t)}
                  className={`flex-1 py-2 text-xs font-semibold transition ${
                    tab === t ? 'text-primary border-b-2 border-primary' : 'text-sub'
                  }`}>
            {t === 'redeem' ? 'Redeem' : 'History'}
          </button>
        ))}
      </div>

      <div className="p-4">
        {loading ? (
          <div className="flex justify-center py-4">
            <div className="animate-spin w-5 h-5 border-2 border-primary border-t-transparent rounded-full" />
          </div>
        ) : tab === 'redeem' ? (
          <>
            {/* Progress to next reward */}
            <div className="mb-4">
              <div className="flex justify-between text-xs text-sub mb-1">
                <span>Progress to next $1 reward</span>
                <span className="text-primary font-semibold">{pts % 100}/100 pts</span>
              </div>
              <div className="h-2 rounded-full overflow-hidden" style={{ background: 'var(--border)' }}>
                <div className="h-full bg-gradient-to-r from-primary to-orange-400 rounded-full transition-all"
                     style={{ width: `${progress}%` }} />
              </div>
            </div>

            {/* Redeem slider */}
            {pts >= 100 ? (
              <>
                <div className="flex justify-between items-center mb-2">
                  <span className="text-xs font-semibold text-main">Points to redeem</span>
                  <span className="text-primary font-bold text-sm">{dollarValue} off</span>
                </div>
                <input
                  type="range"
                  min={0}
                  max={maxRedeem}
                  step={100}
                  value={pointsToRedeem}
                  onChange={(e) => setPointsToRedeem(Number(e.target.value))}
                  className="w-full accent-primary"
                />
                <div className="flex justify-between text-[10px] text-sub mt-1">
                  <span>0 pts</span>
                  <span className="font-semibold text-primary">{pointsToRedeem} pts selected</span>
                  <span>{maxRedeem} pts</span>
                </div>
                {pointsToRedeem > 0 && (
                  <div className="mt-2 p-2 rounded-lg text-xs text-green-700 bg-green-50 font-semibold text-center">
                    You save Rs.{dollarValue} on this order!
                  </div>
                )}
              </>
            ) : (
              <div className="text-center py-2 text-xs text-sub">
                Earn {100 - (pts % 100)} more points for your first $1 reward!
              </div>
            )}

            {/* Stats */}
            <div className="grid grid-cols-2 gap-2 mt-4">
              <div className="p-2 rounded-xl text-center" style={{ background: 'var(--bg-base)' }}>
                <p className="text-primary font-bold text-sm">{summary.totalEarned || 0}</p>
                <p className="text-sub text-[10px]">Total Earned</p>
              </div>
              <div className="p-2 rounded-xl text-center" style={{ background: 'var(--bg-base)' }}>
                <p className="text-orange-500 font-bold text-sm">{summary.totalRedeemed || 0}</p>
                <p className="text-sub text-[10px]">Total Redeemed</p>
              </div>
            </div>
          </>
        ) : (
          <div className="space-y-2 max-h-48 overflow-y-auto">
            {history.length === 0 ? (
              <p className="text-center text-sub text-xs py-4">No transactions yet</p>
            ) : history.map((tx) => (
              <div key={tx.id} className="flex items-center gap-3 p-2 rounded-lg"
                   style={{ background: 'var(--bg-base)' }}>
                <div className={`w-7 h-7 rounded-full flex items-center justify-center shrink-0 ${
                  tx.transactionType === 'EARNED' ? 'bg-green-100' : 'bg-orange-100'
                }`}>
                  {tx.transactionType === 'EARNED'
                    ? <FaArrowUp className="text-green-600 text-[10px]" />
                    : <FaArrowDown className="text-orange-500 text-[10px]" />}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-xs font-semibold text-main truncate">{tx.description}</p>
                  <p className="text-[10px] text-sub">{tx.createdAt ? new Date(tx.createdAt).toLocaleDateString() : ''}</p>
                </div>
                <span className={`text-xs font-bold shrink-0 ${
                  tx.transactionType === 'EARNED' ? 'text-green-600' : 'text-orange-500'
                }`}>
                  {tx.transactionType === 'EARNED' ? '+' : ''}{tx.points} pts
                </span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default LoyaltyPanel;
