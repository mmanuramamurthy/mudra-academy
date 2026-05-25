import React, { useState } from 'react';
import { openWhatsApp, WHATSAPP_NUMBER } from '../utils/whatsapp';

const WAIcon = ({ size = 'w-7 h-7' }) => (
  <svg className={size} fill="currentColor" viewBox="0 0 24 24">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/>
    <path d="M12 0C5.373 0 0 5.373 0 12c0 2.123.552 4.117 1.52 5.847L0 24l6.335-1.502A11.94 11.94 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 22c-1.846 0-3.576-.5-5.063-1.373L3 21.5l.912-3.837A10 10 0 012 12C2 6.477 6.477 2 12 2s10 4.477 10 10-4.477 10-10 10z"/>
  </svg>
);

const greetMsg = "Welcome to Mudra Academy! 🎵\n\nHow can we help you today?\n\n🎸 Guitar  🎹 Piano  💃 Dance\n🎤 Vocals  🎨 Art  🥁 Tabla\n\nType a course name to know more, or ask anything!";

export default function WhatsAppWidget() {
  const [expanded, setExpanded] = useState(false);

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-3">
      {/* Chat popup */}
      {expanded && (
        <div
          className="w-80 rounded-2xl overflow-hidden shadow-2xl border border-white/10"
          style={{
            background: 'linear-gradient(145deg, #1a1a2e, #16213e)',
            boxShadow: '0 25px 60px rgba(0,0,0,0.45), 0 0 0 1px rgba(201,168,76,0.1)',
            animation: 'reveal-up 0.3s ease forwards'
          }}
        >
          {/* Header */}
          <div className="px-5 py-4 flex items-center gap-3" style={{background:'linear-gradient(135deg,#25D366,#128C7E)'}}>
            <div className="w-11 h-11 rounded-full bg-white/20 flex items-center justify-center flex-shrink-0 text-2xl">🎵</div>
            <div className="flex-1">
              <div className="text-white font-semibold text-sm">Mudra Academy</div>
              <div className="flex items-center gap-1.5 text-green-200 text-xs mt-0.5">
                <span className="w-2 h-2 rounded-full bg-green-300 animate-pulse"></span>
                Online · Replies instantly
              </div>
            </div>
            <button onClick={() => setExpanded(false)} className="text-white/60 hover:text-white transition-colors">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          {/* Chat body */}
          <div className="p-4 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGRlZnM+PHBhdHRlcm4gaWQ9ImEiIHdpZHRoPSI2MCIgaGVpZ2h0PSI2MCIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHBhdGggZD0iTTEwIDEwaDQwdjQwSDF6IiBmaWxsPSJub25lIiBzdHJva2U9InJnYmEoMjU1LDI1NSwyNTUsMC4wMykiIHN0cm9rZS13aWR0aD0iMSIvPjwvcGF0dGVybj48L2RlZnM+PHJlY3Qgd2lkdGg9IjYwIiBoZWlnaHQ9IjYwIiBmaWxsPSJ1cmwoI2EpIi8+PC9zdmc+')] bg-[#0d1117]">
            {/* Incoming message */}
            <div className="flex gap-2 mb-3">
              <div className="w-8 h-8 rounded-full bg-green-500/20 flex items-center justify-center text-sm flex-shrink-0">🎵</div>
              <div className="max-w-[80%]">
                <div className="bg-[#1e2a3a] rounded-2xl rounded-tl-none px-4 py-3 shadow-sm">
                  <p className="text-white/80 text-xs leading-relaxed">
                    Welcome to <strong className="text-white">Mudra Academy!</strong> 🎵<br/>
                    How can we help you today?
                  </p>
                </div>
                <p className="text-white/20 text-xs mt-1 ml-1">Just now</p>
              </div>
            </div>

            {/* Quick reply chips */}
            <div className="flex flex-wrap gap-2 mb-4">
              {['Guitar Classes 🎸', 'Book Demo 🎯', 'Fee Structure 💰', 'Timings 🕐'].map(chip => (
                <button
                  key={chip}
                  onClick={() => openWhatsApp(greetMsg, WHATSAPP_NUMBER)}
                  className="px-3 py-1.5 text-xs rounded-full border border-green-500/30 text-green-400 hover:bg-green-500/10 transition-colors"
                >
                  {chip}
                </button>
              ))}
            </div>
          </div>

          {/* CTA */}
          <div className="p-4 border-t border-white/5 bg-[#0d1117]">
            <button
              onClick={() => openWhatsApp(greetMsg, WHATSAPP_NUMBER)}
              className="w-full py-3 rounded-xl text-white text-sm font-semibold flex items-center justify-center gap-2 bg-gradient-to-r from-[#25D366] to-[#128C7E] hover:opacity-90 transition-opacity"
            >
              <WAIcon size="w-4 h-4" />
              Continue on WhatsApp
            </button>
          </div>
        </div>
      )}

      {/* Float button */}
      <div className="relative">
        {/* Notification dot */}
        {!expanded && (
          <div className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 rounded-full flex items-center justify-center text-white text-xs font-bold z-10 border-2 border-white">
            1
          </div>
        )}
        <button
          onClick={() => setExpanded(!expanded)}
          className="w-16 h-16 rounded-full text-white flex items-center justify-center transition-all duration-300 hover:scale-110 whatsapp-pulse shadow-2xl"
          style={{background:'linear-gradient(135deg,#25D366,#128C7E)'}}
          aria-label="Chat on WhatsApp"
        >
          {expanded ? (
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          ) : (
            <WAIcon size="w-8 h-8" />
          )}
        </button>
      </div>
    </div>
  );
}
