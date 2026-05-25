import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { signInWithEmailAndPassword } from 'firebase/auth';
import { auth } from '../firebase/config';
import toast from 'react-hot-toast';

export default function AdminLogin() {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const login = async (e) => {
    e.preventDefault();
    if (!email || !password) { toast.error('Enter email and password'); return; }
    setLoading(true);
    try {
      await signInWithEmailAndPassword(auth, email, password);
      toast.success('Welcome back!');
      navigate('/admin');
    } catch { toast.error('Invalid credentials.'); }
    finally { setLoading(false); }
  };

  return (
    <div className="min-h-screen bg-[#0d0d0d] flex items-center justify-center px-4 relative overflow-hidden">
      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#c9a84c] via-[#e8c97a] to-[#a07830]"></div>
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/3 left-1/3 w-80 h-80 rounded-full bg-[#c9a84c]/5 blur-3xl"></div>
      </div>
      <div className="relative z-10 bg-[#111118] rounded-2xl p-10 shadow-2xl w-full max-w-md border border-[#c9a84c]/10">
        <div className="text-center mb-8">
          <div className="w-16 h-16 rounded-2xl flex items-center justify-center text-[#0d0d0d] font-bold text-2xl mx-auto mb-5 shadow-[0_0_30px_rgba(201,168,76,0.3)]" style={{background:'linear-gradient(135deg,#c9a84c,#e8c97a,#a07830)',fontFamily:'Cinzel,serif'}}>M</div>
          <h1 className="text-3xl font-bold text-white mb-1" style={{fontFamily:'Cormorant Garamond,serif'}}>Admin Portal</h1>
          <p className="text-white/35 text-sm">Mudra Academy Management System</p>
        </div>
        <form onSubmit={login} className="space-y-4">
          <div>
            <label className="block text-xs font-medium text-white/50 mb-2 uppercase tracking-widest" style={{fontFamily:'Cinzel,serif'}}>Email</label>
            <input type="email" className="form-input bg-[#1a1a2e] border-[#c9a84c]/20 text-white placeholder-white/20 focus:border-[#c9a84c]/60" placeholder="admin@mudraacademy.com" value={email} onChange={e => setEmail(e.target.value)} />
          </div>
          <div>
            <label className="block text-xs font-medium text-white/50 mb-2 uppercase tracking-widest" style={{fontFamily:'Cinzel,serif'}}>Password</label>
            <input type="password" className="form-input bg-[#1a1a2e] border-[#c9a84c]/20 text-white placeholder-white/20 focus:border-[#c9a84c]/60" placeholder="••••••••" value={password} onChange={e => setPassword(e.target.value)} />
          </div>
          <button type="submit" disabled={loading}
            className="w-full mt-2 py-3.5 rounded-xl font-bold text-[#0d0d0d] disabled:opacity-60 bg-gradient-to-r from-[#c9a84c] via-[#e8c97a] to-[#a07830] hover:shadow-[0_8px_25px_rgba(201,168,76,0.4)] transition-all flex items-center justify-center gap-2"
            style={{fontFamily:'Cinzel,serif',letterSpacing:'0.15em',fontSize:'0.75rem'}}>
            {loading ? <><span className="w-4 h-4 border-2 border-[#0d0d0d]/30 border-t-[#0d0d0d] rounded-full animate-spin"></span> SIGNING IN</> : '🔐 SIGN IN'}
          </button>
        </form>
        <p className="text-center text-xs text-white/20 mt-6">Authorized personnel only</p>
      </div>
    </div>
  );
}
