import React from 'react';
import { useLocation, Link } from 'react-router-dom';
import { openWhatsApp, registrationMessage } from '../utils/whatsapp';

export default function SuccessPage() {
  const { state } = useLocation();
  const studentName = state?.studentName || 'Student';
  const courseName  = state?.courseName  || 'your course';

  return (
    <div className="min-h-screen bg-[#0d0d0d] flex items-center justify-center px-4 pt-20 pb-16 relative overflow-hidden">
      {/* BG decoration */}
      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#c9a84c] via-[#e8c97a] to-[#a07830]"></div>
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full bg-[#c9a84c]/5 blur-3xl"></div>
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 rounded-full bg-[#25D366]/5 blur-3xl"></div>
      </div>

      <div className="relative z-10 max-w-md w-full text-center">
        {/* Success ring */}
        <div className="relative w-28 h-28 mx-auto mb-8">
          <div className="absolute inset-0 rounded-full bg-emerald-500/20 animate-ping"></div>
          <div className="relative w-28 h-28 rounded-full bg-emerald-500/15 border-2 border-emerald-500/40 flex items-center justify-center">
            <svg className="w-14 h-14 text-emerald-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path className="checkmark-animate" strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
          </div>
        </div>

        <div className="text-[#c9a84c] text-xs tracking-[0.3em] uppercase mb-3" style={{fontFamily:'Cinzel,serif'}}>Registration Successful</div>
        <h1 className="text-4xl font-bold text-white mb-3" style={{fontFamily:'Cormorant Garamond,serif'}}>
          Welcome, {studentName}!
        </h1>
        <p className="text-white/50 mb-10 leading-relaxed">
          Your enrollment for <span className="text-[#c9a84c] font-semibold">{courseName}</span> has been received.<br/>
          Our team will reach out within 24 hours.
        </p>

        {/* WhatsApp confirmation card */}
        <div className="bg-[#111118] rounded-2xl p-6 mb-6 border border-[#25D366]/20 text-left">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-full bg-[#25D366]/20 flex items-center justify-center text-2xl">💬</div>
            <div>
              <div className="font-semibold text-white text-sm">WhatsApp Confirmation Sent</div>
              <div className="text-white/30 text-xs">Check your WhatsApp messages</div>
            </div>
          </div>
          <div className="bg-[#1a2a1f] rounded-xl p-4 border border-[#25D366]/10 text-sm text-white/70 leading-relaxed">
            🎉 <strong className="text-[#25D366]">Welcome to Mudra Academy!</strong><br/>
            Thank you for registering for <strong>{courseName}</strong>. Our team will contact you within 24 hours...
          </div>
        </div>

        {/* Next steps */}
        <div className="bg-[#111118] rounded-2xl p-6 mb-6 border border-white/5 text-left space-y-3">
          <h3 className="font-semibold text-white mb-4" style={{fontFamily:'Cinzel,serif',fontSize:'0.75rem',letterSpacing:'0.15em'}}>WHAT HAPPENS NEXT</h3>
          {[
            ['📞', 'Our counselor calls within 24 hours'],
            ['🎯', 'FREE demo class gets scheduled for you'],
            ['📅', 'Batch timing confirmed as per your preference'],
            ['🎵', 'Your musical journey begins!'],
          ].map(([icon, text]) => (
            <div key={text} className="flex items-center gap-3">
              <span className="text-xl">{icon}</span>
              <span className="text-white/60 text-sm">{text}</span>
            </div>
          ))}
        </div>

        {/* Actions */}
        <div className="space-y-3">
          <button
            onClick={() => openWhatsApp(registrationMessage(courseName))}
            className="w-full py-4 rounded-xl text-white text-sm font-semibold flex items-center justify-center gap-2 bg-gradient-to-r from-[#25D366] to-[#128C7E] hover:shadow-[0_12px_30px_rgba(37,211,102,0.35)] hover:-translate-y-0.5 transition-all"
          >
            💬 Chat with Mudra Academy on WhatsApp
          </button>
          <Link to="/"
            className="w-full py-4 rounded-xl border border-white/10 text-white/60 hover:text-white hover:border-white/20 text-sm flex items-center justify-center transition-all"
          >
            ← Back to Home
          </Link>
        </div>
      </div>
    </div>
  );
}
