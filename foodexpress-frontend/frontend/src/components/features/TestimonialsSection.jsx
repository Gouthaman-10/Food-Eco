import React, { useState, useEffect, useRef } from 'react';
import { FaStar, FaQuoteLeft, FaChevronLeft, FaChevronRight, FaCheckCircle } from 'react-icons/fa';

const TESTIMONIALS = [
  { id:1, name:'Priya Krishnamurthy', role:'Food Blogger', rating:5, avatar:'PK', color:'#f59e0b',
    text:'Absolutely love FoodExpress! The biryani arrived hot and perfectly packed. The app is super smooth and ordering takes less than 2 minutes. My go-to for late night cravings!',
    food:'Chicken Biryani', date:'2 days ago', verified:true },
  { id:2, name:'Arjun Selvam', role:'Tech Professional', rating:5, avatar:'AS', color:'#3b82f6',
    text:'Delivery was lightning fast — 22 minutes from order to door! The pizza was still steaming. The loyalty points system is a great touch. Highly recommend.',
    food:'Margherita Pizza', date:'5 days ago', verified:true },
  { id:3, name:'Deepa Suresh', role:'Home Chef', rating:4, avatar:'DS', color:'#ec4899',
    text:'Great variety of food options. I love how you can customize your meal. The momos were fresh and delicious. Will definitely order again this weekend!',
    food:'Veg Momos', date:'1 week ago', verified:true },
  { id:4, name:'Karthik Raja', role:'College Student', rating:5, avatar:'KR', color:'#8b5cf6',
    text:'Best food delivery app in Chennai! Ordered burgers for our study group and everyone loved it. The combo deals are unbeatable. Customer support was also super helpful.',
    food:'Cheese Burger Combo', date:'1 week ago', verified:false },
  { id:5, name:'Meera Nair', role:'Working Professional', rating:5, avatar:'MN', color:'#10b981',
    text:'I am a regular customer and the consistency is amazing. Food always arrives fresh, packaging is top-notch, and the app never crashes. 10/10 would recommend!',
    food:'Grilled Sandwich', date:'2 weeks ago', verified:true },
  { id:6, name:'Vikram Balasubramanian', role:'Entrepreneur', rating:4, avatar:'VB', color:'#f97316',
    text:'Ordered for our office team of 15 people and the bulk order experience was seamless. Everything arrived on time and the quality was consistent. Great service!',
    food:'Mixed Platter', date:'2 weeks ago', verified:true },
];

const StarRow = ({ rating }) => (
  <div style={{ display:'flex', gap:3 }}>
    {[1,2,3,4,5].map(s => (
      <FaStar key={s} style={{ fontSize:13, color: s <= rating ? '#f59e0b' : 'var(--border)' }} />
    ))}
  </div>
);

