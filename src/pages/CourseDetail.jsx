import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { COURSES } from '../utils/constants';
import { openWhatsApp, registrationMessage, demoMessage, counselorMessage } from '../utils/whatsapp';

export default function CourseDetail() {
  const { courseId } = useParams();
  const course = COURSES.find(c => c.id === courseId);

  if (!course) return (
    <div className="min-h-screen flex items-center justify-center pt-20 bg-[#faf7f0]">
      <div className="text-center">
        <div className="text-6xl mb-4">🎵</div>
        <h2 className="text-2xl font-bold text-gray-700 mb-2" style={{fontFamily:'Cormorant Garamond,serif'}}>Course Not Found</h2>
        <Link to="/courses" className="text-[#c9a84c] hover:underline">← Back to Courses</Link>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-[#faf7f0]">
      {/* Hero */}
      <section className="relative h-[60vh] min-h-[480px] flex items-end overflow-hidden">
        <img src={course.heroImage} alt={course.name} className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0d0d0d]/95 via-[#0d0d0d]/40 to-transparent"></div>
        <div className="relative z-10 max-w-7xl mx-auto px-6 pb-14 w-full">
          <Link to="/courses" className="text-white/50 hover:text-[#c9a84c] text-sm flex items-center gap-1 mb-6 transition-colors">
            ← Back to Courses
          </Link>
          <div className="flex items-end gap-5">
            <span className="text-6xl">{course.icon}</span>
            <div>
              <div className="text-[#c9a84c] text-xs tracking-[0.3em] uppercase mb-2" style={{fontFamily:'Cinzel,serif'}}>{course.levels.join(' · ')}</div>
              <h1 className="text-5xl font-bold text-white" style={{fontFamily:'Cormorant Garamond,serif'}}>{course.name}</h1>
              <p className="text-white/60 mt-2 text-lg">{course.description}</p>
            </div>
          </div>
        </div>
      </section>

      <div className="max-w-4xl mx-auto px-6 py-12 space-y-8">
        {/* Quick Info */}
        <div className="bg-white rounded-2xl p-6 shadow-[0_4px_24px_rgba(0,0,0,0.07)] border border-gray-100 grid sm:grid-cols-3 gap-4">
          {[
            { icon: '⏱️', label: 'Duration', value: course.duration },
            { icon: '💰', label: 'Monthly Fee', value: course.fee },
            { icon: '🎓', label: 'Levels', value: course.levels.join(', ') },
          ].map(item => (
            <div key={item.label} className="text-center p-4 bg-gray-50 rounded-xl">
              <div className="text-2xl mb-2">{item.icon}</div>
              <div className="text-xs text-gray-400 uppercase tracking-wide mb-1" style={{fontFamily:'Cinzel,serif'}}>{item.label}</div>
              <div className="font-semibold text-gray-800">{item.value}</div>
            </div>
          ))}
        </div>

        {/* About */}
        <div className="bg-white rounded-2xl p-8 shadow-[0_4px_24px_rgba(0,0,0,0.07)] border border-gray-100">
          <h2 className="text-3xl font-bold text-[#0d0d0d] mb-4" style={{fontFamily:'Cormorant Garamond,serif'}}>About This Course</h2>
          <div className="w-10 h-0.5 bg-gradient-to-r from-[#c9a84c] to-transparent mb-5"></div>
          <p className="text-gray-600 leading-relaxed text-base">{course.longDescription}</p>
        </div>

        {/* Highlights */}
        <div className="bg-white rounded-2xl p-8 shadow-[0_4px_24px_rgba(0,0,0,0.07)] border border-gray-100">
          <h2 className="text-3xl font-bold text-[#0d0d0d] mb-6" style={{fontFamily:'Cormorant Garamond,serif'}}>What You'll Learn</h2>
          <div className="grid sm:grid-cols-2 gap-3">
            {course.highlights.map(h => (
              <div key={h} className="flex items-center gap-3 p-4 bg-gray-50 rounded-xl">
                <div className="w-8 h-8 rounded-full bg-[#c9a84c]/15 text-[#a07830] flex items-center justify-center text-sm font-bold flex-shrink-0">✓</div>
                <span className="text-gray-700">{h}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Gallery */}
        <div className="bg-white rounded-2xl p-8 shadow-[0_4px_24px_rgba(0,0,0,0.07)] border border-gray-100">
          <h2 className="text-3xl font-bold text-[#0d0d0d] mb-6" style={{fontFamily:'Cormorant Garamond,serif'}}>Gallery</h2>
          <div className="grid grid-cols-3 gap-3">
            {course.galleryImages.map((src, i) => (
              <div key={i} className="rounded-xl overflow-hidden aspect-square">
                <img src={src} alt={`${course.name} ${i+1}`} className="w-full h-full object-cover hover:scale-110 transition-transform duration-700" loading="lazy" />
              </div>
            ))}
          </div>
        </div>

        {/* Timings */}
        <div className="bg-white rounded-2xl p-8 shadow-[0_4px_24px_rgba(0,0,0,0.07)] border border-gray-100">
          <h2 className="text-3xl font-bold text-[#0d0d0d] mb-6" style={{fontFamily:'Cormorant Garamond,serif'}}>Available Batches</h2>
          <div className="flex flex-wrap gap-3">
            {course.batches.map(b => (
              <span key={b} className="px-5 py-2.5 rounded-full text-sm font-medium bg-[#c9a84c]/10 text-[#a07830] border border-[#c9a84c]/30">{b}</span>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="relative rounded-2xl overflow-hidden">
          <img src={course.heroImage} alt={course.name} className="absolute inset-0 w-full h-full object-cover" />
          <div className="absolute inset-0 bg-[#0d0d0d]/85"></div>
          <div className="relative z-10 p-10 text-white text-center">
            <h2 className="text-4xl font-bold mb-2" style={{fontFamily:'Cormorant Garamond,serif'}}>Ready to Begin?</h2>
            <p className="text-white/60 mb-8">Start with a FREE demo class — no commitment required!</p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <button onClick={() => openWhatsApp(registrationMessage(course.name))}
                className="px-8 py-3.5 rounded-full text-sm font-bold text-[#0d0d0d] bg-gradient-to-r from-[#c9a84c] via-[#e8c97a] to-[#a07830] hover:shadow-[0_12px_30px_rgba(201,168,76,0.4)] hover:-translate-y-0.5 transition-all flex items-center justify-center gap-2">
                📝 Register via WhatsApp
              </button>
              <button onClick={() => openWhatsApp(demoMessage(course.name))}
                className="px-8 py-3.5 rounded-full text-sm font-semibold text-white bg-gradient-to-r from-[#25D366] to-[#128C7E] hover:shadow-[0_12px_30px_rgba(37,211,102,0.35)] hover:-translate-y-0.5 transition-all flex items-center justify-center gap-2">
                🎯 Book Free Demo
              </button>
              <Link to={`/register/${course.id}`}
                className="px-8 py-3.5 rounded-full text-sm font-medium text-white border border-white/30 hover:bg-white/10 hover:-translate-y-0.5 transition-all flex items-center justify-center">
                📋 Online Enrollment Form
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
