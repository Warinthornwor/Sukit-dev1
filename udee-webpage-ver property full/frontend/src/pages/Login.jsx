import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Eye, EyeOff, Mail, Lock, Home, MapPin, TrendingUp } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const Login = () => {
  const navigate = useNavigate();
  const { login, loading } = useAuth();

  const [form, setForm] = useState({ email: '', password: '' });
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e) => {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));
    setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const result = await login(form.email, form.password);
    if (result.success) {
      navigate('/');
    } else {
      setError(result.message);
    }
  };

  return (
    <div className="min-h-screen flex font-['Prompt']">

      {/* ── Left Panel (decorative, desktop only) ── */}
      <div className="hidden lg:flex lg:w-1/2 bg-gradient-to-br from-[#643A97] via-[#8B5FBF] to-[#B294D6] relative overflow-hidden flex-col items-center justify-center p-16">
        {/* Background blobs */}
        <div className="absolute top-[-80px] left-[-80px] w-72 h-72 bg-white/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-[-60px] right-[-60px] w-96 h-96 bg-[#643A97]/40 rounded-full blur-3xl"></div>
        <div className="absolute top-1/2 left-1/4 w-48 h-48 bg-white/5 rounded-full blur-2xl"></div>

        {/* Floating cards */}
        <div className="relative z-10 w-full max-w-xs animate-fade-in-left">
          {/* Main stat card */}
          <div className="bg-white/15 backdrop-blur-md border border-white/20 rounded-2xl p-5 mb-4 shadow-xl">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center">
                <Home size={20} className="text-white" />
              </div>
              <div>
                <p className="text-white/60 text-xs font-medium">ประกาศทั้งหมด</p>
                <p className="text-white text-xl font-bold">12,480+</p>
              </div>
            </div>
            <div className="flex items-center gap-1.5 text-emerald-300 text-xs font-bold">
              <TrendingUp size={12} />
              +24% จากเดือนที่แล้ว
            </div>
          </div>

          {/* Mini property card — floating */}
          <div className="bg-white/15 backdrop-blur-md border border-white/20 rounded-2xl p-4 shadow-xl animate-float ml-8">
            <div className="flex items-center gap-2.5">
              <div className="w-12 h-12 rounded-xl bg-white/20 flex items-center justify-center flex-shrink-0">
                <MapPin size={18} className="text-white" />
              </div>
              <div>
                <p className="text-white text-sm font-bold">คอนโด ใจกลางเมือง</p>
                <p className="text-white/60 text-xs">สุขุมวิท, กรุงเทพฯ</p>
                <p className="text-white font-bold text-sm mt-0.5">฿ 4,500,000</p>
              </div>
            </div>
          </div>
        </div>

        {/* Tagline */}
        <div className="relative z-10 mt-12 text-center animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
          <p className="text-white/80 text-sm font-medium leading-relaxed">
            อสังหาริมทรัพย์ที่ดีที่สุด<br/>อยู่ที่นี่แล้ว
          </p>
        </div>
      </div>

      {/* ── Right Panel (form) ── */}
      <div className="flex-1 flex flex-col items-center justify-center px-6 py-12 bg-zinc-50 relative overflow-hidden">
        {/* Subtle bg blobs */}
        <div className="absolute top-0 right-0 w-72 h-72 bg-[#B294D6]/8 rounded-full blur-3xl pointer-events-none"></div>
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-[#B294D6]/6 rounded-full blur-3xl pointer-events-none"></div>

        <div className="w-full max-w-sm relative z-10">

          {/* Logo */}
          <div className="flex justify-center mb-10 animate-fade-in-up" style={{ animationDelay: '0s' }}>
            <Link to="/" className="flex items-center gap-2 group">
              <div className="w-11 h-11 bg-[#B294D6] rounded-xl flex items-center justify-center shadow-lg shadow-[#B294D6]/30 transition-all duration-500 group-hover:scale-110 group-hover:rotate-[10deg]">
                <span className="text-white font-bold text-xl italic">U</span>
              </div>
              <span className="text-2xl font-black tracking-tighter text-[#B294D6] uppercase transition-all duration-500 group-hover:tracking-widest">Udee</span>
            </Link>
          </div>

          {/* Card */}
          <div
            className="bg-white rounded-3xl shadow-xl shadow-zinc-200/60 border border-zinc-100 p-8 animate-fade-in-up"
            style={{ animationDelay: '0.1s' }}
          >
            <div className="mb-7">
              <h1 className="text-2xl font-bold text-zinc-900">ยินดีต้อนรับกลับ</h1>
              <p className="text-sm text-zinc-400 mt-1">เข้าสู่ระบบเพื่อจัดการประกาศของคุณ</p>
            </div>

            <form onSubmit={handleSubmit} className="flex flex-col gap-4">

              {/* Email */}
              <div className="space-y-1.5 animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
                <label className="text-xs font-bold text-zinc-600">อีเมล</label>
                <div className="relative group">
                  <div className="absolute left-3.5 top-1/2 -translate-y-1/2 text-zinc-400 group-focus-within:text-[#B294D6] transition-colors pointer-events-none">
                    <Mail size={17} strokeWidth={1.5} />
                  </div>
                  <input
                    type="email"
                    name="email"
                    value={form.email}
                    onChange={handleChange}
                    placeholder="example@email.com"
                    required
                    className="w-full pl-11 pr-4 py-3.5 bg-zinc-50 border border-zinc-200 rounded-xl text-sm text-zinc-900 outline-none focus:bg-white focus:border-[#B294D6] focus:ring-4 focus:ring-[#B294D6]/10 transition-all placeholder:text-zinc-300 hover:border-zinc-300"
                  />
                </div>
              </div>

              {/* Password */}
              <div className="space-y-1.5 animate-fade-in-up" style={{ animationDelay: '0.25s' }}>
                <div className="flex items-center justify-between">
                  <label className="text-xs font-bold text-zinc-600">รหัสผ่าน</label>
                  <button type="button" className="text-xs text-[#B294D6] hover:text-[#643A97] font-bold transition-colors">
                    ลืมรหัสผ่าน?
                  </button>
                </div>
                <div className="relative group">
                  <div className="absolute left-3.5 top-1/2 -translate-y-1/2 text-zinc-400 group-focus-within:text-[#B294D6] transition-colors pointer-events-none">
                    <Lock size={17} strokeWidth={1.5} />
                  </div>
                  <input
                    type={showPassword ? 'text' : 'password'}
                    name="password"
                    value={form.password}
                    onChange={handleChange}
                    placeholder="••••••••"
                    required
                    className="w-full pl-11 pr-12 py-3.5 bg-zinc-50 border border-zinc-200 rounded-xl text-sm text-zinc-900 outline-none focus:bg-white focus:border-[#B294D6] focus:ring-4 focus:ring-[#B294D6]/10 transition-all placeholder:text-zinc-300 hover:border-zinc-300"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(p => !p)}
                    className="absolute right-3.5 top-1/2 -translate-y-1/2 text-zinc-400 hover:text-zinc-600 transition-colors"
                  >
                    {showPassword ? <EyeOff size={17} strokeWidth={1.5} /> : <Eye size={17} strokeWidth={1.5} />}
                  </button>
                </div>
              </div>

              {/* Error */}
              {error && (
                <div className="flex items-center gap-2 p-3 bg-red-50 border border-red-100 rounded-xl text-xs font-bold text-red-500 animate-fade-in-up">
                  <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>
                  {error}
                </div>
              )}

              {/* Submit */}
              <button
                type="submit"
                disabled={loading}
                className="w-full py-3.5 bg-[#B294D6] text-white rounded-xl font-bold text-sm hover:bg-[#9a7bc0] hover:shadow-lg hover:shadow-[#B294D6]/30 transition-all active:scale-[0.98] disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center gap-2 mt-2 animate-fade-in-up"
                style={{ animationDelay: '0.3s' }}
              >
                {loading ? (
                  <>
                    <svg className="animate-spin" xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M21 12a9 9 0 1 1-6.219-8.56"/></svg>
                    กำลังเข้าสู่ระบบ...
                  </>
                ) : 'เข้าสู่ระบบ'}
              </button>

            </form>

            {/* Divider */}
            <div className="flex items-center gap-3 my-5">
              <div className="flex-1 h-px bg-zinc-100"></div>
              <span className="text-xs text-zinc-400 font-medium">หรือ</span>
              <div className="flex-1 h-px bg-zinc-100"></div>
            </div>

            {/* Sign up link */}
            <p className="text-center text-sm text-zinc-500">
              ยังไม่มีบัญชี?{' '}
              <Link to="/register" className="text-[#B294D6] font-bold hover:text-[#643A97] transition-colors">
                สมัครสมาชิก
              </Link>
            </p>
          </div>

          {/* TODO note */}
          <div className="mt-4 p-3 bg-amber-50 border border-amber-100 rounded-xl text-center animate-fade-in-up" style={{ animationDelay: '0.4s' }}>
            <p className="text-[10px] font-bold text-amber-500 uppercase tracking-wider">TODO: Backend</p>
            <p className="text-xs text-amber-600 font-mono mt-0.5">POST /api/auth/login</p>
          </div>

        </div>
      </div>

    </div>
  );
};

export default Login;
