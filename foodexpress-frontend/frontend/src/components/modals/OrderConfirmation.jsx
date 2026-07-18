import React, { useState } from 'react';
import { FaCheckCircle, FaTimes, FaStar, FaRegStar, FaUtensils, FaConciergeBell, FaUser, FaFire, FaMotorcycle, FaHome } from 'react-icons/fa';

const StarPicker = ({ value, onChange }) => (
  <div className="flex gap-1 justify-center">
    {[1,2,3,4,5].map(s => (
      <button key={s} onClick={() => onChange(s)}
        style={{ background:'none', border:'none', cursor:'pointer', fontSize:28, padding:'0 2px', transition:'transform 0.1s' }}
        onMouseEnter={e => e.currentTarget.style.transform='scale(1.2)'}
        onMouseLeave={e => e.currentTarget.style.transform='scale(1)'}
      >
        {s <= value
          ? <FaStar style={{ color:'#f59e0b' }} />
          : <FaRegStar style={{ color:'var(--border)' }} />}
      </button>
    ))}
  </div>
);

const OrderConfirmation = ({ isOpen, onClose, trackingId }) => {
  const [showReview, setShowReview]   = useState(false);
  const [submitted, setSubmitted]     = useState(false);
  const [form, setForm]               = useState({ name:'', food:'', service:'', foodRating:5, serviceRating:5 });

  if (!isOpen) return null;

  const handleContinue = () => {
    setShowReview(true);
  };

  const handleSubmitReview = () => {
    setSubmitted(true);
    setTimeout(() => { setSubmitted(false); setShowReview(false); setForm({ name:'', food:'', service:'', foodRating:5, serviceRating:5 }); onClose(); }, 2000);
  };

  const handleSkip = () => {
    setShowReview(false);
    onClose();
  };

  if (showReview) {
    return (
      <div className="review-modal-overlay" onClick={handleSkip}>
        <div className="review-modal" onClick={e => e.stopPropagation()}>
          {/* Header */}
          <div style={{ padding:'22px 24px 0', display:'flex', alignItems:'center', justifyContent:'space-between' }}>
            <div>
              <h2 style={{ fontWeight:800, fontSize:18, color:'var(--text-main)', margin:0 }}>Rate Your Experience</h2>
              <p style={{ color:'var(--text-sub)', fontSize:12, margin:'4px 0 0' }}>Your feedback helps us improve!</p>
            </div>
            <button onClick={handleSkip} style={{ width:34, height:34, borderRadius:10, background:'var(--primary-light)', border:'none', cursor:'pointer', display:'flex', alignItems:'center', justifyContent:'center', color:'var(--primary)', fontSize:14 }}>
              <FaTimes />
            </button>
          </div>

          {submitted ? (
            <div style={{ padding:48, textAlign:'center' }}>
              <FaCheckCircle style={{ fontSize:48, color:"var(--primary)", display:"block", margin:"0 auto 12px" }} />
              <h3 style={{ fontWeight:800, color:'var(--text-main)', margin:'0 0 8px' }}>Thank You!</h3>
              <p style={{ color:'var(--text-sub)', fontSize:13 }}>Your review has been submitted successfully.</p>
            </div>
          ) : (
            <div style={{ padding:'20px 24px 28px', display:'flex', flexDirection:'column', gap:18 }}>
              {/* Name */}
              <div>
                <label style={{ display:'block', fontSize:11, fontWeight:700, color:'var(--text-sub)', textTransform:'uppercase', letterSpacing:0.5, marginBottom:6 }}>
                  Your Name
                </label>
                <div style={{ position:'relative', display:'flex', alignItems:'center' }}>
                  <FaUser style={{ position:'absolute', left:12, color:'var(--text-sub)', fontSize:12 }} />
                  <input type="text" value={form.name} onChange={e => setForm({...form, name:e.target.value})}
                    placeholder="Enter your name"
                    style={{ width:'100%', padding:'10px 12px 10px 32px', borderRadius:12, border:'1.5px solid var(--border)', background:'var(--bg-input)', color:'var(--text-main)', fontSize:13, outline:'none', fontFamily:'inherit', transition:'border-color 0.2s' }}
                    onFocus={e => e.target.style.borderColor='var(--primary)'}
                    onBlur={e => e.target.style.borderColor='var(--border)'} />
                </div>
              </div>

              {/* Food rating */}
              <div style={{ background:'var(--bg-base)', borderRadius:16, padding:16, border:'1px solid var(--border)' }}>
                <div style={{ display:'flex', alignItems:'center', gap:8, marginBottom:12 }}>
                  <div style={{ width:32, height:32, borderRadius:10, background:'var(--primary-light)', display:'flex', alignItems:'center', justifyContent:'center' }}>
                    <FaUtensils style={{ color:'var(--primary)', fontSize:13 }} />
                  </div>
                  <p style={{ fontWeight:700, fontSize:13, color:'var(--text-main)', margin:0 }}>Food Quality</p>
                </div>
                <StarPicker value={form.foodRating} onChange={v => setForm({...form, foodRating:v})} />
                <textarea rows={2} value={form.food} onChange={e => setForm({...form, food:e.target.value})}
                  placeholder="How was the food? Taste, freshness, portion size..."
                  style={{ width:'100%', marginTop:12, padding:'10px 12px', borderRadius:10, border:'1.5px solid var(--border)', background:'var(--bg-card)', color:'var(--text-main)', fontSize:12, resize:'none', outline:'none', fontFamily:'inherit', transition:'border-color 0.2s' }}
                  onFocus={e => e.target.style.borderColor='var(--primary)'}
                  onBlur={e => e.target.style.borderColor='var(--border)'} />
              </div>

              {/* Service rating */}
              <div style={{ background:'var(--bg-base)', borderRadius:16, padding:16, border:'1px solid var(--border)' }}>
                <div style={{ display:'flex', alignItems:'center', gap:8, marginBottom:12 }}>
                  <div style={{ width:32, height:32, borderRadius:10, background:'var(--primary-light)', display:'flex', alignItems:'center', justifyContent:'center' }}>
                    <FaConciergeBell style={{ color:'var(--primary)', fontSize:13 }} />
                  </div>
                  <p style={{ fontWeight:700, fontSize:13, color:'var(--text-main)', margin:0 }}>Delivery Service</p>
                </div>
                <StarPicker value={form.serviceRating} onChange={v => setForm({...form, serviceRating:v})} />
                <textarea rows={2} value={form.service} onChange={e => setForm({...form, service:e.target.value})}
                  placeholder="How was the delivery? Speed, packaging, rider behavior..."
                  style={{ width:'100%', marginTop:12, padding:'10px 12px', borderRadius:10, border:'1.5px solid var(--border)', background:'var(--bg-card)', color:'var(--text-main)', fontSize:12, resize:'none', outline:'none', fontFamily:'inherit', transition:'border-color 0.2s' }}
                  onFocus={e => e.target.style.borderColor='var(--primary)'}
                  onBlur={e => e.target.style.borderColor='var(--border)'} />
              </div>

              <div style={{ display:'flex', gap:10 }}>
                <button onClick={handleSubmitReview}
                  style={{ flex:1, padding:'13px 0', borderRadius:12, border:'none', background:'linear-gradient(135deg, var(--primary), var(--primary-dark))', color:'#fff', fontWeight:800, fontSize:14, cursor:'pointer', fontFamily:'inherit', boxShadow:'0 4px 16px rgba(var(--primary-rgb),0.4)', transition:'opacity 0.2s' }}
                  onMouseEnter={e => e.currentTarget.style.opacity='0.9'}
                  onMouseLeave={e => e.currentTarget.style.opacity='1'}
                >
                  Submit Review
                </button>
                <button onClick={handleSkip}
                  style={{ padding:'13px 18px', borderRadius:12, border:'1.5px solid var(--border)', background:'transparent', color:'var(--text-sub)', fontWeight:700, fontSize:13, cursor:'pointer', fontFamily:'inherit', transition:'all 0.2s' }}
                  onMouseEnter={e => { e.currentTarget.style.borderColor='var(--primary)'; e.currentTarget.style.color='var(--primary)'; }}
                  onMouseLeave={e => { e.currentTarget.style.borderColor='var(--border)'; e.currentTarget.style.color='var(--text-sub)'; }}
                >
                  Skip
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" style={{ maxWidth:420 }} onClick={e => e.stopPropagation()}>
        <div style={{ padding:'40px 32px', textAlign:'center' }}>
          {/* Success animation */}
          <div style={{ width:80, height:80, borderRadius:'50%', background:'linear-gradient(135deg,#16a34a,#22c55e)', display:'flex', alignItems:'center', justifyContent:'center', margin:'0 auto 20px', boxShadow:'0 8px 32px rgba(22,163,74,0.35)' }}>
            <FaCheckCircle style={{ color:'#fff', fontSize:36 }} />
          </div>

          <h2 style={{ fontWeight:900, fontSize:22, color:'var(--text-main)', margin:'0 0 8px' }}>Order Placed!</h2>
          <p style={{ color:'var(--text-sub)', fontSize:13, margin:'0 0 20px', lineHeight:1.5 }}>
            Your food is being prepared with love. Thank you for ordering!
          </p>

          {/* Tracking ID */}
          <div style={{ background:'var(--bg-base)', borderRadius:14, padding:'14px 20px', marginBottom:24, border:'1.5px dashed var(--primary)' }}>
            <p style={{ color:'var(--text-sub)', fontSize:11, fontWeight:600, textTransform:'uppercase', letterSpacing:0.5, margin:'0 0 4px' }}>Tracking ID</p>
            <p style={{ fontFamily:'monospace', fontWeight:900, fontSize:20, color:'var(--primary)', margin:0 }}>{trackingId}</p>
          </div>

          {/* Estimated time */}
          <div style={{ display:'flex', gap:10, marginBottom:24, justifyContent:'center' }}>
            {[[FaFire,'Preparing','5-10 min'],[FaMotorcycle,'On the Way','15-20 min'],[FaHome,'Delivered','~30 min']].map(([StepIcon,label,time]) => (
              <div key={label} style={{ flex:1, background:'var(--bg-base)', borderRadius:12, padding:'12px 8px', textAlign:'center', border:'1px solid var(--border)' }}>
                <StepIcon style={{ fontSize:18, color:'var(--primary)', display:'block', margin:'0 auto 4px' }} />
                <p style={{ fontSize:9, fontWeight:700, color:'var(--text-sub)', textTransform:'uppercase', margin:'0 0 2px' }}>{label}</p>
                <p style={{ fontSize:10, fontWeight:700, color:'var(--text-main)', margin:0 }}>{time}</p>
              </div>
            ))}
          </div>

          <button onClick={handleContinue}
            style={{ width:'100%', padding:'14px 0', borderRadius:14, border:'none', background:'linear-gradient(135deg,var(--primary),var(--primary-dark))', color:'#fff', fontWeight:800, fontSize:15, cursor:'pointer', fontFamily:'inherit', boxShadow:'0 6px 24px rgba(var(--primary-rgb),0.4)', transition:'opacity 0.2s' }}
            onMouseEnter={e => e.currentTarget.style.opacity='0.92'}
            onMouseLeave={e => e.currentTarget.style.opacity='1'}
          >
            Continue Shopping
          </button>
        </div>
      </div>
    </div>
  );
};

export default OrderConfirmation;