const TestimonialsSection = () => {
  const [current, setCurrent] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);
  const [autoPlay, setAutoPlay] = useState(true);
  const timer = useRef(null);

  const goTo = (idx) => {
    if (isAnimating) return;
    setIsAnimating(true);
    setCurrent(idx);
    setTimeout(() => setIsAnimating(false), 350);
  };

  const prev = () => goTo((current - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
  const next = () => goTo((current + 1) % TESTIMONIALS.length);

  useEffect(() => {
    if (!autoPlay) return;
    timer.current = setInterval(next, 4500);
    return () => clearInterval(timer.current);
  }, [current, autoPlay]);

  const pause = () => { setAutoPlay(false); clearInterval(timer.current); };
  const resume = () => setAutoPlay(true);

  // Show 3 cards on desktop, 1 on mobile
  const getVisible = () => {
    const result = [];
    for (let i = 0; i < 3; i++) {
      result.push(TESTIMONIALS[(current + i) % TESTIMONIALS.length]);
    }
    return result;
  };

  return (
    <section style={{ padding:'80px 0', background:'var(--bg-base)' }}>
      <div style={{ maxWidth:1280, margin:'0 auto', padding:'0 20px' }}>

        {/* Header */}
        <div style={{ textAlign:'center', marginBottom:52 }}>
          <div style={{ display:'inline-flex', alignItems:'center', gap:8, background:'var(--primary-light)', padding:'8px 18px', borderRadius:40, marginBottom:16 }}>
            <FaQuoteLeft style={{ color:'var(--primary)', fontSize:12 }} />
            <span style={{ color:'var(--primary)', fontSize:12, fontWeight:700, textTransform:'uppercase', letterSpacing:1 }}>Customer Reviews</span>
          </div>
          <h2 style={{ color:'var(--text-main)', margin:'0 0 12px' }}>What Our Customers Say</h2>
          <p style={{ color:'var(--text-sub)', fontSize:14, maxWidth:480, margin:'0 auto' }}>
            Join thousands of happy customers who trust FoodExpress for their daily meals
          </p>
        </div>

        {/* Stats row */}
        <div style={{ display:'grid', gridTemplateColumns:'repeat(4,1fr)', gap:12, marginBottom:48, maxWidth:700, margin:'0 auto 48px' }}>
          {[['4.9','Average Rating'],['50K+','Happy Customers'],['98%','On-time Delivery'],['10K+','Reviews']].map(([n,l]) => (
            <div key={l} style={{ textAlign:'center', background:'var(--bg-card)', borderRadius:16, padding:'16px 8px', border:'1px solid var(--border)' }}>
              <p style={{ fontSize:20, fontWeight:900, color:'var(--primary)', margin:'0 0 4px' }}>{n}</p>
              <p style={{ fontSize:10, color:'var(--text-sub)', margin:0, fontWeight:600 }}>{l}</p>
            </div>
          ))}
        </div>

        {/* Carousel */}
        <div onMouseEnter={pause} onMouseLeave={resume} style={{ position:'relative' }}>

          {/* Desktop: 3 cards */}
          <div className="desktop-testimonials" style={{ display:'grid', gridTemplateColumns:'repeat(3,1fr)', gap:18 }}>
            {getVisible().map((t, idx) => (
              <div key={t.id} className="testimonial-card"
                style={{ opacity: isAnimating ? 0.7 : 1, transform: isAnimating ? 'scale(0.98)' : 'scale(1)', transition:'opacity 0.35s, transform 0.35s' }}>
                {/* Quote icon */}
                <div style={{ marginBottom:16 }}>
                  <StarRow rating={t.rating} />
                </div>
                <p style={{ color:'var(--text-sub)', fontSize:13, lineHeight:1.65, margin:'0 0 20px', fontStyle:'italic' }}>
                  "{t.text}"
                </p>
                <div style={{ display:'flex', alignItems:'center', gap:12 }}>
                  <div style={{ width:44, height:44, borderRadius:'50%', background:`linear-gradient(135deg,${t.color},${t.color}88)`, display:'flex', alignItems:'center', justifyContent:'center', color:'#fff', fontWeight:800, fontSize:14, flexShrink:0 }}>
                    {t.avatar}
                  </div>
                  <div style={{ flex:1, minWidth:0 }}>
                    <div style={{ display:'flex', alignItems:'center', gap:6 }}>
                      <p style={{ fontWeight:800, fontSize:13, color:'var(--text-main)', margin:0 }}>{t.name}</p>
                      {t.verified && <span style={{ display:'inline-flex', alignItems:'center', gap:3, background:'rgba(22,163,74,0.12)', color:'#16a34a', fontSize:9, fontWeight:700, padding:'2px 7px', borderRadius:20 }}><FaCheckCircle style={{fontSize:9}} /> Verified</span>}
                    </div>
                    <p style={{ fontSize:11, color:'var(--text-sub)', margin:'2px 0 0' }}>{t.role} · {t.date}</p>
                  </div>
                  <div style={{ background:'var(--primary-light)', borderRadius:10, padding:'5px 10px', flexShrink:0 }}>
                    <p style={{ fontSize:10, fontWeight:700, color:'var(--primary)', margin:0 }}>{t.food}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Navigation */}
          <div style={{ display:'flex', alignItems:'center', justifyContent:'center', gap:14, marginTop:32 }}>
            <button onClick={prev} style={{ width:40, height:40, borderRadius:'50%', border:'1.5px solid var(--border)', background:'var(--bg-card)', cursor:'pointer', display:'flex', alignItems:'center', justifyContent:'center', color:'var(--text-main)', transition:'all 0.2s' }}
              onMouseEnter={e => { e.currentTarget.style.borderColor='var(--primary)'; e.currentTarget.style.color='var(--primary)'; }}
              onMouseLeave={e => { e.currentTarget.style.borderColor='var(--border)'; e.currentTarget.style.color='var(--text-main)'; }}>
              <FaChevronLeft style={{ fontSize:13 }} />
            </button>
            <div style={{ display:'flex', gap:7 }}>
              {TESTIMONIALS.map((_,i) => (
                <button key={i} onClick={() => goTo(i)}
                  style={{ width: i === current ? 22 : 8, height:8, borderRadius:99, border:'none', cursor:'pointer', background: i === current ? 'var(--primary)' : 'var(--border)', transition:'all 0.3s', padding:0 }} />
              ))}
            </div>
            <button onClick={next} style={{ width:40, height:40, borderRadius:'50%', border:'1.5px solid var(--border)', background:'var(--bg-card)', cursor:'pointer', display:'flex', alignItems:'center', justifyContent:'center', color:'var(--text-main)', transition:'all 0.2s' }}
              onMouseEnter={e => { e.currentTarget.style.borderColor='var(--primary)'; e.currentTarget.style.color='var(--primary)'; }}
              onMouseLeave={e => { e.currentTarget.style.borderColor='var(--border)'; e.currentTarget.style.color='var(--text-main)'; }}>
              <FaChevronRight style={{ fontSize:13 }} />
            </button>
          </div>
        </div>
      </div>

      <style>{`
        @media(max-width:767px){
          .desktop-testimonials { grid-template-columns: 1fr !important; }
          .desktop-testimonials > div:nth-child(2),
          .desktop-testimonials > div:nth-child(3) { display: none; }
        }
        @media(min-width:768px) and (max-width:1023px){
          .desktop-testimonials { grid-template-columns: repeat(2,1fr) !important; }
          .desktop-testimonials > div:nth-child(3) { display: none; }
        }
      `}</style>
    </section>
  );
};

export default TestimonialsSection;
