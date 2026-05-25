import React from 'react';
import { Link } from 'react-router-dom';
import { openWhatsApp, registrationMessage, demoMessage } from '../utils/whatsapp';

export default function CourseCard({ course }) {
  return (
    <div className="group bg-white rounded-2xl overflow-hidden shadow-[0_4px_24px_rgba(0,0,0,0.07)] border border-gray-100 transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_30px_60px_rgba(0,0,0,0.15)]">
      <div className="relative h-52 overflow-hidden">
        <img src={course.image} alt={course.name} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" loading="lazy" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent"></div>
        <div className="absolute bottom-4 left-5">
          <span className="text-3xl">{course.icon}</span>
          <h3 className="text-xl font-bold text-white mt-1" style={{fontFamily:'Cormorant Garamond,serif'}}>{course.name}</h3>
        </div>
        <div className="absolute top-4 right-4 bg-[#c9a84c] text-[#0d0d0d] text-xs font-bold px-3 py-1 rounded-full">{course.fee}</div>
      </div>
      <div className="p-5">
        <p className="text-gray-500 text-sm leading-relaxed mb-4">{course.description}</p>
        <div className="flex flex-wrap gap-1.5 mb-4">
          {course.highlights.slice(0,3).map(h => <span key={h} className="text-xs px-3 py-1 rounded-full bg-gray-100 text-gray-600 border border-gray-200">{h}</span>)}
        </div>
        <div className="space-y-2 pt-4 border-t border-gray-100">
          <button onClick={() => openWhatsApp(registrationMessage(course.name))}
            className={`w-full py-2.5 rounded-xl text-sm font-semibold text-white bg-gradient-to-r ${course.color} hover:opacity-90 transition-all flex items-center justify-center gap-2`}>
            💬 Register via WhatsApp
          </button>
          <div className="grid grid-cols-2 gap-2">
            <button onClick={() => openWhatsApp(demoMessage(course.name))}
              className="py-2 rounded-xl text-xs font-medium border border-emerald-200 text-emerald-600 hover:bg-emerald-50 transition-colors">🎯 Free Demo</button>
            <Link to={`/register/${course.id}`}
              className="py-2 rounded-xl text-xs font-medium border border-[#c9a84c]/40 text-[#a07830] hover:bg-[#c9a84c]/8 transition-colors text-center">📋 Enroll</Link>
          </div>
        </div>
      </div>
    </div>
  );
}
