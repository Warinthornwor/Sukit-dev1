import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Eye, EyeOff, Mail, Lock, User, Phone, ShieldCheck, Star, BadgeCheck } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const Register = () => {
  const navigate = useNavigate();
  const { register, loading } = useAuth();

  const [form, setForm] = useState({ name: '', email: '', phone: '', password: '', confirmPassword: '' });
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [error, setError] = useState('');
  const [agreed, setAgreed] = useState(false);

  const handleChange = (e) => {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));
    setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (form.password !== form.confirmPassword) { setError('รหัสผ่านไม่ตรงกัน'); return; }
    if (form.password.length < 8) { setError('รหัสผ่านต้องมีอย่างน้อย 8 ตัวอักษร'); return; }
    if (!agreed) { setError('กรุณายอมรับข้อกำหนดและนโยบายความเป็นส่วนตัว'); return; }
    const result = await register(form);
    if (result.success) { navigate('/'); } else { setError(result.message); }
  };

  const textFields = [
    { label: 'ชื่อ-นามสกุล', name: 'name', type: 'text', placeholder: 'ชื่อของคุณ', icon: User },
    { label: 'อีเมล', name: 'email', type: 'email', placeholder: 'example@email.com', icon: Mail },
    { label: 'เบอร์โทรศัพท์', name: 'phone', type: 'tel', placeholder: '0812345678', icon: Phone },
  ];

  const perks = [
    { icon: Star, text: 'ลงประกาศได้ไม่จำกัด' },
    { icon: ShieldCheck, text: 'ระบบยืนยันตัวตนปลอดภัย' },
    { icon: BadgeCheck, text: 'รับแจ้งเตือนผู้สนใจทันที' },
  ];

  return (
    <div className="min-h-screen flex font-['Prompt']">

      {/* ── Left Panel (form) ── */}
      <div className="flex-1 flex flex-col items-center justify-center px-6 py-12 bg-zinc-50 relative overflow-hidden">
        {/* Subtle bg blobs */}
        <div className="absolute top-0 left-0 w-72 h-72 bg-[#B294D6]/8 rounded-full blur-3xl pointer-events-none"></div>
        <div className="absolute bottom-0 right-0 w-64 h-64 bg-[#B294D6]/6 rounded-full blur-3xl pointer-events-none"></div>

        <div className="w-full max-w-sm relative z-10">

          {/* Logo */}
          <div className="flex justify-center mb-8 animate-fade-in-up" style={{ animationDelay: '0s' }}>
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
            <div className="mb-6">
              <h1 className="text-2xl font-bold text-zinc-900">สมัครสมาชิก</h1>
              <p className="text-sm text-zinc-400 mt-1">สร้างบัญชีเพื่อลงประกาศและจัดการทรัพย์สิน</p>
            </div>

            <form onSubmit={handleSubmit} className="flex flex-col gap-4">

              {/* Text / Email / Phone */}
              {textFields.map(({ label, name, type, placeholder, icon: Icon }, i) => (
                <div key={name} className="space-y-1.5 animate-fade-in-up" style={{ animationDelay: `${0.15 + i * 0.05}s` }}>
                  <label className="text-xs font-bold text-zinc-600">{label}</label>
                  <div className="relative group">
                    <div className="absolute left-3.5 top-1/2 -translate-y-1/2 text-zinc-400 group-focus-within:text-[#B294D6] transition-colors pointer-events-none">
                      <Icon size={17} strokeWidth={1.5} />
                    </div>
                    <input
                      type={type}
                      name={name}
                      value={form[name]}
                      onChange={handleChange}
                      placeholder={placeholder}
                      required
                      className="w-full pl-11 pr-4 py-3.5 bg-zinc-50 border border-zinc-200 rounded-xl text-sm text-zinc-900 outline-none focus:bg-white focus:border-[#B294D6] focus:ring-4 focus:ring-[#B294D6]/10 transition-all placeholder:text-zinc-300 hover:border-zinc-300"
                    />
                  </div>
                </div>
              ))}

              {/* Password */}
              <div className="space-y-1.5 animate-fade-in-up" style={{ animationDelay: '0.3s' }}>
                <label className="text-xs font-bold text-zinc-600">รหัสผ่าน</label>
                <div className="relative group">
                  <div className="absolute left-3.5 top-1/2 -translate-y-1/2 text-zinc-400 group-focus-within:text-[#B294D6] transition-colors pointer-events-none">
                    <Lock size={17} strokeWidth={1.5} />
                  </div>
                  <input
                    type={showPassword ? 'text' : 'password'}
                    name="password"
                    value={form.password}
                    onChange={handleChange}
                    placeholder="อย่างน้อย 8 ตัวอักษร"
                    required
                    className="w-full pl-11 pr-12 py-3.5 bg-zinc-50 border border-zinc-200 rounded-xl text-sm text-zinc-900 outline-none focus:bg-white focus:border-[#B294D6] focus:ring-4 focus:ring-[#B294D6]/10 transition-all placeholder:text-zinc-300 hover:border-zinc-300"
                  />
                  <button type="button" onClick={() => setShowPassword(p => !p)} className="absolute right-3.5 top-1/2 -translate-y-1/2 text-zinc-400 hover:text-zinc-600 transition-colors">
                    {showPassword ? <EyeOff size={17} strokeWidth={1.5} /> : <Eye size={17} strokeWidth={1.5} />}
                  </button>
                </div>
              </div>

              {/* Confirm Password */}
              <div className="space-y-1.5 animate-fade-in-up" style={{ animationDelay: '0.35s' }}>
                <label className="text-xs font-bold text-zinc-600">ยืนยันรหัสผ่าน</label>
                <div className="relative group">
                  <div className="absolute left-3.5 top-1/2 -translate-y-1/2 text-zinc-400 group-focus-within:text-[#B294D6] transition-colors pointer-events-none">
                    <Lock size={17} strokeWidth={1.5} />
                  </div>
                  <input
                    type={showConfirm ? 'text' : 'password'}
                    name="confirmPassword"
                    value={form.confirmPassword}
                    onChange={handleChange}
                    placeholder="••••••••"
                    required
                    className={`w-full pl-11 pr-12 py-3.5 bg-zinc-50 border rounded-xl text-sm text-zinc-900 outline-none focus:ring-4 transition-all placeholder:text-zinc-300 ${
                      form.confirmPassword && form.password !== form.confirmPassword
                        ? 'border-red-300 focus:border-red-400 focus:ring-red-100 bg-red-50/30'
                        : 'border-zinc-200 focus:bg-white focus:border-[#B294D6] focus:ring-[#B294D6]/10 hover:border-zinc-300'
                    }`}
                  />
                  <button type="button" onClick={() => setShowConfirm(p => !p)} className="absolute right-3.5 top-1/2 -translate-y-1/2 text-zinc-400 hover:text-zinc-600 transition-colors">
                    {showConfirm ? <EyeOff size={17} strokeWidth={1.5} /> : <Eye size={17} strokeWidth={1.5} />}
                  </button>
                </div>
                {form.confirmPassword && form.password !== form.confirmPassword && (
                  <p className="text-[10px] text-red-400 font-bold">รหัสผ่านไม่ตรงกัน</p>
                )}
              </div>

              {/* Terms */}
              <label className="flex items-start gap-3 cursor-pointer select-none animate-fade-in-up" style={{ animationDelay: '0.4s' }}>
                <div
                  onClick={() => setAgreed(p => !p)}
                  className={`mt-0.5 w-5 h-5 flex-shrink-0 rounded-md border-2 flex items-center justify-center transition-all ${agreed ? 'bg-[#B294D6] border-[#B294D6] scale-110' : 'border-zinc-300 hover:border-[#B294D6]'}`}
                >
                  {agreed && (
                    <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
                  )}
                </div>
                <span className="text-xs text-zinc-500 leading-relaxed">
                  ฉันยอมรับ{' '}
                  <span className="text-[#B294D6] font-bold hover:text-[#643A97] transition-colors">ข้อกำหนดการใช้งาน</span>
                  {' '}และ{' '}
                  <span className="text-[#B294D6] font-bold hover:text-[#643A97] transition-colors">นโยบายความเป็นส่วนตัว</span>
                </span>
              </label>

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
                className="w-full py-3.5 bg-[#B294D6] text-white rounded-xl font-bold text-sm hover:bg-[#9a7bc0] hover:shadow-lg hover:shadow-[#B294D6]/30 transition-all active:scale-[0.98] disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center gap-2 mt-1 animate-fade-in-up"
                style={{ animationDelay: '0.45s' }}
              >
                {loading ? (
                  <>
                    <svg className="animate-spin" xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M21 12a9 9 0 1 1-6.219-8.56"/></svg>
                    กำลังสมัครสมาชิก...
                  </>
                ) : 'สมัครสมาชิก'}
              </button>

            </form>

            {/* Login link */}
            <p className="text-center text-sm text-zinc-500 mt-5">
              มีบัญชีอยู่แล้ว?{' '}
              <Link to="/login" className="text-[#B294D6] font-bold hover:text-[#643A97] transition-colors">
                เข้าสู่ระบบ
              </Link>
            </p>
          </div>

          {/* TODO note */}
          <div className="mt-4 p-3 bg-amber-50 border border-amber-100 rounded-xl text-center animate-fade-in-up" style={{ animationDelay: '0.5s' }}>
            <p className="text-[10px] font-bold text-amber-500 uppercase tracking-wider">TODO: Backend</p>
            <p className="text-xs text-amber-600 font-mono mt-0.5">POST /api/auth/register</p>
          </div>

        </div>
      </div>

      {/* ── Right Panel (decorative, desktop only) ── */}
      <div className="hidden lg:flex lg:w-5/12 bg-gradient-to-br from-[#B294D6] via-[#8B5FBF] to-[#643A97] relative overflow-hidden flex-col items-center justify-center p-14">
        {/* Background blobs */}
        <div className="absolute top-[-80px] right-[-80px] w-72 h-72 bg-white/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-[-60px] left-[-60px] w-96 h-96 bg-[#643A97]/40 rounded-full blur-3xl"></div>

        <div className="relative z-10 w-full max-w-xs animate-fade-in-right">
          {/* Headline */}
          <div className="mb-10">
            <p className="text-white/60 text-xs font-bold uppercase tracking-widest mb-2">เริ่มต้นฟรี</p>
            <h2 className="text-white text-3xl font-black leading-tight">
              ลงประกาศ<br/>อสังหาฯ<br/>ได้เลย
            </h2>
          </div>

          {/* Perks list */}
          <div className="flex flex-col gap-4">
            {perks.map(({ icon: Icon, text }, i) => (
              <div
                key={text}
                className="flex items-center gap-3 bg-white/10 backdrop-blur-sm border border-white/15 rounded-2xl px-4 py-3 animate-fade-in-right"
                style={{ animationDelay: `${0.1 + i * 0.1}s` }}
              >
                <div className="w-9 h-9 rounded-xl bg-white/20 flex items-center justify-center flex-shrink-0">
                  <Icon size={18} className="text-white" />
                </div>
                <span className="text-white text-sm font-medium">{text}</span>
              </div>
            ))}
          </div>

          {/* Floating user count badge */}
          <div className="mt-10 flex items-center gap-3 bg-white/10 backdrop-blur-sm border border-white/15 rounded-2xl px-4 py-3 animate-float">
            <div className="flex -space-x-2">
              {['#e9d5ff','#c4b5fd','#a78bfa'].map((c, i) => (
                <div key={i} className="w-8 h-8 rounded-full border-2 border-white/30 flex items-center justify-center text-white text-[10px] font-bold" style={{ backgroundColor: c }}>
                  {['U','D','E'][i]}
                </div>
              ))}
            </div>
            <div>
              <p className="text-white text-xs font-bold">5,200+ สมาชิก</p>
              <p className="text-white/60 text-[10px]">เข้าร่วมแล้ววันนี้</p>
            </div>
          </div>
        </div>
      </div>

    </div>
  );
};

export default Register;
