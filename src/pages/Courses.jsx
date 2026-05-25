import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { COURSES } from '../utils/constants';
import { openWhatsApp, registrationMessage, demoMessage } from '../utils/whatsapp';

const WAIcon = () => (
  <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 24 24">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/>
    <path d="M12 0C5.373 0 0 5.373 0 12c0 2.123.552 4.117 1.52 5.847L0 24l6.335-1.502A11.94 11.94 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 22c-1.846 0-3.576-.5-5.063-1.373L3 21.5l.912-3.837A10 10 0 012 12C2 6.477 6.477 2 12 2s10 4.477 10 10-4.477 10-10 10z"/>
  </svg>
);

export default function Courses() {
  const [filter, setFilter] = useState('all');
  const musicIds = ['guitar', 'keyboard', 'vocals', 'tabla'];
  const filtered = filter === 'all' ? COURSES
    : filter === 'music' ? COURSES.filter(c => musicIds.includes(c.id))
    : filter === 'dance' ? COURSES.filter(c => c.id === 'dance')
    : COURSES.filter(c => c.id === 'art');

  return (
    <div className="min-h-screen bg-[#faf7f0]">
      {/* Hero */}
      <section className="relative pt-36 pb-24 overflow-hidden">
        <img src="https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=1600&q=85" alt="Courses hero" className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0d0d0d]/90 via-[#0d0d0d]/70 to-[#0d0d0d]/50"></div>
        <div className="relative z-10 max-w-7xl mx-auto px-6 text-center text-white">
          <div className="text-[#c9a84c] text-xs tracking-[0.35em] uppercase mb-5" style={{fontFamily:'Cinzel,serif'}}>Explore</div>
          <h1 className="text-6xl font-bold mb-4" style={{fontFamily:'Cormorant Garamond,serif'}}>Our Courses</h1>
          <div className="w-16 h-0.5 mx-auto bg-gradient-to-r from-transparent via-[#c9a84c] to-transparent mb-6"></div>
          <p className="text-white/60 max-w-xl mx-auto leading-relaxed text-lg">Six artforms. Expert instructors. Free demo class for every course — no commitment required.</p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-6 py-16">
        {/* Filter */}
        <div className="flex flex-wrap gap-3 mb-12 justify-center">
          {[['all','All Courses'],['music','Music'],['dance','Dance'],['art','Art']].map(([id, label]) => (
            <button key={id} onClick={() => setFilter(id)}
              className={`px-6 py-2.5 rounded-full text-xs font-medium tracking-wide transition-all duration-300 ${filter === id ? 'bg-[#0d0d0d] text-[#c9a84c] shadow-lg' : 'bg-white text-gray-500 border border-gray-200 hover:border-[#c9a84c]/50 hover:text-[#c9a84c]'}`}
              style={{fontFamily:'Cinzel,serif'}}>
              {label}
            </button>
          ))}
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filtered.map((course) => (
            <div key={course.id} className="group bg-white rounded-2xl overflow-hidden shadow-[0_4px_24px_rgba(0,0,0,0.07)] border border-gray-100 transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_30px_60px_rgba(0,0,0,0.15)]">
              {/* Image */}
              <div className="relative h-64 overflow-hidden">
                <img src={course.image} alt={course.name} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" loading="lazy" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0d0d0d]/80 via-[#0d0d0d]/20 to-transparent"></div>
                <div className="absolute bottom-5 left-6 right-6">
                  <div className="text-3xl mb-1">{course.icon}</div>
                  <h3 className="text-2xl font-bold text-white" style={{fontFamily:'Cormorant Garamond,serif'}}>{course.name}</h3>
                </div>
                <div className="absolute top-5 right-5">
                  <span className="bg-[#c9a84c] text-[#0d0d0d] text-xs font-bold px-3 py-1.5 rounded-full" style={{fontFamily:'Cinzel,serif'}}>{course.fee}</span>
                </div>
              </div>
              {/* Content */}
              <div className="p-6">
                <p className="text-gray-500 text-sm leading-relaxed mb-5">{course.longDescription}</p>
                <div className="grid grid-cols-2 gap-2 mb-5">
                  {course.highlights.map(h => (
                    <div key={h} className="flex items-center gap-2 text-sm text-gray-600">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#c9a84c] flex-shrink-0"></span>
                      {h}
                    </div>
                  ))}
                </div>
                <div className="flex items-center gap-4 text-xs text-gray-400 mb-5 pb-5 border-b border-gray-100">
                  <span className="flex items-center gap-1.5">
                    <svg className="w-3.5 h-3.5 text-[#c9a84c]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                    {course.duration}
                  </span>
                  <span className="flex items-center gap-1.5">
                    <svg className="w-3.5 h-3.5 text-[#c9a84c]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" /></svg>
                    {course.levels.join(' · ')}
                  </span>
                </div>
                <div className="space-y-2">
                  <button onClick={() => openWhatsApp(registrationMessage(course.name))}
                    className={`w-full py-3 rounded-xl text-sm font-semibold text-white bg-gradient-to-r ${course.color} hover:opacity-90 transition-all flex items-center justify-center gap-2`}>
                    <WAIcon /> Register via WhatsApp
                  </button>
                  <div className="grid grid-cols-2 gap-2">
                    <button onClick={() => openWhatsApp(demoMessage(course.name))}
                      className="py-2.5 rounded-xl text-xs font-medium border border-emerald-200 text-emerald-600 hover:bg-emerald-50 transition-colors flex items-center justify-center gap-1">
                      🎯 Free Demo
                    </button>
                    <Link to={`/courses/${course.id}`}
                      className="py-2.5 rounded-xl text-xs font-medium border border-[#c9a84c]/40 text-[#a07830] hover:bg-[#c9a84c]/8 transition-colors flex items-center justify-center">
                      View Details
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Batch Schedule */}
        <div className="mt-20 bg-white rounded-2xl p-10 shadow-[0_4px_24px_rgba(0,0,0,0.06)] border border-gray-100">
          <div className="text-center mb-10">
            <div className="text-[#c9a84c] text-xs tracking-[0.3em] uppercase mb-3" style={{fontFamily:'Cinzel,serif'}}>Flexible Timing</div>
            <h2 className="text-4xl font-bold text-[#0d0d0d]" style={{fontFamily:'Cormorant Garamond,serif'}}>Batch Schedule</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              { label: 'Morning Batches', times: ['7:00 AM', '8:00 AM', '9:00 AM', '10:00 AM', '11:00 AM'], bg: 'bg-amber-50', border: 'border-amber-200', icon: '🌅' },
              { label: 'Afternoon Batches', times: ['12:00 PM', '1:00 PM', '2:00 PM'], bg: 'bg-sky-50', border: 'border-sky-200', icon: '☀️' },
              { label: 'Evening Batches', times: ['4:00 PM', '5:00 PM', '6:00 PM', '7:00 PM', '7:30 PM'], bg: 'bg-violet-50', border: 'border-violet-200', icon: '🌆' },
            ].map(batch => (
              <div key={batch.label} className={`p-6 rounded-2xl border ${batch.bg} ${batch.border}`}>
                <div className="flex items-center gap-3 mb-4">
                  <span className="text-2xl">{batch.icon}</span>
                  <h3 className="font-semibold text-gray-800">{batch.label}</h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {batch.times.map(t => (
                    <span key={t} className="bg-white px-3 py-1.5 rounded-full text-sm text-gray-600 border border-white shadow-sm font-medium">{t}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
