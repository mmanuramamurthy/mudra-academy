import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { openWhatsApp, counselorMessage } from '../utils/whatsapp';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => { setMenuOpen(false); }, [location]);

  const isActive = (path) => location.pathname === path;
  const isLight = scrolled || location.pathname !== '/';

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
      isLight
        ? 'bg-[#0d0d0d]/95 backdrop-blur-xl shadow-[0_4px_30px_rgba(0,0,0,0.4)] border-b border-[#c9a84c]/10'
        : 'bg-transparent'
    }`}>
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="flex items-center justify-between py-3.5">

          {/* Logo */}
          <Link to="/" className="flex items-center gap-3 group">
            <div className="relative w-11 h-11 flex-shrink-0">
              <div className="absolute inset-0 rounded-full bg-gradient-to-br from-[#c9a84c] via-[#e8c97a] to-[#a07830] shadow-[0_0_20px_rgba(201,168,76,0.4)] group-hover:shadow-[0_0_30px_rgba(201,168,76,0.6)] transition-all"></div>
              <div className="absolute inset-0 flex items-center justify-center text-[#0d0d0d] font-bold text-lg" style={{fontFamily:'Cinzel,serif'}}>M</div>
            </div>
            <div className="hidden sm:block">
              <div className="font-bold text-xl text-white leading-tight" style={{fontFamily:'Cormorant Garamond,serif',letterSpacing:'0.03em'}}>
                Mudra Academy
              </div>
              <div className="text-[9px] text-[#c9a84c]/80 tracking-[0.3em] uppercase" style={{fontFamily:'Cinzel,serif'}}>
                Music · Dance · Art
              </div>
            </div>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-1">
            {[{ to: '/', label: 'Home' }, { to: '/courses', label: 'Courses' }, { to: '/register', label: 'Enroll' }].map(l => (
              <Link key={l.to} to={l.to}
                className={`px-4 py-2 rounded-lg text-xs tracking-[0.2em] uppercase transition-all duration-300 ${isActive(l.to) ? 'text-[#c9a84c] bg-[#c9a84c]/10' : 'text-white/65 hover:text-[#c9a84c] hover:bg-white/5'}`}
                style={{fontFamily:'Cinzel,serif'}}
              >{l.label}</Link>
            ))}
            <Link to="/admin" className="px-4 py-2 text-white/25 hover:text-white/50 text-xs tracking-[0.2em] uppercase transition-colors" style={{fontFamily:'Cinzel,serif'}}>Admin</Link>
          </div>

          {/* Desktop CTA */}
          <div className="hidden md:flex items-center gap-3">
            <button
              onClick={() => openWhatsApp(counselorMessage())}
              className="flex items-center gap-2 px-5 py-2.5 rounded-full text-white text-xs font-semibold bg-gradient-to-r from-[#25D366] to-[#128C7E] hover:shadow-[0_8px_25px_rgba(37,211,102,0.35)] hover:-translate-y-0.5 transition-all"
            >
              <WhatsAppIcon /> Chat With Us
            </button>
            <Link to="/register"
              className="px-5 py-2.5 rounded-full text-xs font-bold bg-gradient-to-r from-[#c9a84c] via-[#e8c97a] to-[#a07830] text-[#0d0d0d] hover:shadow-[0_8px_25px_rgba(201,168,76,0.4)] hover:-translate-y-0.5 transition-all uppercase tracking-[0.15em]"
              style={{fontFamily:'Cinzel,serif'}}
            >Register</Link>
          </div>

          {/* Mobile hamburger */}
          <button className="md:hidden flex flex-col items-center justify-center gap-1.5 w-10 h-10" onClick={() => setMenuOpen(!menuOpen)}>
            <span className={`block h-0.5 bg-white/80 transition-all duration-300 ${menuOpen ? 'w-6 rotate-45 translate-y-2' : 'w-6'}`}></span>
            <span className={`block h-0.5 bg-white/80 transition-all duration-300 ${menuOpen ? 'w-0 opacity-0' : 'w-4'}`}></span>
            <span className={`block h-0.5 bg-white/80 transition-all duration-300 ${menuOpen ? 'w-6 -rotate-45 -translate-y-2' : 'w-6'}`}></span>
          </button>
        </div>

        {/* Mobile Menu */}
        <div className={`md:hidden overflow-hidden transition-all duration-300 ${menuOpen ? 'max-h-80 pb-6' : 'max-h-0'}`}>
          <div className="border-t border-white/10 pt-4 space-y-1">
            {[{ to: '/', label: 'Home' }, { to: '/courses', label: 'Courses' }, { to: '/register', label: 'Enroll Now' }].map(l => (
              <Link key={l.to} to={l.to}
                className={`block px-4 py-3 rounded-xl text-xs tracking-[0.2em] uppercase transition-colors ${isActive(l.to) ? 'text-[#c9a84c] bg-[#c9a84c]/10' : 'text-white/65 hover:text-[#c9a84c]'}`}
                style={{fontFamily:'Cinzel,serif'}}
              >{l.label}</Link>
            ))}
            <div className="pt-3 flex gap-2">
              <button onClick={() => openWhatsApp(counselorMessage())}
                className="flex-1 py-3 rounded-xl text-white text-xs font-semibold flex items-center justify-center gap-1.5 bg-gradient-to-r from-[#25D366] to-[#128C7E]">
                <WhatsAppIcon /> WhatsApp
              </button>
              <Link to="/register" className="flex-1 py-3 rounded-xl text-xs text-center font-bold text-[#0d0d0d] bg-gradient-to-r from-[#c9a84c] via-[#e8c97a] to-[#a07830]" style={{fontFamily:'Cinzel,serif'}}>
                Register
              </Link>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
}

function WhatsAppIcon() {
  return (
    <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 24 24">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/>
      <path d="M12 0C5.373 0 0 5.373 0 12c0 2.123.552 4.117 1.52 5.847L0 24l6.335-1.502A11.94 11.94 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 22c-1.846 0-3.576-.5-5.063-1.373L3 21.5l.912-3.837A10 10 0 012 12C2 6.477 6.477 2 12 2s10 4.477 10 10-4.477 10-10 10z"/>
    </svg>
  );
}
