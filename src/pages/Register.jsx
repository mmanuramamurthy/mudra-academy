import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { COURSES, EXPERIENCE_LEVELS, TIMINGS } from '../utils/constants';
import { addRegistration } from '../firebase/registrations';
import { openWhatsApp, confirmationMessage } from '../utils/whatsapp';

const STEPS = ['Student Info', 'Course & Schedule', 'Contact Details', 'Review'];

const initial = { studentName:'', parentName:'', mobile:'', email:'', age:'', course:'', timing:'', experience:'', address:'', notes:'' };

function validate(step, form) {
  if (step === 0) {
    if (!form.studentName.trim()) return 'Student name is required';
    if (!form.age || form.age < 4 || form.age > 80) return 'Please enter a valid age (4–80)';
  }
  if (step === 1) {
    if (!form.course) return 'Please select a course';
    if (!form.timing) return 'Please choose a preferred timing';
    if (!form.experience) return 'Please select experience level';
  }
  if (step === 2) {
    if (!form.parentName.trim()) return 'Parent/Guardian name is required';
    if (!/^[6-9]\d{9}$/.test(form.mobile)) return 'Enter a valid 10-digit Indian mobile number';
    if (form.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) return 'Enter a valid email';
    if (!form.address.trim()) return 'Address is required';
  }
  return null;
}

