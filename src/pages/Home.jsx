import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { openWhatsApp, registrationMessage, demoMessage, counselorMessage } from '../utils/whatsapp';
import { COURSES, TEACHERS } from '../utils/constants';

const WAIcon = ({ size = 'w-4 h-4' }) => (
  <svg className={size} fill="currentColor" viewBox="0 0 24 24">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/>
    <path d="M12 0C5.373 0 0 5.373 0 12c0 2.123.552 4.117 1.52 5.847L0 24l6.335-1.502A11.94 11.94 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 22c-1.846 0-3.576-.5-5.063-1.373L3 21.5l.912-3.837A10 10 0 012 12C2 6.477 6.477 2 12 2s10 4.477 10 10-4.477 10-10 10z"/>
  </svg>
);

function Counter({ target, suffix = '' }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      obs.disconnect();
      let start = 0;
      const step = target / (2000 / 16);
      const timer = setInterval(() => {
        start += step;
        if (start >= target) { setCount(target); clearInterval(timer); }
        else setCount(Math.floor(start));
      }, 16);
    }, { threshold: 0.3 });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, [target]);
  return <span ref={ref}>{count}{suffix}</span>;
}

const stats = [
  { value: 500, suffix: '+', label: 'Students Enrolled', icon: '👨‍🎓' },
  { value: 12, suffix: '+', label: 'Expert Instructors', icon: '🏆' },
  { value: 6, suffix: '', label: 'Art Forms', icon: '🎭' },
  { value: 8, suffix: '+', label: 'Years of Excellence', icon: '⭐' },
];

