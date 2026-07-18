import React, { useState, useEffect, useRef, useCallback } from 'react';
import { FaTag, FaUtensils, FaPercent, FaClock, FaStar, FaBolt } from 'react-icons/fa';

import FH1 from '../../assets/food-home1.jpg';
import FH2 from '../../assets/food-home2.jpg';
import FH3 from '../../assets/food-home3.jpg';
import FH4 from '../../assets/food-home4.jpg';

const SLIDES = [
  { img: FH1, title: 'Delicious Food,\nDelivered Fast', sub: 'Order from your favourite restaurants in minutes' },
  { img: FH2, title: 'Fresh & Hot,\nEvery Time', sub: 'Chef-crafted meals delivered straight to your door' },
  { img: FH3, title: 'Big Deals,\nBigger Flavors', sub: 'Exclusive discounts on your favourite combos' },
  { img: FH4, title: 'Weekend Specials\nAre Here', sub: 'Extra savings every Saturday & Sunday' },
];

const OFFERS = [
  { badge: '50% OFF', label: 'Discount Deals',  desc: 'Up to 50% on select items', img: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ca4b?w=400&q=80', g: 'rgba(255,107,53,0.82),rgba(238,9,121,0.82)' },
  { badge: 'COMBO',   label: 'Combo Meals',     desc: 'Combos starting ₹199',     img: 'https://images.unsplash.com/photo-1551782450-17144efb9c50?w=400&q=80', g: 'rgba(127,0,255,0.82),rgba(225,0,255,0.82)' },
  { badge: 'WEEKEND', label: 'Weekend Offers',  desc: 'Sat–Sun exclusive deals',   img: 'https://images.unsplash.com/photo-1567620832903-9fc6debc209f?w=400&q=80', g: 'rgba(17,153,142,0.82),rgba(56,239,125,0.82)' },
  { badge: 'HAPPY HR',label: 'Weekday Special', desc: 'Mon–Fri 12–3 PM',           img: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=400&q=80', g: 'rgba(247,151,30,0.82),rgba(255,210,0,0.82)' },
  { badge: 'FLASH',   label: 'Flash Sales',     desc: 'Limited lightning deals',   img: 'https://images.unsplash.com/photo-1572802419224-296b0aeee0d9?w=400&q=80', g: 'rgba(192,57,43,0.82),rgba(231,76,60,0.82)' },
  { badge: 'NEW',     label: 'New Arrivals',    desc: 'Fresh dishes daily',         img: 'https://images.unsplash.com/photo-1540420773420-3366772f4999?w=400&q=80', g: 'rgba(41,128,185,0.82),rgba(109,213,250,0.82)' },
];

const N = OFFERS.length;
// Infinite loop: duplicate array front+back so we can scroll infinitely
const TRACK = [...OFFERS, ...OFFERS, ...OFFERS]; // 3x for safety
const CARD_W = 196;
const GAP    = 14;
const STEP   = CARD_W + GAP;

export default function Hero() {
  const [bg, setBg]     = useState(0);
  const [pos, setPos]   = useState(N); // start at middle set
  const [anim, setAnim] = useState(true);
  const bgRef  = useRef(null);
  const cardRef = useRef(null);

  // Background auto-slide
  useEffect(() => {
    bgRef.current = setInterval(() => setBg(p => (p + 1) % SLIDES.length), 5000);
    return () => clearInterval(bgRef.current);
  }, []);

  // Card auto-slide — smooth infinite loop
  const next = useCallback(() => {
    setAnim(true);
    setPos(p => p + 1);
  }, []);

  useEffect(() => {
    cardRef.current = setInterval(next, 2800);
    return () => clearInterval(cardRef.current);
  }, [next]);

  // When we reach the end of middle set, jump silently to equivalent position in middle
  const handleTransitionEnd = () => {
    if (pos >= N * 2) {
      setAnim(false);
      setPos(N);
    } else if (pos < N) {
      setAnim(false);
      setPos(N * 2 - 1);
    }
  };

  const dotIdx = ((pos % N) + N) % N;

  return (
    <section
      id="home"
      style={{ position: 'relative', minHeight: '100vh', display: 'flex', flexDirection: 'column', overflow: 'hidden' }}
    >
      {/* ── BACKGROUND SLIDES — behind navbar too ── */}
      {SLIDES.map((s, i) => (
        <div key={i} style={{
          position: 'absolute', inset: 0,
          opacity: i === bg ? 1 : 0,
          transition: 'opacity 1.3s ease',
          zIndex: 0,
        }}>
          <img src={s.img} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} />
          <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to bottom, rgba(0,0,0,.60) 0%, rgba(0,0,0,.38) 50%, rgba(0,0,0,.72) 100%)' }} />
        </div>
      ))}

      {/* ── CONTENT ── */}
      <div style={{
        position: 'relative', zIndex: 1, flex: 1,
        display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
        padding: '100px 16px 36px', textAlign: 'center',
      }}>

        {/* Headline */}
        <h1 style={{ color: '#fff', fontWeight: 800, lineHeight: 1.1, marginBottom: 14, whiteSpace: 'pre-line', textShadow: '0 2px 24px rgba(0,0,0,0.45)' }}>
          {SLIDES[bg].title}
        </h1>
        <p style={{ color: 'rgba(255,255,255,0.84)', fontSize: 'clamp(0.9rem,2.5vw,1.1rem)', maxWidth: 500, marginBottom: 30 }}>
          {SLIDES[bg].sub}
        </p>

        {/* CTA buttons */}
        <div className="flex flex-wrap justify-center gap-4 mb-8">
          <a href="#categories" className="hero-btn-left"><span>Order Now</span></a>
          <a href="#contact"    className="hero-btn-right"><span>Contact Us</span></a>
        </div>

        {/* BG slide dots */}
        <div style={{ display: 'flex', gap: 8, marginBottom: 36 }}>
          {SLIDES.map((_, i) => (
            <button key={i} onClick={() => setBg(i)} style={{
              border: 'none', cursor: 'pointer', borderRadius: 99, transition: 'all 0.35s',
              width: i === bg ? 28 : 10, height: 10,
              background: i === bg ? 'var(--primary)' : 'rgba(255,255,255,0.38)',
            }} />
          ))}
        </div>

        {/* ── OFFER SLIDER — true infinite ── */}
        <div style={{ width: '100%', maxWidth: 940, margin: '0 auto' }}>
          <p style={{ color: 'rgba(255,255,255,0.62)', fontSize: 11, fontWeight: 700, letterSpacing: 2.5, marginBottom: 14, textTransform: 'uppercase' }}>
            Today's Deals
          </p>

          {/* Viewport: clips to show ~4-5 cards */}
          <div style={{ overflow: 'hidden', borderRadius: 14 }}>
            <div
              onTransitionEnd={handleTransitionEnd}
              style={{
                display: 'flex',
                gap: GAP,
                transform: `translateX(${-(pos * STEP)}px)`,
                transition: anim ? 'transform 0.62s cubic-bezier(0.4,0,0.2,1)' : 'none',
                willChange: 'transform',
              }}
            >
              {TRACK.map((c, i) => (
                <div key={i} style={{
                  width: CARD_W, flexShrink: 0, borderRadius: 14, overflow: 'hidden',
                  position: 'relative', cursor: 'pointer',
                  boxShadow: '0 8px 28px rgba(0,0,0,0.38)',
                  transition: 'transform 0.28s',
                }}
                  onMouseEnter={e => e.currentTarget.style.transform = 'translateY(-7px) scale(1.03)'}
                  onMouseLeave={e => e.currentTarget.style.transform = ''}
                >
                  <img src={c.img} alt={c.label} style={{ width: '100%', height: 148, objectFit: 'cover', display: 'block' }} />
                  <div style={{
                    position: 'absolute', inset: 0,
                    background: `linear-gradient(160deg, transparent 20%, ${c.g})`,
                    display: 'flex', flexDirection: 'column',
                    alignItems: 'center', justifyContent: 'flex-end',
                    padding: '10px 10px 14px', gap: 4,
                  }}>
                    <span style={{ fontSize: 10, fontWeight: 800, letterSpacing: 1.5, background: 'rgba(255,255,255,0.22)', color: '#fff', padding: '2px 10px', borderRadius: 99 }}>
                      {c.badge}
                    </span>
                    <p style={{ fontWeight: 700, fontSize: 13, color: '#fff', margin: 0, textAlign: 'center' }}>{c.label}</p>
                    <p style={{ fontSize: 11, color: 'rgba(255,255,255,0.84)', margin: 0, textAlign: 'center' }}>{c.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Dots for offer cards */}
          <div style={{ display: 'flex', justifyContent: 'center', gap: 6, marginTop: 14 }}>
            {OFFERS.map((_, i) => (
              <button key={i}
                onClick={() => { setAnim(true); setPos(N + i); }}
                style={{
                  border: 'none', cursor: 'pointer', borderRadius: 99, transition: 'all 0.32s',
                  width: i === dotIdx ? 22 : 7, height: 7,
                  background: i === dotIdx ? 'var(--primary)' : 'rgba(255,255,255,0.4)',
                }}
              />
            ))}
          </div>

          {/* Stats */}
        <div style={{ display: 'flex', gap: 28, marginBottom: 28, flexWrap: 'wrap', justifyContent: 'center' }}>
          {[['10K+', 'Happy Customers'], ['25 min', 'Avg Delivery'], ['4.9', 'Rating'], ['50+', 'Restaurants']].map(([n, l]) => (
            <div key={l}>
              <p style={{ fontWeight: 800, fontSize: 'clamp(1rem,3vw,1.35rem)', color: '#fff', margin: 0 }}>{n}</p>
              <p style={{ fontSize: 11, color: 'rgba(255,255,255,0.68)', letterSpacing: 1, margin: 0 }}>{l}</p>
            </div>
          ))}
        </div>
        </div>
      </div>
    </section>
  );
}
