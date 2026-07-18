import React, { useState } from 'react';
import {
  FaMapMarkerAlt, FaPhone, FaEnvelope, FaClock, FaTruck, FaSearch,
  FaFacebookF, FaTwitter, FaInstagram, FaYoutube, FaWhatsapp,
  FaPaperPlane, FaHeadset, FaQuestionCircle, FaTimes
} from 'react-icons/fa';

const DEMO_ORDERS = [
  { id:'FX-123456', status:'Preparing',  time:'20-30 min', location:'Restaurant Kitchen', step:1 },
  { id:'FX-789012', status:'On the Way', time:'10-15 min', location:'Near your location', step:3 },
  { id:'FX-345678', status:'Delivered',  time:'Delivered',  location:'Your doorstep',      step:4 },
];
const STEPS = ['Order Placed','Preparing','On the Way','Delivered'];

const FAQs = [
  { q:'How long does delivery take?',      a:'Average 25-45 minutes depending on location.' },
  { q:'Can I cancel my order?',             a:'Cancel within 5 minutes from Order History in your profile.' },
  { q:'What payment methods do you accept?', a:'UPI, cards, wallets, and cash on delivery.' },
  { q:'Is there a minimum order amount?',   a:'Minimum ₹99. Free delivery above ₹299.' },
];

