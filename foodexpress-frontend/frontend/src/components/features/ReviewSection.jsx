import React, { useState } from 'react';
import { FaStar, FaRegStar, FaQuoteLeft, FaChevronLeft, FaChevronRight , FaUtensils } from 'react-icons/fa';

const TESTIMONIALS = [
  { id:1, name:'Priya Sharma', location:'Chennai', avatar:'PS', rating:5, date:'2 days ago', food:'Butter Chicken', text:'Absolutely amazing! The food arrived hot and fresh. Butter chicken was restaurant quality — rich, creamy and perfectly spiced. Will definitely order again!', color:'#f59e0b' },
  { id:2, name:'Rahul Kumar', location:'Mumbai', avatar:'RK', rating:5, date:'1 week ago', food:'Masala Dosa', text:'Best dosa I\'ve had delivered! Crispy, perfectly thin, with delicious sambar and chutneys. The packaging was excellent — nothing soggy at all. Impressed!', color:'#16a34a' },
  { id:3, name:'Ananya Patel', location:'Bangalore', avatar:'AP', rating:4, date:'3 days ago', food:'Paneer Tikka', text:'Really good paneer tikka — charred just right with amazing marinade. Delivery was quick, maybe 25 minutes. The raita was a bit less than expected but still great overall!', color:'#9333ea' },
  { id:4, name:'Karthik Rajan', location:'Chennai', avatar:'KR', rating:5, date:'5 days ago', food:'Biryani Combo', text:'The biryani combo is fantastic value! Aromatic, perfectly cooked rice with tender meat. Came with raita and salan. Generous portions too. FoodExpress is now my go-to!', color:'#2563eb' },
  { id:5, name:'Meena Krishnan', location:'Coimbatore', avatar:'MK', rating:5, date:'1 day ago', food:'Pizza Margherita', text:'Surprised a food app could do pizza this well! Stone-baked taste, crispy base, fresh mozzarella. Arrived in a heated box so it was still perfect. Highly recommend!', color:'#e8192c' },
  { id:6, name:'Vikram Singh', location:'Delhi', avatar:'VS', rating:4, date:'4 days ago', food:'Chicken Burger', text:'Really solid chicken burger — juicy patty, fresh veggies, excellent sauce. Fries were crispy. App experience is smooth and tracking was accurate. Would definitely order again.', color:'#ea580c' },
];

const StarRow = ({ rating, size = 14 }) => (
  <div style={{ display:'flex', gap:2 }}>
    {[1,2,3,4,5].map(s => (
      s <= rating
        ? <FaStar key={s} style={{ color:'#f59e0b', fontSize:size }} />
        : <FaRegStar key={s} style={{ color:'#d1d5db', fontSize:size }} />
    ))}
  </div>
);

const TestimonialCard = ({ t }) => (
  <div className="testimonial-card" style={{ minWidth:0 }}>
    <div style={{ display:'flex', justifyContent:'space-between', alignItems:'flex-start', marginBottom:14 }}>
      <div style={{ display:'flex', alignItems:'center', gap:10 }}>
        <div style={{ width:44, height:44, borderRadius:'50%', background:`linear-gradient(135deg, ${t.color}, ${t.color}aa)`, display:'flex', alignItems:'center', justifyContent:'center', color:'#fff', fontWeight:800, fontSize:14, flexShrink:0 }}>
          {t.avatar}
        </div>
        <div>
          <p style={{ fontWeight:800, color:'var(--text-main)', fontSize:14, margin:0 }}>{t.name}</p>
          <p style={{ color:'var(--text-sub)', fontSize:11, margin:0, fontWeight:500 }}>{t.location}</p>
        </div>
      </div>
      <FaQuoteLeft style={{ color:'var(--primary)', opacity:0.4, fontSize:20 }} />
    </div>

    <StarRow rating={t.rating} />

    <p style={{ color:'var(--text-main)', fontSize:13, lineHeight:1.7, margin:'12px 0 14px', fontWeight:500 }}>
      "{t.text}"
    </p>

    <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center' }}>
      <span style={{ background:'var(--primary-light)', color:'var(--primary)', fontSize:11, fontWeight:700, padding:'3px 10px', borderRadius:20 }}>
        {t.food}
      </span>
      <span style={{ color:'var(--text-sub)', fontSize:11, fontWeight:500 }}>{t.date}</span>
    </div>
  </div>
);

