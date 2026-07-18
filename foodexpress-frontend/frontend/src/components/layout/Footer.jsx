import React from 'react';
import {
  FaUtensils, FaFacebookF, FaTwitter, FaInstagram, FaYoutube,
  FaMapMarkerAlt, FaPhone, FaEnvelope, FaClock, FaApple, FaGooglePlay, FaHeart,
} from 'react-icons/fa';

const Footer = () => (
  <footer style={{ background:'#09090c', color:'#fff', paddingTop:56, paddingBottom:24 }}>
    <div style={{ maxWidth:1280, margin:'0 auto', padding:'0 16px' }}>
      <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fit, minmax(210px, 1fr))', gap:40, marginBottom:40 }}>

        {/* Brand */}
        <div>
          <div style={{ display:'flex', alignItems:'center', gap:9, marginBottom:14 }}>
            <div style={{ width:38, height:38, background:'var(--primary)', borderRadius:12, display:'flex', alignItems:'center', justifyContent:'center', boxShadow:'0 4px 16px rgba(var(--primary-rgb),0.35)' }}>
              <FaUtensils style={{ color:'#fff', fontSize:14 }} />
            </div>
            <span style={{ fontSize:20, fontWeight:800 }}>Food<span style={{ color:'var(--primary)' }}>Express</span></span>
          </div>
          <p style={{ color:'#9ca3af', fontSize:13, lineHeight:1.75, marginBottom:20 }}>
            Delivering fresh, delicious meals to your doorstep — fast, hot, and hassle-free.
          </p>

          <div style={{ marginBottom:20 }}>
            <h4 style={{ fontWeight:700, color:'#fff', marginBottom:12, fontSize:12, textTransform:'uppercase', letterSpacing:1.2 }}>Other Sources</h4>
            <ul style={{ listStyle:'none', display:'flex', flexDirection:'column', gap:8 }}>
              {[
                { label:'Coffee Time!', href:'https://gouthaman-10.github.io/Coffee-Time-/' },
                { label:'Foodie',       href:'https://bb-website-demo.vercel.app/' },
              ].map(l => (
                <li key={l.label}>
                  <a href={l.href} style={{ color:'#9ca3af', fontSize:13, textDecoration:'none', display:'flex', alignItems:'center', gap:8, transition:'color 0.2s' }}
                    onMouseEnter={e => e.currentTarget.style.color='var(--primary)'}
                    onMouseLeave={e => e.currentTarget.style.color='#9ca3af'}>
                    <span style={{ width:5, height:5, background:'var(--primary)', borderRadius:'50%', flexShrink:0 }} />{l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div style={{ display:'flex', gap:8 }}>
            {[
              { icon:<FaFacebookF />, hover:'#1877F2' },
              { icon:<FaTwitter />,   hover:'#1da1f2' },
              { icon:<FaInstagram />, hover:'#e1306c' },
              { icon:<FaYoutube />,   hover:'#ff0000' },
            ].map((s, i) => (
              <a key={i} href="/" style={{
                width:36, height:36, background:'#1c1c24', borderRadius:'50%',
                display:'flex', alignItems:'center', justifyContent:'center',
                color:'#9ca3af', fontSize:13, textDecoration:'none', transition:'all 0.2s',
              }}
                onMouseEnter={e => { e.currentTarget.style.background=s.hover; e.currentTarget.style.color='#fff'; e.currentTarget.style.transform='scale(1.12)'; }}
                onMouseLeave={e => { e.currentTarget.style.background='#1c1c24'; e.currentTarget.style.color='#9ca3af'; e.currentTarget.style.transform=''; }}>
                {s.icon}
              </a>
            ))}
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h4 style={{ fontWeight:700, color:'#fff', marginBottom:16, fontSize:12, textTransform:'uppercase', letterSpacing:1.2 }}>Quick Links</h4>
          <ul style={{ listStyle:'none', display:'flex', flexDirection:'column', gap:10 }}>
            {['Home','Categories','Contact Us','About Us','Offers & Deals'].map(l => (
              <li key={l}>
                <a href="#home" style={{ color:'#9ca3af', fontSize:13, textDecoration:'none', display:'flex', alignItems:'center', gap:8, transition:'color 0.2s' }}
                  onMouseEnter={e => e.currentTarget.style.color='var(--primary)'}
                  onMouseLeave={e => e.currentTarget.style.color='#9ca3af'}>
                  <span style={{ width:5, height:5, background:'var(--primary)', borderRadius:'50%', flexShrink:0 }} />{l}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Support */}
        <div>
          <h4 style={{ fontWeight:700, color:'#fff', marginBottom:16, fontSize:12, textTransform:'uppercase', letterSpacing:1.2 }}>Support</h4>
          <ul style={{ listStyle:'none', display:'flex', flexDirection:'column', gap:10 }}>
            {['FAQ','Privacy Policy','Terms of Service','Refund Policy','Delivery Info'].map(l => (
              <li key={l}>
                <a href="#" style={{ color:'#9ca3af', fontSize:13, textDecoration:'none', display:'flex', alignItems:'center', gap:8, transition:'color 0.2s' }}
                  onMouseEnter={e => e.currentTarget.style.color='var(--primary)'}
                  onMouseLeave={e => e.currentTarget.style.color='#9ca3af'}>
                  <span style={{ width:5, height:5, background:'var(--primary)', borderRadius:'50%', flexShrink:0 }} />{l}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h4 style={{ fontWeight:700, color:'#fff', marginBottom:16, fontSize:12, textTransform:'uppercase', letterSpacing:1.2 }}>Contact</h4>
          <ul style={{ listStyle:'none', display:'flex', flexDirection:'column', gap:12, marginBottom:20 }}>
            {[
              { icon:<FaMapMarkerAlt />, text:'Chennai, Tamil Nadu, India' },
              { icon:<FaPhone />,        text:'+91 (000) 123-4567' },
              { icon:<FaEnvelope />,     text:'support@foodexpress.com' },
              { icon:<FaClock />,        text:'24/7 Support Available' },
            ].map((c,i) => (
              <li key={i} style={{ display:'flex', gap:10, alignItems:'flex-start' }}>
                <span style={{ color:'var(--primary)', flexShrink:0, marginTop:1, fontSize:13 }}>{c.icon}</span>
                <span style={{ color:'#9ca3af', fontSize:13, lineHeight:1.5 }}>{c.text}</span>
              </li>
            ))}
          </ul>
          <div style={{ display:'flex', gap:8, flexWrap:'wrap' }}>
            {[
              { icon:<FaApple style={{ fontSize:18 }} />, top:'Download on', bot:'App Store' },
              { icon:<FaGooglePlay style={{ fontSize:16 }} />, top:'Get it on', bot:'Google Play' },
            ].map((a,i) => (
              <a key={i} href="/" style={{
                display:'flex', alignItems:'center', gap:9, background:'#1c1c24',
                padding:'9px 14px', borderRadius:12, textDecoration:'none', transition:'background 0.2s',
              }}
                onMouseEnter={e => e.currentTarget.style.background='#2a2a36'}
                onMouseLeave={e => e.currentTarget.style.background='#1c1c24'}>
                <span style={{ color:'#fff' }}>{a.icon}</span>
                <div>
                  <p style={{ fontSize:10, color:'#9ca3af', margin:0 }}>{a.top}</p>
                  <p style={{ fontSize:12, fontWeight:700, color:'#fff', margin:0 }}>{a.bot}</p>
                </div>
              </a>
            ))}
          </div>
        </div>
      </div>

      <div style={{ paddingTop:20, borderTop:'1px solid #1c1c24', display:'flex', flexWrap:'wrap', justifyContent:'space-between', alignItems:'center', gap:12 }}>
        <p style={{ color:'#4b5563', fontSize:12, margin:0 }}>
          © 2026 FoodExpress. Made with <FaHeart style={{ display:'inline', color:'var(--primary)', margin:'0 3px' }} /> by Gouthaman M
        </p>
        <div style={{ display:'flex', gap:20 }}>
          {['Privacy','Terms','Sitemap'].map(l => (
            <a key={l} href="/" style={{ color:'#4b5563', fontSize:12, textDecoration:'none', transition:'color 0.2s' }}
              onMouseEnter={e => e.currentTarget.style.color='var(--primary)'}
              onMouseLeave={e => e.currentTarget.style.color='#4b5563'}>{l}</a>
          ))}
        </div>
      </div>
    </div>
  </footer>
);

export default Footer;
