import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import {
  ArrowLeft, User, Mail, Phone, Shield, Camera, Edit3, Save, X,
  Home, Eye, Heart, Clock, MapPin, Bell, LogOut, Settings
} from 'lucide-react';

const mockProfile = {
  phone: '081-234-5678',
  joinedAt: 'มกราคม 2024',
  totalListings: 3,
  totalViews: 1240,
  totalFavorites: 18,
  bio: 'นักลงทุนอสังหาริมทรัพย์ สนใจคอนโดและทาวน์โฮมในกรุงเทพฯ',
  address: 'บางเขน, กรุงเทพมหานคร',
};

const Profile = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [editing, setEditing] = useState(false);
  const [form, setForm] = useState({
    name: user?.name || '',
    phone: mockProfile.phone,
    bio: mockProfile.bio,
    address: mockProfile.address,
  });

  if (!user) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-[#f7f7f9] font-['Prompt'] gap-4 pt-20">
        <User size={48} className="text-zinc-300" strokeWidth={1} />
        <p className="text-lg font-medium text-zinc-500">กรุณาเข้าสู่ระบบ</p>
        <Link to="/login" className="px-5 py-2 bg-[#B294D6] text-white rounded-xl text-sm font-medium hover:bg-[#9a7bc0] transition-all">
          เข้าสู่ระบบ
        </Link>
      </div>
    );
  }

  const initials = user.name?.slice(0, 2).toUpperCase() || '??';

  const handleSave = () => {
    // TODO: PATCH /api/user/profile
    setEditing(false);
  };

  return (
    <div className="min-h-screen bg-[#f7f7f9] font-['Prompt'] pt-20">
      {/* Back */}
      <div className="max-w-4xl mx-auto px-6 py-4 animate-fade-in-up">
        <button
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 text-sm text-zinc-500 hover:text-zinc-900 transition-colors font-medium"
        >
          <ArrowLeft size={16} /> ย้อนกลับ
        </button>
      </div>

      <div className="max-w-4xl mx-auto px-6 pb-20 flex flex-col gap-6">

        {/* Header Card */}
        <div className="bg-white rounded-2xl border border-zinc-100 shadow-sm overflow-hidden animate-fade-in-up">
          {/* Cover */}
          <div className="h-32 bg-gradient-to-r from-[#B294D6] to-[#9a7bc0] relative">
            <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&q=80&w=1200')] bg-cover bg-center opacity-20"></div>
          </div>

          <div className="px-6 pb-6 relative">
            {/* Avatar */}
            <div className="relative -mt-12 mb-4 flex items-end gap-4">
              <div className="w-24 h-24 rounded-2xl bg-[#B294D6] flex items-center justify-center text-white text-3xl font-medium shadow-xl shadow-[#B294D6]/30 border-4 border-white">
                {initials}
              </div>
              <button className="w-8 h-8 rounded-full bg-white border border-zinc-200 flex items-center justify-center text-zinc-400 hover:text-[#B294D6] hover:border-[#B294D6]/30 transition-all -ml-8 mb-0 shadow-sm">
                <Camera size={14} />
              </button>
            </div>

            <div className="flex items-start justify-between gap-4">
              <div>
                <h1 className="text-2xl font-medium text-zinc-900">{user.name}</h1>
                <p className="text-sm text-zinc-400 flex items-center gap-1.5 mt-1">
                  <Mail size={13} /> {user.email}
                </p>
                {user.role === 'admin' && (
                  <span className="mt-2 inline-flex items-center gap-1 px-2 py-0.5 bg-[#B294D6]/10 text-[#643A97] text-[10px] font-medium rounded-full">
                    <Shield size={10} /> Administrator
                  </span>
                )}
              </div>
              <button
                onClick={() => setEditing(!editing)}
                className="flex items-center gap-1.5 px-4 py-2 border border-zinc-200 rounded-xl text-sm font-medium text-zinc-600 hover:border-[#B294D6]/30 hover:text-[#B294D6] transition-all"
              >
                {editing ? <><X size={14} /> ยกเลิก</> : <><Edit3 size={14} /> แก้ไข</>}
              </button>
            </div>
          </div>
        </div>

        {/* Stats Row */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 animate-fade-in-up" style={{ animationDelay: '0.05s' }}>
          {[
            { icon: Home, label: 'ประกาศ', value: mockProfile.totalListings, color: 'bg-[#B294D6]' },
            { icon: Eye, label: 'ยอดเข้าชม', value: mockProfile.totalViews.toLocaleString(), color: 'bg-emerald-500' },
            { icon: Heart, label: 'ถูกบันทึก', value: mockProfile.totalFavorites, color: 'bg-rose-500' },
            { icon: Clock, label: 'เข้าร่วม', value: mockProfile.joinedAt, color: 'bg-amber-500' },
          ].map(({ icon: Icon, label, value, color }) => (
            <div key={label} className="bg-white rounded-2xl border border-zinc-100 shadow-sm p-4 flex items-center gap-3">
              <div className={`w-10 h-10 rounded-xl ${color} flex items-center justify-center flex-shrink-0`}>
                <Icon size={18} className="text-white" />
              </div>
              <div>
                <p className="text-lg font-medium text-zinc-900 leading-none">{value}</p>
                <p className="text-[10px] text-zinc-400 mt-0.5">{label}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Info Card */}
        <div className="bg-white rounded-2xl border border-zinc-100 shadow-sm p-6 animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
          <h2 className="text-sm font-medium text-zinc-800 mb-4 flex items-center gap-2">
            <Settings size={14} className="text-[#B294D6]" /> ข้อมูลส่วนตัว
          </h2>

          <div className="flex flex-col gap-4">
            {/* Name */}
            <div className="flex items-center justify-between py-2 border-b border-zinc-50">
              <span className="text-xs font-medium text-zinc-500 flex items-center gap-2"><User size={13} /> ชื่อ</span>
              {editing ? (
                <input
                  value={form.name}
                  onChange={e => setForm(f => ({ ...f, name: e.target.value }))}
                  className="text-sm font-medium text-zinc-800 text-right bg-zinc-50 border border-zinc-200 rounded-lg px-3 py-1.5 outline-none focus:border-[#B294D6] focus:ring-2 focus:ring-[#B294D6]/10 w-48"
                />
              ) : (
                <span className="text-sm font-medium text-zinc-800">{user.name}</span>
              )}
            </div>

            {/* Email */}
            <div className="flex items-center justify-between py-2 border-b border-zinc-50">
              <span className="text-xs font-medium text-zinc-500 flex items-center gap-2"><Mail size={13} /> อีเมล</span>
              <span className="text-sm font-medium text-zinc-800">{user.email}</span>
            </div>

            {/* Phone */}
            <div className="flex items-center justify-between py-2 border-b border-zinc-50">
              <span className="text-xs font-medium text-zinc-500 flex items-center gap-2"><Phone size={13} /> โทรศัพท์</span>
              {editing ? (
                <input
                  value={form.phone}
                  onChange={e => setForm(f => ({ ...f, phone: e.target.value }))}
                  className="text-sm font-medium text-zinc-800 text-right bg-zinc-50 border border-zinc-200 rounded-lg px-3 py-1.5 outline-none focus:border-[#B294D6] focus:ring-2 focus:ring-[#B294D6]/10 w-48"
                />
              ) : (
                <span className="text-sm font-medium text-zinc-800">{mockProfile.phone}</span>
              )}
            </div>

            {/* Address */}
            <div className="flex items-center justify-between py-2 border-b border-zinc-50">
              <span className="text-xs font-medium text-zinc-500 flex items-center gap-2"><MapPin size={13} /> ที่อยู่</span>
              {editing ? (
                <input
                  value={form.address}
                  onChange={e => setForm(f => ({ ...f, address: e.target.value }))}
                  className="text-sm font-medium text-zinc-800 text-right bg-zinc-50 border border-zinc-200 rounded-lg px-3 py-1.5 outline-none focus:border-[#B294D6] focus:ring-2 focus:ring-[#B294D6]/10 w-48"
                />
              ) : (
                <span className="text-sm font-medium text-zinc-800">{mockProfile.address}</span>
              )}
            </div>

            {/* Bio */}
            <div className="flex flex-col gap-2 py-2">
              <span className="text-xs font-medium text-zinc-500">แนะนำตัว</span>
              {editing ? (
                <textarea
                  value={form.bio}
                  onChange={e => setForm(f => ({ ...f, bio: e.target.value }))}
                  rows={3}
                  className="text-sm font-medium text-zinc-800 bg-zinc-50 border border-zinc-200 rounded-lg px-3 py-2 outline-none focus:border-[#B294D6] focus:ring-2 focus:ring-[#B294D6]/10 resize-none"
                />
              ) : (
                <p className="text-sm text-zinc-600 leading-relaxed">{mockProfile.bio}</p>
              )}
            </div>
          </div>

          {editing && (
            <button
              onClick={handleSave}
              className="mt-4 w-full py-3 bg-[#B294D6] text-white rounded-xl font-medium text-sm hover:bg-[#9a7bc0] transition-all active:scale-95 flex items-center justify-center gap-2"
            >
              <Save size={15} /> บันทึกการเปลี่ยนแปลง
            </button>
          )}
        </div>

        {/* Actions */}
        <div className="flex flex-col sm:flex-row gap-3 animate-fade-in-up" style={{ animationDelay: '0.15s' }}>
          <Link
            to={user.role === 'admin' ? '/admin' : '/dashboard'}
            className="flex-1 py-3 border border-zinc-200 text-zinc-700 rounded-xl font-medium text-sm hover:border-[#B294D6]/30 hover:text-[#B294D6] transition-all flex items-center justify-center gap-2"
          >
            <Home size={15} /> ไปยังแดชบอร์ด
          </Link>
          <button
            onClick={() => { logout(); navigate('/'); }}
            className="flex-1 py-3 border border-red-100 text-red-400 rounded-xl font-medium text-sm hover:bg-red-50 transition-all flex items-center justify-center gap-2"
          >
            <LogOut size={15} /> ออกจากระบบ
          </button>
        </div>

        {/* TODO note */}
        <div className="p-3 bg-amber-50 border border-amber-100 rounded-xl animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
          <p className="text-[10px] font-medium text-amber-500 uppercase tracking-wider">TODO: Backend</p>
          <p className="text-xs text-amber-600 font-mono mt-0.5">GET /api/user/profile · PATCH /api/user/profile · POST /api/user/avatar</p>
        </div>
      </div>
    </div>
  );
};

export default Profile;