const testimonials = [
  { name: 'Priya Sharma', course: 'Guitar Parent', text: 'My daughter transformed from a shy child into a confident performer in just 6 months. The instructors are extraordinary human beings.', stars: 5, image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=200&q=80' },
  { name: 'Rahul Nair', course: 'Piano Student', text: 'The structured curriculum and personal attention here is unmatched in Bangalore. I cleared ABRSM Grade 5 in my first attempt!', stars: 5, image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&q=80' },
  { name: 'Ananya Reddy', course: 'Dance — Bharatanatyam', text: 'Learning Bharatanatyam at Mudra Academy was a dream realized. The free demo class was the most beautiful 45 minutes of my year.', stars: 5, image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&q=80' },
];

const galleryImages = [
  { src: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=700&q=80', tall: true },
  { src: 'https://images.unsplash.com/photo-1520523839897-bd0b52f945a0?w=700&q=80', tall: false },
  { src: 'https://images.unsplash.com/photo-1518834107812-67b0b7c58434?w=700&q=80', tall: false },
  { src: 'https://images.unsplash.com/photo-1513364776144-60967b0f800f?w=700&q=80', tall: false },
  { src: 'https://images.unsplash.com/photo-1516280440614-37939bbacd81?w=700&q=80', tall: true },
  { src: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=700&q=80', tall: false },
];

export default function Home() {
  const [activeTestimonial, setActiveTestimonial] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setActiveTestimonial(p => (p + 1) % testimonials.length), 5000);
    return () => clearInterval(t);
  }, []);

  return (
    <div className="min-h-screen bg-[#faf7f0]">

      {/* HERO */}
      <section className="relative min-h-screen flex items-center overflow-hidden">
        <div className="absolute inset-0">
          <img src="https://images.unsplash.com/photo-1514320291840-2e0a9bf2a9ae?w=1920&q=90" alt="Music performance" className="w-full h-full object-cover object-center" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0d0d0d]/90 via-[#0d0d0d]/60 to-transparent"></div>
          <div className="absolute inset-0 bg-gradient-to-t from-[#0d0d0d]/70 via-transparent to-[#0d0d0d]/20"></div>
        </div>
        <div className="absolute top-32 right-[12%] text-6xl opacity-20 animate-bounce select-none text-white">♪</div>
        <div className="absolute top-56 right-[28%] text-3xl opacity-15 select-none text-white" style={{animation:'float-note 5.5s ease-in-out infinite 1s'}}>♫</div>
        <div className="absolute bottom-44 right-[18%] text-4xl opacity-20 select-none text-white" style={{animation:'float-note 3.5s ease-in-out infinite 2s'}}>♩</div>

        <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-10 pt-24 pb-20 w-full">
          <div className="max-w-3xl">
            <div className="flex items-center gap-3 mb-8 reveal-1">
              <div className="h-px w-12 bg-gradient-to-r from-transparent to-[#c9a84c]"></div>
              <span className="text-[#c9a84c] text-xs tracking-[0.35em] uppercase font-medium" style={{fontFamily:'Cinzel,serif'}}>Bangalore's Premier Academy</span>
            </div>
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-white leading-[1.05] mb-6 reveal-2" style={{fontFamily:'Cormorant Garamond,serif'}}>
              Where Talent
              <span className="block italic" style={{background:'linear-gradient(135deg,#c9a84c 0%,#e8c97a 50%,#a07830 100%)',WebkitBackgroundClip:'text',WebkitTextFillColor:'transparent',backgroundClip:'text'}}>Meets Passion</span>
            </h1>
            <p className="text-lg text-white/65 max-w-xl leading-relaxed mb-8 reveal-3">
              Expert instruction in Music, Dance, and Art. Structured curriculum, live performances, and a nurturing environment for every age.
            </p>
            <div className="inline-flex items-center gap-2 mb-10 px-4 py-2 rounded-full border border-[#c9a84c]/30 bg-[#c9a84c]/10 reveal-3">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
              <span className="text-white/80 text-xs tracking-wide" style={{fontFamily:'Cinzel,serif'}}>Admissions Open 2024–25</span>
            </div>
            <div className="flex flex-col sm:flex-row gap-4 reveal-4">
              <Link to="/register" className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full text-sm font-bold text-[#0d0d0d] bg-gradient-to-r from-[#c9a84c] via-[#e8c97a] to-[#a07830] hover:shadow-[0_15px_40px_rgba(201,168,76,0.45)] hover:-translate-y-1 transition-all uppercase tracking-[0.12em]" style={{fontFamily:'Cinzel,serif'}}>
                ✦ Enroll Now
              </Link>
              <button onClick={() => openWhatsApp(demoMessage())} className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full text-sm font-semibold text-white border border-white/25 hover:bg-white/10 hover:border-white/50 hover:-translate-y-1 transition-all">
                <WAIcon /> Book Free Demo
              </button>
              <button onClick={() => openWhatsApp(counselorMessage())} className="inline-flex items-center gap-2 px-6 py-4 text-sm text-white/60 hover:text-white transition-colors">
                Talk to Counselor →
              </button>
            </div>
            <div className="flex flex-wrap gap-8 mt-12 pt-8 border-t border-white/10 reveal-5">
              {stats.slice(0,3).map(s => (
                <div key={s.label}>
                  <div className="text-2xl font-bold text-[#c9a84c]" style={{fontFamily:'Cormorant Garamond,serif'}}>{s.value}{s.suffix}</div>
                  <div className="text-white/45 text-xs mt-0.5">{s.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-bounce">
          <span className="text-white/30 text-xs tracking-widest uppercase" style={{fontFamily:'Cinzel,serif'}}>Scroll</span>
          <div className="w-px h-8 bg-gradient-to-b from-[#c9a84c]/60 to-transparent"></div>
        </div>
      </section>

      {/* MARQUEE */}
      <section className="bg-[#0d0d0d] py-4 overflow-hidden border-y border-[#c9a84c]/15">
        <div className="flex whitespace-nowrap" style={{animation:'marquee 28s linear infinite'}}>
          {[...Array(8)].map((_, i) => (
            <span key={i} className="flex items-center gap-8 px-8 text-[#c9a84c]/50 text-xs tracking-[0.3em] uppercase" style={{fontFamily:'Cinzel,serif'}}>
              <span>Guitar</span><span className="text-[#c9a84c]/20">✦</span><span>Piano</span><span className="text-[#c9a84c]/20">✦</span><span>Dance</span><span className="text-[#c9a84c]/20">✦</span><span>Vocals</span><span className="text-[#c9a84c]/20">✦</span><span>Visual Art</span><span className="text-[#c9a84c]/20">✦</span><span>Tabla</span><span className="text-[#c9a84c]/20">✦</span>
            </span>
          ))}
        </div>
      </section>

      {/* STATS */}
      <section className="py-20 bg-[#0d0d0d] text-white">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((s, i) => (
            <div key={s.label} className="text-center">
              <div className="text-4xl mb-3">{s.icon}</div>
              <div className="text-5xl font-bold text-[#c9a84c] mb-2" style={{fontFamily:'Cormorant Garamond,serif'}}>
                <Counter target={s.value} suffix={s.suffix} />
              </div>
              <div className="text-white/40 text-sm">{s.label}</div>
              <div className="mt-3 mx-auto w-10 h-px bg-gradient-to-r from-transparent via-[#c9a84c]/40 to-transparent"></div>
            </div>
          ))}
        </div>
      </section>

      {/* COURSES */}
      <section className="py-24 bg-[#faf7f0]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <div className="text-[#c9a84c] text-xs tracking-[0.3em] uppercase mb-4" style={{fontFamily:'Cinzel,serif'}}>What We Teach</div>
            <h2 className="text-5xl font-bold text-[#0d0d0d] mb-4" style={{fontFamily:'Cormorant Garamond,serif'}}>Our Courses</h2>
            <div className="w-16 h-0.5 mx-auto bg-gradient-to-r from-transparent via-[#c9a84c] to-transparent mb-5"></div>
            <p className="text-gray-500 max-w-xl mx-auto leading-relaxed">Six artforms. Expert instructors. Personalized learning paths — from your very first lesson to the concert stage.</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {COURSES.map((course) => <PremiumCourseCard key={course.id} course={course} />)}
          </div>
          <div className="text-center mt-12">
            <Link to="/courses" className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full border border-[#0d0d0d]/20 text-[#0d0d0d] text-sm hover:bg-[#0d0d0d] hover:text-white transition-all duration-300" style={{fontFamily:'Cinzel,serif',letterSpacing:'0.1em'}}>
              View All Courses →
            </Link>
          </div>
        </div>
      </section>

      {/* GALLERY */}
      <section className="py-24 bg-[#111118]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <div className="text-[#c9a84c] text-xs tracking-[0.3em] uppercase mb-4" style={{fontFamily:'Cinzel,serif'}}>Life at Mudra</div>
            <h2 className="text-5xl font-bold text-white mb-4" style={{fontFamily:'Cormorant Garamond,serif'}}>Gallery</h2>
            <div className="w-16 h-0.5 mx-auto bg-gradient-to-r from-transparent via-[#c9a84c] to-transparent"></div>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
            {galleryImages.map((img, i) => (
              <div key={i} className={`relative overflow-hidden rounded-2xl group cursor-pointer ${img.tall ? 'row-span-2' : ''}`} style={{aspectRatio: img.tall ? '3/4' : '4/3'}}>
                <img src={img.src} alt={`Gallery ${i+1}`} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" loading="lazy" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                <div className="absolute inset-0 border-2 border-transparent group-hover:border-[#c9a84c]/40 rounded-2xl transition-colors duration-300 pointer-events-none"></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* WHATSAPP BANNER */}
      <section className="relative py-28 overflow-hidden">
        <img src="https://images.unsplash.com/photo-1501386761578-eac5c94b800a?w=1600&q=80" alt="Concert" className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-[#0d0d0d]/82"></div>
        <div className="relative z-10 max-w-3xl mx-auto px-6 text-center text-white">
          <div className="text-[#c9a84c] text-xs tracking-[0.3em] uppercase mb-6" style={{fontFamily:'Cinzel,serif'}}>Instant Enrollment</div>
          <h2 className="text-5xl font-bold mb-3" style={{fontFamily:'Cormorant Garamond,serif'}}>
            Register on WhatsApp
            <span className="block italic text-[#c9a84c]">in 60 Seconds</span>
          </h2>
          <div className="w-16 h-0.5 mx-auto bg-gradient-to-r from-transparent via-[#c9a84c] to-transparent mb-8"></div>
          <p className="text-white/55 mb-10 text-lg leading-relaxed">No lengthy forms. Just tap, message, and our team guides you through the entire enrollment in a single conversation.</p>
          <button onClick={() => openWhatsApp(registrationMessage())}
            className="inline-flex items-center gap-3 px-10 py-5 rounded-full text-white text-base font-semibold bg-gradient-to-r from-[#25D366] to-[#128C7E] hover:shadow-[0_20px_50px_rgba(37,211,102,0.4)] hover:-translate-y-1 transition-all">
            <WAIcon size="w-5 h-5" /> Open WhatsApp &amp; Register Now
          </button>
          <p className="text-white/30 text-xs mt-5 tracking-wide">Typically replies in under 5 minutes</p>
        </div>
      </section>

      {/* TEACHERS */}
      <section className="py-24 bg-[#faf7f0]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <div className="text-[#c9a84c] text-xs tracking-[0.3em] uppercase mb-4" style={{fontFamily:'Cinzel,serif'}}>Our Faculty</div>
            <h2 className="text-5xl font-bold text-[#0d0d0d] mb-4" style={{fontFamily:'Cormorant Garamond,serif'}}>Meet the Instructors</h2>
            <div className="w-16 h-0.5 mx-auto bg-gradient-to-r from-transparent via-[#c9a84c] to-transparent"></div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {TEACHERS.map((t) => (
              <div key={t.name} className="group text-center">
                <div className="relative mx-auto w-44 h-44 mb-5">
                  <div className="absolute inset-0 rounded-full bg-gradient-to-br from-[#c9a84c] to-[#a07830] opacity-0 group-hover:opacity-20 blur-xl transition-opacity duration-500"></div>
                  <img src={t.image} alt={t.name} className="relative w-full h-full rounded-full object-cover border-2 border-[#c9a84c]/25 group-hover:border-[#c9a84c]/70 transition-all duration-400 shadow-[0_8px_30px_rgba(0,0,0,0.12)]" loading="lazy" />
                </div>
                <h3 className="text-xl font-semibold text-[#0d0d0d] mb-1" style={{fontFamily:'Cormorant Garamond,serif'}}>{t.name}</h3>
                <p className="text-[#c9a84c] text-xs tracking-wide mb-1" style={{fontFamily:'Cinzel,serif'}}>{t.role}</p>
                <p className="text-gray-400 text-xs">{t.exp} experience</p>
                <p className="text-gray-400 text-xs mt-0.5 italic">{t.qualification}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="py-24 bg-[#0d0d0d] text-white">
        <div className="max-w-4xl mx-auto px-6">
          <div className="text-center mb-16">
            <div className="text-[#c9a84c] text-xs tracking-[0.3em] uppercase mb-4" style={{fontFamily:'Cinzel,serif'}}>Student Stories</div>
            <h2 className="text-5xl font-bold mb-4" style={{fontFamily:'Cormorant Garamond,serif'}}>What They Say</h2>
            <div className="w-16 h-0.5 mx-auto bg-gradient-to-r from-transparent via-[#c9a84c] to-transparent"></div>
          </div>
          <div className="relative min-h-[260px]">
            {testimonials.map((t, i) => (
              <div key={t.name} className={`absolute inset-0 transition-all duration-700 ${i === activeTestimonial ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4 pointer-events-none'}`}>
                <div className="flex flex-col items-center text-center">
                  <div className="w-20 h-20 rounded-full overflow-hidden border-2 border-[#c9a84c]/40 mb-5 shadow-[0_0_30px_rgba(201,168,76,0.15)]">
                    <img src={t.image} alt={t.name} className="w-full h-full object-cover" />
                  </div>
                  <div className="flex gap-1 mb-5">{[...Array(t.stars)].map((_,j) => <span key={j} className="text-[#c9a84c] text-xl">★</span>)}</div>
                  <p className="text-xl sm:text-2xl text-white/75 italic leading-relaxed max-w-2xl mb-6" style={{fontFamily:'Cormorant Garamond,serif'}}>"{t.text}"</p>
                  <div className="font-semibold text-white text-sm" style={{fontFamily:'Cinzel,serif'}}>{t.name}</div>
                  <div className="text-[#c9a84c]/70 text-xs tracking-wide mt-1">{t.course}</div>
                </div>
              </div>
            ))}
          </div>
          <div className="flex justify-center gap-2 mt-8">
            {testimonials.map((_, i) => (
              <button key={i} onClick={() => setActiveTestimonial(i)}
                className={`transition-all duration-300 rounded-full ${i === activeTestimonial ? 'w-8 h-2 bg-[#c9a84c]' : 'w-2 h-2 bg-white/20 hover:bg-white/40'}`} />
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section className="py-24 bg-[#faf7f0]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <div className="text-[#c9a84c] text-xs tracking-[0.3em] uppercase mb-5" style={{fontFamily:'Cinzel,serif'}}>Find Us</div>
              <h2 className="text-5xl font-bold text-[#0d0d0d] mb-4" style={{fontFamily:'Cormorant Garamond,serif'}}>
                Visit Mudra<span className="block italic text-[#c9a84c]">Academy</span>
              </h2>
              <div className="w-12 h-0.5 bg-gradient-to-r from-[#c9a84c] to-transparent mb-8"></div>
              <div className="space-y-6">
                {[
                  { icon: '📍', label: 'Location', lines: ['123 Music Street, Indiranagar', 'Bangalore — 560 038'] },
                  { icon: '🕐', label: 'Academy Hours', lines: ['Mon – Sat: 7:00 AM – 9:00 PM', 'Sunday: 10:00 AM – 6:00 PM'] },
                  { icon: '📞', label: 'WhatsApp / Call', lines: ['+91 98765 43210'] },
                ].map(item => (
                  <div key={item.label} className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-2xl bg-[#0d0d0d] flex items-center justify-center text-xl flex-shrink-0">{item.icon}</div>
                    <div>
                      <div className="font-semibold text-[#0d0d0d] text-sm mb-1">{item.label}</div>
                      {item.lines.map(l => <div key={l} className="text-gray-500 text-sm">{l}</div>)}
                    </div>
                  </div>
                ))}
              </div>
              <button onClick={() => openWhatsApp(counselorMessage())}
                className="mt-10 inline-flex items-center gap-2 px-8 py-4 rounded-full text-white text-sm font-semibold bg-gradient-to-r from-[#25D366] to-[#128C7E] hover:shadow-[0_12px_30px_rgba(37,211,102,0.35)] hover:-translate-y-1 transition-all">
                <WAIcon /> Start a Conversation
              </button>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-3">
                <div className="rounded-2xl overflow-hidden" style={{aspectRatio:'3/4'}}>
                  <img src="https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=600&q=80" alt="Guitar" className="w-full h-full object-cover hover:scale-105 transition-transform duration-700" />
                </div>
                <div className="rounded-2xl overflow-hidden aspect-square">
                  <img src="https://images.unsplash.com/photo-1452860606245-08befc0ff44b?w=600&q=80" alt="Art" className="w-full h-full object-cover hover:scale-105 transition-transform duration-700" />
                </div>
              </div>
              <div className="space-y-3 pt-8">
                <div className="rounded-2xl overflow-hidden aspect-square">
                  <img src="https://images.unsplash.com/photo-1547153760-18fc86324498?w=600&q=80" alt="Dance" className="w-full h-full object-cover hover:scale-105 transition-transform duration-700" />
                </div>
                <div className="rounded-2xl overflow-hidden" style={{aspectRatio:'3/4'}}>
                  <img src="https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=600&q=80" alt="Piano" className="w-full h-full object-cover hover:scale-105 transition-transform duration-700" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-[#0d0d0d] text-white/40 py-12 border-t border-[#c9a84c]/10">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="text-center md:text-left">
            <div className="text-2xl font-bold text-white mb-1" style={{fontFamily:'Cormorant Garamond,serif'}}>Mudra Academy</div>
            <div className="text-[10px] text-[#c9a84c]/60 tracking-[0.25em] uppercase" style={{fontFamily:'Cinzel,serif'}}>Music · Dance · Art · Bangalore</div>
          </div>
          <div className="flex gap-6 text-sm">
            {[['/', 'Home'], ['/courses', 'Courses'], ['/register', 'Enroll']].map(([to, label]) => (
              <Link key={to} to={to} className="hover:text-[#c9a84c] transition-colors">{label}</Link>
            ))}
          </div>
          <div className="text-xs">© 2024 Mudra Academy. All rights reserved.</div>
        </div>
      </footer>
    </div>
  );
}

function PremiumCourseCard({ course }) {
  return (
    <div className="relative group bg-white rounded-2xl overflow-hidden shadow-[0_4px_24px_rgba(0,0,0,0.08)] border border-gray-100 transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_30px_60px_rgba(0,0,0,0.15)]">
      <div className="relative h-52 overflow-hidden">
        <img src={course.image} alt={course.name} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" loading="lazy" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent"></div>
        <div className="absolute bottom-4 left-5">
          <span className="text-3xl">{course.icon}</span>
          <h3 className="text-xl font-bold text-white mt-1" style={{fontFamily:'Cormorant Garamond,serif'}}>{course.name}</h3>
        </div>
        <div className="absolute top-4 right-4 bg-[#c9a84c] text-[#0d0d0d] text-xs font-bold px-3 py-1 rounded-full" style={{fontFamily:'Cinzel,serif'}}>{course.fee}</div>
      </div>
      <div className="p-5">
        <p className="text-gray-500 text-sm leading-relaxed mb-4">{course.description}</p>
        <div className="flex flex-wrap gap-1.5 mb-4">
          {course.highlights.slice(0,3).map(h => (
            <span key={h} className="text-xs px-3 py-1 rounded-full bg-gray-100 text-gray-600 border border-gray-200">{h}</span>
          ))}
        </div>
        <div className="flex items-center gap-2 text-xs text-gray-400 mb-4 pb-4 border-b border-gray-100">
          <svg className="w-3.5 h-3.5 text-[#c9a84c]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
          {course.duration}
        </div>
        <div className="space-y-2">
          <button onClick={() => openWhatsApp(registrationMessage(course.name))}
            className={`w-full py-2.5 rounded-xl text-sm font-semibold text-white bg-gradient-to-r ${course.color} hover:opacity-90 hover:shadow-lg transition-all flex items-center justify-center gap-2`}>
            <WAIcon /> Register via WhatsApp
          </button>
          <div className="grid grid-cols-2 gap-2">
            <button onClick={() => openWhatsApp(demoMessage(course.name))}
              className="py-2 rounded-xl text-xs font-medium border border-emerald-200 text-emerald-600 hover:bg-emerald-50 transition-colors flex items-center justify-center gap-1">
              🎯 Free Demo
            </button>
            <Link to={`/register/${course.id}`}
              className="py-2 rounded-xl text-xs font-medium border border-[#c9a84c]/40 text-[#a07830] hover:bg-[#c9a84c]/8 transition-colors flex items-center justify-center gap-1 text-center">
              📋 Enroll
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