const ReviewSection = () => {
  const [current, setCurrent] = useState(0);
  const perPage = 3;
  const totalPages = Math.ceil(TESTIMONIALS.length / perPage);
  const visible = TESTIMONIALS.slice(current * perPage, current * perPage + perPage);

  const avgRating = (TESTIMONIALS.reduce((s, t) => s + t.rating, 0) / TESTIMONIALS.length).toFixed(1);

  return (
    <section style={{ padding:'80px 0', background:'var(--bg-base)' }}>
      <div style={{ maxWidth:1280, margin:'0 auto', padding:'0 16px' }}>

        {/* Section Header */}
        <div style={{ textAlign:'center', marginBottom:48 }}>
          <span style={{ background:'var(--primary-light)', color:'var(--primary)', fontSize:12, fontWeight:700, padding:'5px 14px', borderRadius:20, textTransform:'uppercase', letterSpacing:1 }}>
            Customer Reviews
          </span>
          <h2 style={{ margin:'12px 0 8px', color:'var(--text-main)' }}>What Our Customers Say</h2>
          <p style={{ color:'var(--text-sub)', maxWidth:480, margin:'0 auto', fontSize:14 }}>
            Real reviews from real food lovers. Join thousands of happy customers!
          </p>

          {/* Overall rating summary */}
          <div style={{ display:'inline-flex', alignItems:'center', gap:16, marginTop:20, background:'var(--bg-card)', padding:'14px 24px', borderRadius:20, border:'1.5px solid var(--border)', boxShadow:'0 4px 20px rgba(0,0,0,0.06)' }}>
            <div style={{ textAlign:'center' }}>
              <p style={{ fontSize:36, fontWeight:900, color:'var(--primary)', margin:0, lineHeight:1 }}>{avgRating}</p>
              <StarRow rating={5} size={12} />
              <p style={{ fontSize:11, color:'var(--text-sub)', margin:'3px 0 0', fontWeight:600 }}>{TESTIMONIALS.length} reviews</p>
            </div>
            <div style={{ width:1, height:48, background:'var(--border)' }} />
            <div>
              {[5,4,3].map(stars => {
                const count = TESTIMONIALS.filter(t => t.rating === stars).length;
                const pct = (count / TESTIMONIALS.length) * 100;
                return (
                  <div key={stars} style={{ display:'flex', alignItems:'center', gap:8, marginBottom:4 }}>
                    <span style={{ fontSize:11, color:'var(--text-sub)', width:10 }}>{stars}</span>
                    <FaStar style={{ color:'#f59e0b', fontSize:10 }} />
                    <div style={{ width:80, height:5, background:'var(--border)', borderRadius:99, overflow:'hidden' }}>
                      <div style={{ width:`${pct}%`, height:'100%', background:'var(--primary)', borderRadius:99 }} />
                    </div>
                    <span style={{ fontSize:10, color:'var(--text-sub)', width:12 }}>{count}</span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Cards grid */}
        <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fit, minmax(280px, 1fr))', gap:20, marginBottom:28 }}>
          {visible.map(t => <TestimonialCard key={t.id} t={t} />)}
        </div>

        {/* Pagination */}
        <div style={{ display:'flex', justifyContent:'center', alignItems:'center', gap:12 }}>
          <button onClick={() => setCurrent(p => Math.max(0, p - 1))} disabled={current === 0}
            style={{ width:40, height:40, borderRadius:'50%', border:'1.5px solid var(--border)', background:'var(--bg-card)', cursor: current===0 ? 'not-allowed' : 'pointer', display:'flex', alignItems:'center', justifyContent:'center', color:'var(--text-main)', opacity: current===0 ? 0.4 : 1, transition:'all 0.2s' }}
            onMouseEnter={e => { if(current>0) { e.currentTarget.style.borderColor='var(--primary)'; e.currentTarget.style.color='var(--primary)'; }}}
            onMouseLeave={e => { e.currentTarget.style.borderColor='var(--border)'; e.currentTarget.style.color='var(--text-main)'; }}>
            <FaChevronLeft style={{ fontSize:12 }} />
          </button>

          {Array.from({ length:totalPages }, (_, i) => (
            <button key={i} onClick={() => setCurrent(i)}
              style={{ width:10, height:10, borderRadius:'50%', border:'none', cursor:'pointer', transition:'all 0.2s', background: i===current ? 'var(--primary)' : 'var(--border)', transform: i===current ? 'scale(1.3)' : 'scale(1)' }} />
          ))}

          <button onClick={() => setCurrent(p => Math.min(totalPages - 1, p + 1))} disabled={current === totalPages - 1}
            style={{ width:40, height:40, borderRadius:'50%', border:'1.5px solid var(--border)', background:'var(--bg-card)', cursor: current===totalPages-1 ? 'not-allowed' : 'pointer', display:'flex', alignItems:'center', justifyContent:'center', color:'var(--text-main)', opacity: current===totalPages-1 ? 0.4 : 1, transition:'all 0.2s' }}
            onMouseEnter={e => { if(current<totalPages-1) { e.currentTarget.style.borderColor='var(--primary)'; e.currentTarget.style.color='var(--primary)'; }}}
            onMouseLeave={e => { e.currentTarget.style.borderColor='var(--border)'; e.currentTarget.style.color='var(--text-main)'; }}>
            <FaChevronRight style={{ fontSize:12 }} />
          </button>
        </div>
      </div>
    </section>
  );
};

export default ReviewSection;