const ContactPage = () => {
  const [trackId, setTrackId]       = useState('');
  const [trackResult, setTrackResult] = useState(null);
  const [tracked, setTracked]       = useState(false);
  const [form, setForm]             = useState({ name:'', email:'', subject:'', message:'' });
  const [sent, setSent]             = useState(false);
  const [openFaq, setOpenFaq]       = useState(null);

  const handleTrack = () => {
    if (!trackId.trim()) return;
    const r = DEMO_ORDERS.find(o => o.id === trackId.trim().toUpperCase());
    setTrackResult(r || null);
    setTracked(true);
  };

  const cancelTrack = () => {
    setTracked(false);
    setTrackResult(null);
    setTrackId('');
  };

  const handleSend = (e) => {
    e.preventDefault();
    setSent(true);
    setForm({ name:'', email:'', subject:'', message:'' });
    setTimeout(() => setSent(false), 4000);
  };

  return (
    <section id="contact" className="py-16 base-bg">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="font-bold text-main mb-3">Contact Us</h2>
          <p className="text-sub max-w-xl mx-auto text-sm">
            Reach out, track your order, or browse our FAQs
          </p>
        </div>

        {/* ROW 1 */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">

          {/* Contact Info */}
          <div className="card-bg rounded-2xl p-6 border border-theme shadow-sm space-y-5">
            <h3 className="text-lg font-bold text-main flex items-center gap-2">
              <FaHeadset className="text-primary" /> Get in Touch
            </h3>
            {[
              { icon:<FaMapMarkerAlt/>, label:'Address',  text:'Chennai, Tamil Nadu, India' },
              { icon:<FaPhone/>,        label:'Phone',    text:'+91 (000) 123-4567' },
              { icon:<FaEnvelope/>,     label:'Email',    text:'support@foodexpress.com' },
              { icon:<FaClock/>,        label:'Hours',    text:'Mon to Fri : 9AM–10PM | Sat to Sun : 10AM–08PM '},
              { icon:<FaWhatsapp/>,     label:'WhatsApp', text:'+91 12345 67890' },
            ].map((c,i) => (
              <div key={i} className="flex items-start gap-4">
                <div className="w-10 h-10 bg-primary-light rounded-xl flex items-center justify-center text-primary flex-shrink-0">{c.icon}</div>
                <div>
                  <p className="text-xs text-sub font-medium uppercase tracking-wide">{c.label}</p>
                  <p className="text-sm text-main mt-0.5">{c.text}</p>
                </div>
              </div>
            ))}
            <div className="pt-4 border-t border-theme">
              <p className="text-xs text-sub mb-3 font-medium">Follow Us</p>
              <div className="flex gap-2 flex-wrap">
                {[
                  { icon:<FaFacebookF/>, bg:'bg-blue-600' },
                  { icon:<FaTwitter/>,   bg:'bg-sky-400' },
                  { icon:<FaInstagram/>, bg:'bg-pink-600' },
                  { icon:<FaYoutube/>,   bg:'bg-red-600' },
                  { icon:<FaWhatsapp/>,  bg:'bg-green-500' },
                ].map((s,i) => (
                  <a key={i} href="/"
                    className={`${s.bg} w-9 h-9 rounded-full flex items-center justify-center text-white text-sm hover:scale-110 transition-transform`}>
                    {s.icon}
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* ORDER TRACKING */}
          <div className="card-bg rounded-2xl p-6 border border-theme shadow-sm">
            <h3 className="text-lg font-bold text-main flex items-center gap-2 mb-1">
              <FaTruck className="text-primary" /> Track Your Order
            </h3>
            <p className="text-sub text-xs mb-4">Enter your tracking ID (try FX-123456)</p>

            {/* Input row — properly aligned */}
            <div className="flex flex-col sm:flex-row gap-2 mb-4">
              <input
                type="text" value={trackId}
                onChange={e => setTrackId(e.target.value)}
                placeholder="e.g. FX-123456"
                onKeyDown={e => e.key === 'Enter' && handleTrack()}
                className="flex-1 min-w-0 px-4 py-2.5 rounded-xl border text-sm focus:outline-none focus:ring-2 focus:ring-primary input-bg text-main"
              />
              <div className="flex gap-2 flex-shrink-0">
                <button onClick={handleTrack}
                  className="flex items-center gap-2 bg-primary text-white px-5 py-2.5 rounded-xl text-sm font-semibold hover:opacity-90 transition shadow whitespace-nowrap">
                  <FaSearch /> Track
                </button>
                {tracked && (
                  <button onClick={cancelTrack}
                    className="flex items-center gap-1.5 border border-theme text-sub px-4 py-2.5 rounded-xl text-sm hover:text-primary hover:border-primary transition whitespace-nowrap">
                    <FaTimes className="text-xs" /> Clear
                  </button>
                )}
              </div>
            </div>

            {/* Tracking result */}
            {tracked && (
              trackResult ? (
                <div className="bg-green-50 dark:bg-green-900/20 rounded-xl p-4">
                  <div className="flex flex-wrap justify-between items-center gap-2 mb-3">
                    <span className="font-bold text-sm text-main">{trackResult.id}</span>
                    <span className={`text-xs px-3 py-1 rounded-full font-semibold text-white
                      ${trackResult.status==='Delivered'?'bg-green-500':trackResult.status==='On the Way'?'bg-blue-500':'bg-orange-500'}`}>
                      {trackResult.status}
                    </span>
                  </div>
                  <p className="text-sub text-xs mb-1 flex items-center gap-1"><FaMapMarkerAlt style={{fontSize:10}} /> {trackResult.location}</p>
                  <p className="text-sub text-xs mb-5 flex items-center gap-1"><FaClock style={{fontSize:10}} /> ETA: {trackResult.time}</p>
                  {/* Steps */}
                  <div className="relative">
                    <div className="flex justify-between relative z-10">
                      {STEPS.map((s,i) => (
                        <div key={i} className="flex flex-col items-center flex-1 text-center">
                          <div className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold mb-1
                            ${i<trackResult.step?'bg-primary text-white':'bg-gray-200 text-gray-500'}`}>
                            {i+1}
                          </div>
                          <span className="text-[10px] text-sub leading-tight hidden sm:block">{s}</span>
                        </div>
                      ))}
                    </div>
                    <div className="absolute top-3.5 left-3.5 right-3.5 h-0.5 bg-gray-200 -z-0" />
                  </div>
                </div>
              ) : (
                <div className="bg-red-50 rounded-xl p-4 text-center">
                  <p className="text-red-600 text-sm mb-2 flex items-center gap-2 justify-center"><FaTimes style={{fontSize:11}} /> Order not found. Check your tracking ID.</p>
                  <button onClick={cancelTrack}
                    className="text-xs text-red-400 hover:text-red-600 underline">Clear & try again</button>
                </div>
              )
            )}

            {/* Map */}
            <div className="mt-5 rounded-xl overflow-hidden border border-theme">
              <p className="text-xs font-semibold text-main px-4 py-2 border-b border-theme flex items-center gap-2">
                <FaMapMarkerAlt className="text-primary" /> Our Location
              </p>
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3916.2654749591843!2d80.2435!3d13.0827!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a5267d0b4a1f6e7%3A0x50b1d0d8c2e3f4a5!2sChennai%2C%20Tamil%20Nadu!5e0!3m2!1sen!2sin!4v1714040000000!5m2!1sen!2sin"
                width="100%" height="200" style={{border:0}} allowFullScreen loading="lazy" title="Our Location" />
            </div>
          </div>
        </div>

        {/* ROW 2 */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">

          {/* Contact Form */}
          <div className="card-bg rounded-2xl p-6 border border-theme shadow-sm">
            <h3 className="text-lg font-bold text-main mb-4 flex items-center gap-2">
              <FaPaperPlane className="text-primary" /> Send Us a Message
            </h3>
            {sent && (
              <div className="bg-green-100 text-green-700 text-sm rounded-xl px-4 py-3 mb-4 font-medium">
                Message sent! We'll respond within 24 hours.
              </div>
            )}
            <div className="space-y-3">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <input type="text" placeholder="Your Name" value={form.name}
                  onChange={e => setForm({...form, name:e.target.value})}
                  className="px-4 py-2.5 rounded-xl border text-sm focus:outline-none focus:ring-2 focus:ring-primary input-bg text-main w-full" />
                <input type="email" placeholder="Email Address" value={form.email}
                  onChange={e => setForm({...form, email:e.target.value})}
                  className="px-4 py-2.5 rounded-xl border text-sm focus:outline-none focus:ring-2 focus:ring-primary input-bg text-main w-full" />
              </div>
              <input type="text" placeholder="Subject" value={form.subject}
                onChange={e => setForm({...form, subject:e.target.value})}
                className="w-full px-4 py-2.5 rounded-xl border text-sm focus:outline-none focus:ring-2 focus:ring-primary input-bg text-main" />
              <textarea rows={5} placeholder="Your message..." value={form.message}
                onChange={e => setForm({...form, message:e.target.value})}
                className="w-full px-4 py-2.5 rounded-xl border text-sm focus:outline-none focus:ring-2 focus:ring-primary input-bg text-main resize-none" />
              <button onClick={handleSend}
                className="w-full bg-primary text-white py-3 rounded-xl font-semibold text-sm hover:opacity-90 transition flex items-center justify-center gap-2 shadow-md">
                <FaPaperPlane /> Send Message
              </button>
            </div>
          </div>

          {/* FAQ */}
          <div className="card-bg rounded-2xl p-6 border border-theme shadow-sm">
            <h3 className="text-lg font-bold text-main mb-4 flex items-center gap-2">
              <FaQuestionCircle className="text-primary" /> Frequently Asked
            </h3>
            <div className="space-y-2">
              {FAQs.map((f,i) => (
                <div key={i} className="border border-theme rounded-xl overflow-hidden">
                  <button onClick={() => setOpenFaq(openFaq===i ? null : i)}
                    className="w-full flex justify-between items-center px-4 py-3 text-left text-sm font-medium text-main hover:bg-primary-light transition">
                    {f.q}
                    <span className={`text-primary ml-3 text-lg transition-transform duration-200 ${openFaq===i?'rotate-45':''}`}>+</span>
                  </button>
                  {openFaq===i && (
                    <div className="px-4 pb-4 text-sub text-xs leading-relaxed border-t border-theme pt-2">{f.a}</div>
                  )}
                </div>
              ))}
            </div>
            <div className="grid grid-cols-3 gap-4 mt-6 pt-4 border-t border-theme">
              {[{n:'25 min',l:'Avg Delivery'},{n:'4.9',l:'Rating'},{n:'10K+',l:'Customers'}].map((s,i) => (
                <div key={i} className="text-center">
                  <p className="text-primary font-bold text-lg">{s.n}</p>
                  <p className="text-sub text-xs">{s.l}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactPage;