export default function Register() {
  const { courseId } = useParams();
  const navigate = useNavigate();
  const [step, setStep] = useState(0);
  const [form, setForm] = useState({ ...initial, course: courseId || '' });
  const [loading, setLoading] = useState(false);
  const selectedCourse = COURSES.find(c => c.id === form.course);
  const set = f => e => setForm(p => ({ ...p, [f]: e.target.value }));

  const next = () => {
    const err = validate(step, form);
    if (err) { toast.error(err); return; }
    setStep(s => s + 1);
  };

  const submit = async () => {
    setLoading(true);
    try {
      await addRegistration({ ...form, age: Number(form.age), courseName: selectedCourse?.name || form.course });
      toast.success('Registration submitted!');
      setTimeout(() => openWhatsApp(confirmationMessage(form.studentName, selectedCourse?.name || form.course)), 1500);
      navigate('/success', { state: { studentName: form.studentName, courseName: selectedCourse?.name } });
    } catch { toast.error('Submission failed. Please try WhatsApp directly.'); }
    finally { setLoading(false); }
  };

  return (
    <div className="min-h-screen bg-[#faf7f0] pt-20 pb-16">
      {/* Header bg */}
      <div className="bg-[#0d0d0d] py-12 px-4 text-center mb-[-1px]">
        <div className="text-[#c9a84c] text-xs tracking-[0.3em] uppercase mb-3" style={{fontFamily:'Cinzel,serif'}}>Join Us</div>
        <h1 className="text-4xl font-bold text-white" style={{fontFamily:'Cormorant Garamond,serif'}}>Student Registration</h1>
        <p className="text-white/40 mt-2 text-sm">Enroll online or register instantly via WhatsApp</p>
      </div>

      <div className="max-w-2xl mx-auto px-4 pt-10">
        {/* Step indicator */}
        <div className="bg-white rounded-2xl p-6 mb-6 shadow-[0_4px_24px_rgba(0,0,0,0.07)] border border-gray-100">
          <div className="flex items-center justify-between relative">
            <div className="absolute top-4 left-8 right-8 h-0.5 bg-gray-100 z-0">
              <div className="h-full bg-gradient-to-r from-[#c9a84c] to-[#a07830] transition-all duration-500"
                style={{ width: `${(step / (STEPS.length - 1)) * 100}%` }} />
            </div>
            {STEPS.map((s, i) => (
              <div key={s} className="relative z-10 flex flex-col items-center">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold transition-all duration-300 ${
                  i < step ? 'bg-emerald-500 text-white' : i === step ? 'bg-gradient-to-br from-[#c9a84c] to-[#a07830] text-[#0d0d0d]' : 'bg-gray-200 text-gray-400'
                }`}>
                  {i < step ? '✓' : i + 1}
                </div>
                <span className={`text-xs mt-1.5 hidden sm:block font-medium ${i === step ? 'text-[#a07830]' : 'text-gray-400'}`} style={{fontFamily:'Cinzel,serif'}}>{s}</span>
              </div>
            ))}
          </div>
          <div className="sm:hidden text-center text-sm text-[#a07830] mt-3 font-medium" style={{fontFamily:'Cinzel,serif'}}>Step {step+1}: {STEPS[step]}</div>
        </div>

        {/* Form */}
        <div className="bg-white rounded-2xl p-8 shadow-[0_4px_24px_rgba(0,0,0,0.07)] border border-gray-100">
          {step === 0 && (
            <div className="space-y-5">
              <SectionTitle step={1} title="Student Information" />
              <Field label="Student Full Name *" placeholder="Enter student's full name" value={form.studentName} onChange={set('studentName')} />
              <Field label="Age *" type="number" placeholder="Student's age" value={form.age} onChange={set('age')} min="4" max="80" />
            </div>
          )}

          {step === 1 && (
            <div className="space-y-6">
              <SectionTitle step={2} title="Course & Schedule" />
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-3">Select Course *</label>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                  {COURSES.map(c => (
                    <button key={c.id} type="button" onClick={() => setForm(f => ({ ...f, course: c.id }))}
                      className={`relative p-4 rounded-xl border-2 text-center transition-all duration-200 overflow-hidden ${form.course === c.id ? 'border-[#c9a84c] bg-[#c9a84c]/8 shadow-[0_0_0_4px_rgba(201,168,76,0.1)]' : 'border-gray-200 hover:border-[#c9a84c]/40'}`}>
                      {form.course === c.id && <div className="absolute top-1.5 right-1.5 w-4 h-4 rounded-full bg-[#c9a84c] flex items-center justify-center text-[#0d0d0d] text-xs font-bold">✓</div>}
                      <div className="text-2xl mb-1">{c.icon}</div>
                      <div className="text-xs font-medium text-gray-700 leading-tight">{c.name}</div>
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Preferred Batch Timing *</label>
                <select className="form-input" value={form.timing} onChange={set('timing')}>
                  <option value="">Choose a batch time...</option>
                  {TIMINGS.map(t => <option key={t} value={t}>{t}</option>)}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-3">Experience Level *</label>
                <div className="grid grid-cols-2 gap-2">
                  {EXPERIENCE_LEVELS.map(lvl => (
                    <button key={lvl} type="button" onClick={() => setForm(f => ({ ...f, experience: lvl }))}
                      className={`p-3 rounded-xl border-2 text-sm font-medium text-left transition-all ${form.experience === lvl ? 'border-[#c9a84c] bg-[#c9a84c]/8 text-[#a07830]' : 'border-gray-200 text-gray-600 hover:border-[#c9a84c]/40'}`}>
                      {lvl}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-5">
              <SectionTitle step={3} title="Contact Details" />
              <Field label="Parent / Guardian Name *" placeholder="Full name" value={form.parentName} onChange={set('parentName')} />
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">Mobile Number (WhatsApp) *</label>
                <div className="flex">
                  <span className="inline-flex items-center px-4 bg-gray-50 border border-r-0 border-gray-200 rounded-l-xl text-gray-500 text-sm font-medium">+91</span>
                  <input className="form-input rounded-l-none flex-1" placeholder="10-digit number" value={form.mobile} onChange={set('mobile')} maxLength={10} type="tel" />
                </div>
              </div>
              <Field label="Email Address (Optional)" type="email" placeholder="email@example.com" value={form.email} onChange={set('email')} />
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">Address *</label>
                <textarea className="form-input" rows={2} placeholder="Area / locality in Bangalore" value={form.address} onChange={set('address')} />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">Additional Notes</label>
                <textarea className="form-input" rows={2} placeholder="Any special requirements or queries..." value={form.notes} onChange={set('notes')} />
              </div>
            </div>
          )}

          {step === 3 && (
            <div>
              <SectionTitle step={4} title="Review & Confirm" />
              <div className="bg-gray-50 rounded-xl p-5 space-y-3 mb-6">
                {[
                  ['Student Name', form.studentName],
                  ['Age', form.age],
                  ['Course', selectedCourse ? `${selectedCourse.icon} ${selectedCourse.name}` : form.course],
                  ['Preferred Timing', form.timing],
                  ['Experience', form.experience],
                  ['Parent Name', form.parentName],
                  ['Mobile', `+91 ${form.mobile}`],
                  ['Email', form.email || '—'],
                  ['Address', form.address],
                  form.notes && ['Notes', form.notes],
                ].filter(Boolean).map(([label, value]) => (
                  <div key={label} className="flex gap-4 text-sm">
                    <span className="text-gray-400 w-36 flex-shrink-0">{label}</span>
                    <span className="text-gray-800 font-medium">{value}</span>
                  </div>
                ))}
              </div>
              <div className="p-4 rounded-xl border border-emerald-200 bg-emerald-50 flex gap-3">
                <span className="text-2xl flex-shrink-0">💬</span>
                <p className="text-emerald-700 text-sm leading-relaxed">
                  After you click <strong>"Submit"</strong>, WhatsApp will open automatically with a confirmation message to Mudra Academy. Our team will respond within 24 hours.
                </p>
              </div>
            </div>
          )}

          {/* Navigation */}
          <div className={`flex mt-8 gap-3 ${step > 0 ? 'justify-between' : 'justify-end'}`}>
            {step > 0 && (
              <button onClick={() => setStep(s => s - 1)}
                className="px-6 py-3 border border-gray-200 text-gray-600 rounded-xl font-medium hover:bg-gray-50 transition-colors text-sm">
                ← Back
              </button>
            )}
            {step < STEPS.length - 1 ? (
              <button onClick={next}
                className="px-8 py-3 rounded-xl font-semibold text-[#0d0d0d] text-sm bg-gradient-to-r from-[#c9a84c] via-[#e8c97a] to-[#a07830] hover:shadow-[0_8px_25px_rgba(201,168,76,0.4)] hover:-translate-y-0.5 transition-all"
                style={{fontFamily:'Cinzel,serif',letterSpacing:'0.1em'}}>
                Continue →
              </button>
            ) : (
              <button onClick={submit} disabled={loading}
                className="px-8 py-3 rounded-xl font-semibold text-white text-sm bg-gradient-to-r from-[#25D366] to-[#128C7E] hover:shadow-[0_8px_25px_rgba(37,211,102,0.35)] disabled:opacity-60 hover:-translate-y-0.5 transition-all flex items-center gap-2">
                {loading ? <><span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></span> Submitting...</> : <>✅ Submit & Open WhatsApp</>}
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

function SectionTitle({ title }) {
  return (
    <div className="mb-6">
      <h2 className="text-2xl font-bold text-[#0d0d0d]" style={{fontFamily:'Cormorant Garamond,serif'}}>{title}</h2>
      <div className="w-8 h-0.5 bg-gradient-to-r from-[#c9a84c] to-transparent mt-2"></div>
    </div>
  );
}

function Field({ label, type = 'text', placeholder, value, onChange, ...rest }) {
  return (
    <div>
      <label className="block text-sm font-medium text-gray-700 mb-1.5">{label}</label>
      <input className="form-input" type={type} placeholder={placeholder} value={value} onChange={onChange} {...rest} />
    </div>
  );
}
