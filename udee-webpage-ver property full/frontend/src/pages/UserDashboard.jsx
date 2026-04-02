import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Home, Plus, Eye, Edit3, Trash2, Bell, User, LogOut, ChevronRight, TrendingUp, MessageSquare, Heart, Clock, CheckCircle, XCircle, AlertCircle } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:3000/api';
const authH = () => ({ 'x-user-id': localStorage.getItem('userId') || '1' });

// ── Sub-components ──────────────────────────────────────────────
const StatCard = ({ icon: Icon, label, value, sub, color, delay }) => (
  <div
    className="bg-white rounded-2xl border border-zinc-100 shadow-sm hover:shadow-md transition-shadow p-5 animate-fade-in-up"
    style={{ animationDelay: delay }}
  >
    <div className={`w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0 mb-4 ${color}`}>
      <Icon size={20} className="text-white" />
    </div>
    <p className="text-2xl font-medium text-zinc-900 leading-none">{value}</p>
    <p className="text-xs font-medium text-zinc-500 mt-1">{label}</p>
    {sub && <p className="text-[10px] text-emerald-500 font-medium mt-1">{sub}</p>}
  </div>
);

const StatusBadge = ({ status }) => {
  const map = {
    active:   { label: 'เผยแพร่แล้ว', color: 'bg-emerald-50 text-emerald-600 border-emerald-100', icon: CheckCircle },
    pending:  { label: 'รอตรวจสอบ',   color: 'bg-amber-50 text-amber-600 border-amber-100',     icon: AlertCircle },
    inactive: { label: 'ปิดใช้งาน',    color: 'bg-zinc-100 text-zinc-500 border-zinc-200',       icon: XCircle },
  };
  const { label, color, icon: Icon } = map[status] || map.inactive;
  return (
    <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full border text-[10px] font-medium ${color}`}>
      <Icon size={10} /> {label}
    </span>
  );
};

// ── Sidebar ────────────────────────────────────────────────────
const Sidebar = ({ active, setActive, user, onLogout, notificationCount }) => {
  const navItems = [
    { id: 'overview', icon: Home, label: 'ภาพรวม' },
    { id: 'listings', icon: Edit3, label: 'ประกาศของฉัน' },
    { id: 'notifications', icon: Bell, label: 'การแจ้งเตือน', badge: notificationCount },
    { id: 'profile', icon: User, label: 'โปรไฟล์' },
  ];

  return (
    <aside className="w-64 flex-shrink-0 bg-white border-r border-zinc-100 shadow-sm flex flex-col h-screen sticky top-0">
      {/* Logo */}
      <Link to="/" className="flex items-center gap-2 px-6 py-5 border-b border-zinc-50 group">
        <div className="w-9 h-9 bg-[#B294D6] rounded-xl flex items-center justify-center shadow-md shadow-[#B294D6]/30 transition-all duration-300 group-hover:scale-110">
          <span className="text-white font-medium text-lg italic">U</span>
        </div>
        <span className="text-xl font-medium tracking-tighter text-[#B294D6] uppercase">dee</span>
      </Link>

      {/* User info */}
      <div className="px-4 py-4 border-b border-zinc-50">
        <div className="flex items-center gap-3 p-3 bg-zinc-50 rounded-xl">
          <div className="w-10 h-10 rounded-full bg-[#B294D6] flex items-center justify-center text-white text-sm font-medium shadow-sm flex-shrink-0">
            {user?.name?.slice(0, 2).toUpperCase()}
          </div>
          <div className="min-w-0">
            <p className="text-sm font-medium text-zinc-800 truncate">{user?.name}</p>
            <p className="text-[10px] text-zinc-400 truncate">{user?.email}</p>
          </div>
        </div>
      </div>

      {/* Nav */}
      <nav className="flex-1 px-3 py-4 flex flex-col gap-1">
        {navItems.map(({ id, icon: Icon, label, badge }) => (
          <button
            key={id}
            onClick={() => setActive(id)}
            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all relative ${
              active === id
                ? 'bg-[#B294D6]/10 text-[#643A97]'
                : 'text-zinc-500 hover:bg-zinc-50 hover:text-zinc-800'
            }`}
          >
            {active === id && <span className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-5 bg-[#B294D6] rounded-r-full" />}
            <Icon size={17} className={active === id ? 'text-[#643A97]' : ''} />
            <span className="flex-1 text-left">{label}</span>
            {badge > 0 && (
              <span className="w-5 h-5 bg-[#B294D6] text-white text-[10px] font-medium rounded-full flex items-center justify-center">
                {badge}
              </span>
            )}
          </button>
        ))}
      </nav>

      {/* Actions */}
      <div className="px-3 pb-5 flex flex-col gap-2">
        <Link
          to="/post-property"
          className="flex items-center justify-center gap-2 py-2.5 bg-[#B294D6] text-white rounded-xl text-sm font-medium hover:bg-[#9a7bc0] transition-all"
        >
          <Plus size={16} /> ลงประกาศใหม่
        </Link>
        <button
          onClick={onLogout}
          className="flex items-center justify-center gap-2 py-2.5 text-zinc-500 rounded-xl text-sm font-medium hover:bg-zinc-50 hover:text-red-400 transition-all"
        >
          <LogOut size={16} /> ออกจากระบบ
        </button>
      </div>
    </aside>
  );
};

// ── Views ──────────────────────────────────────────────────────
const OverviewView = ({ user }) => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`${API_BASE}/user/my-listings`, { headers: authH() })
      .then(r => r.json())
      .then(setData)
      .catch(err => console.error('OverviewView fetch error:', err))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return (
    <div className="flex items-center justify-center py-20">
      <div className="animate-spin w-8 h-8 border-3 border-[#B294D6] border-t-transparent rounded-full"></div>
    </div>
  );

  const summary = data?.summary || { totalListings: 0, totalViews: 0, totalFavorites: 0 };
  const listings = data?.listings || [];
  const statusMap = { AVAILABLE: 'active', SOLD: 'inactive', RENTED: 'inactive', PENDING: 'pending' };

  return (
    <div className="flex flex-col gap-6">
      {/* Welcome */}
      <div className="animate-fade-in-up">
        <h1 className="text-2xl font-medium text-zinc-900">สวัสดี, {user?.name} 👋</h1>
        <p className="text-sm text-zinc-400 mt-1">นี่คือภาพรวมประกาศและกิจกรรมของคุณ</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 xl:grid-cols-4 gap-4">
        <StatCard icon={Edit3}         label="ประกาศทั้งหมด"   value={summary.totalListings}                        color="bg-[#B294D6]"   delay="0.05s" />
        <StatCard icon={Eye}           label="ยอดเข้าชมรวม"    value={summary.totalViews?.toLocaleString() || 0}    color="bg-blue-400"    delay="0.1s" />
        <StatCard icon={Heart}         label="ถูกใจรวม"         value={summary.totalFavorites?.toLocaleString() || 0} color="bg-rose-400"    delay="0.15s" />
        <StatCard icon={MessageSquare} label="ผู้สนใจทั้งหมด"  value={listings.reduce((s, l) => s + (l._count?.inquiries || 0), 0)} color="bg-emerald-400" delay="0.2s" />
      </div>

      {/* Recent listings */}
      <div className="bg-white rounded-2xl border border-zinc-100 shadow-sm animate-fade-in-up" style={{ animationDelay: '0.25s' }}>
        <div className="flex items-center justify-between px-5 py-4 border-b border-zinc-50">
          <h2 className="font-medium text-zinc-900 text-sm">ประกาศล่าสุด</h2>
          <span className="text-xs text-[#B294D6] font-medium cursor-pointer hover:text-[#643A97]">ดูทั้งหมด</span>
        </div>
        <div className="divide-y divide-zinc-50">
          {listings.slice(0, 2).map(l => (
            <div key={l.id} className="flex items-center gap-4 px-5 py-4">
              <div className="w-14 h-14 rounded-xl bg-zinc-100 flex items-center justify-center flex-shrink-0 text-zinc-400">
                <Home size={20} strokeWidth={1.5} />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-zinc-800 truncate">{l.title}</p>
                <p className="text-xs text-zinc-400 mt-0.5">{l.location || l.address}</p>
              </div>
              <div className="text-right flex-shrink-0">
                <StatusBadge status={statusMap[l.status] || 'inactive'} />
                <p className="text-xs font-medium text-zinc-900 mt-1">฿ {Number(l.price).toLocaleString()}</p>
              </div>
            </div>
          ))}
          {listings.length === 0 && (
            <div className="text-center py-8 text-sm text-zinc-400">ยังไม่มีประกาศ</div>
          )}
        </div>
      </div>

      {/* Activity chart — views per listing */}
      {listings.length > 0 && (
        <div className="bg-white rounded-2xl border border-zinc-100 shadow-sm p-5 animate-fade-in-up" style={{ animationDelay: '0.3s' }}>
          <div className="flex items-center justify-between mb-5">
            <h2 className="font-medium text-zinc-900 text-sm flex items-center gap-2"><TrendingUp size={16} className="text-[#B294D6]" /> ยอดเข้าชมแต่ละประกาศ</h2>
          </div>
          <div className="flex items-end gap-2 h-28">
            {(() => {
              const maxViews = Math.max(...listings.map(l => l.views), 1);
              return listings.map((l, i) => (
                <div key={l.id} className="flex-1 flex flex-col items-center gap-1.5">
                  <p className="text-[9px] text-zinc-400 font-medium">{l.views}</p>
                  <div
                    className="w-full rounded-t-lg bg-[#B294D6]/20 hover:bg-[#B294D6] transition-all duration-500 cursor-default origin-bottom"
                    style={{ height: `${(l.views / maxViews) * 100}%`, minHeight: l.views > 0 ? '4px' : '0', transitionDelay: `${i * 60}ms` }}
                  ></div>
                  <span className="text-[9px] text-zinc-400 font-medium text-center truncate w-full px-1" title={l.title}>{l.title.slice(0, 8)}...</span>
                </div>
              ));
            })()}
          </div>
        </div>
      )}
    </div>
  );
};

const ListingsView = () => {
  const [listings, setListings] = useState([]);
  const [filter, setFilter] = useState('all');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`${API_BASE}/user/my-listings`, { headers: authH() })
      .then(r => r.json())
      .then(data => setListings(data?.listings || []))
      .catch(err => console.error('ListingsView fetch error:', err))
      .finally(() => setLoading(false));
  }, []);

  const statusMap = { AVAILABLE: 'active', SOLD: 'inactive', RENTED: 'inactive', PENDING: 'pending' };
  const filterMap = { active: 'AVAILABLE', pending: 'PENDING', inactive: 'SOLD' };

  const filtered = filter === 'all'
    ? listings
    : listings.filter(l => l.status === filterMap[filter]);

  if (loading) return (
    <div className="flex items-center justify-center py-20">
      <div className="animate-spin w-8 h-8 border-3 border-[#B294D6] border-t-transparent rounded-full"></div>
    </div>
  );

  return (
    <div className="flex flex-col gap-5">
      <div className="flex items-center justify-between animate-fade-in-up">
        <div>
          <h1 className="text-2xl font-medium text-zinc-900">ประกาศของฉัน</h1>
          <p className="text-sm text-zinc-400 mt-1">จัดการประกาศอสังหาฯ ทั้งหมดของคุณ</p>
        </div>
        <Link to="/post-property" className="flex items-center gap-2 px-4 py-2.5 bg-[#B294D6] text-white rounded-xl text-sm font-medium hover:bg-[#9a7bc0] transition-all">
          <Plus size={16} /> ลงประกาศใหม่
        </Link>
      </div>

      {/* Filter tabs */}
      <div className="flex gap-2 bg-zinc-100 p-1 rounded-xl w-fit animate-fade-in-up" style={{ animationDelay: '0.05s' }}>
        {[['all','ทั้งหมด'],['active','เผยแพร่แล้ว'],['pending','รอตรวจสอบ'],['inactive','ปิดใช้งาน']].map(([v, l]) => (
          <button
            key={v}
            onClick={() => setFilter(v)}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${filter === v ? 'bg-white text-[#643A97] shadow-sm' : 'text-zinc-500 hover:text-zinc-700'}`}
          >
            {l}
          </button>
        ))}
      </div>

      {/* Listing cards */}
      <div className="flex flex-col gap-3">
        {filtered.length === 0 && (
          <div className="bg-white rounded-2xl border border-zinc-100 p-12 text-center text-sm text-zinc-400">ไม่มีประกาศในหมวดนี้</div>
        )}
        {filtered.map((l, i) => (
          <div key={l.id} className="bg-white rounded-2xl border border-zinc-100 shadow-sm p-4 flex gap-4 items-center animate-fade-in-up" style={{ animationDelay: `${0.1 + i * 0.05}s` }}>
            <div className="w-16 h-16 rounded-xl bg-zinc-100 flex items-center justify-center flex-shrink-0 text-zinc-300">
              <Home size={24} strokeWidth={1} />
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 mb-1">
                <StatusBadge status={statusMap[l.status] || 'inactive'} />
                <span className="text-[10px] text-zinc-400">{new Date(l.createdAt).toLocaleDateString('th-TH')}</span>
              </div>
              <p className="text-sm font-medium text-zinc-800 truncate">{l.title}</p>
              <p className="text-xs text-zinc-400 mt-0.5">{l.location || l.address}</p>
              <div className="flex items-center gap-4 mt-2">
                <span className="text-[10px] text-zinc-500 flex items-center gap-1"><Eye size={10}/> {l.views} ครั้ง</span>
                <span className="text-[10px] text-zinc-500 flex items-center gap-1"><MessageSquare size={10}/> {l._count?.inquiries || 0} ผู้สนใจ</span>
              </div>
            </div>
            <div className="flex-shrink-0 text-right">
              <p className="text-sm font-medium text-zinc-900">฿ {Number(l.price).toLocaleString()}</p>
              <p className="text-[10px] text-zinc-400 mb-2">{l.type}</p>
              <div className="flex gap-1.5 justify-end">
                <button className="w-7 h-7 rounded-lg bg-zinc-50 border border-zinc-100 flex items-center justify-center text-zinc-400 hover:text-[#B294D6] hover:border-[#B294D6]/30 transition-all">
                  <Edit3 size={13} />
                </button>
                <button className="w-7 h-7 rounded-lg bg-zinc-50 border border-zinc-100 flex items-center justify-center text-zinc-400 hover:text-red-400 hover:border-red-100 transition-all">
                  <Trash2 size={13} />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

const NotificationsView = () => {
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`${API_BASE}/user/notifications`, { headers: authH() })
      .then(r => r.json())
      .then(setNotifications)
      .catch(err => console.error('Notifications fetch error:', err))
      .finally(() => setLoading(false));
  }, []);

  const markRead = async (id) => {
    try {
      await fetch(`${API_BASE}/user/notifications/${id}/read`, { method: 'PATCH', headers: { 'Content-Type': 'application/json', ...authH() }, body: '{}' });
      setNotifications(prev => prev.map(n => n.id === id ? { ...n, read: true } : n));
    } catch (err) { console.error('Mark read error:', err); }
  };

  if (loading) return (
    <div className="flex items-center justify-center py-20">
      <div className="animate-spin w-8 h-8 border-3 border-[#B294D6] border-t-transparent rounded-full"></div>
    </div>
  );

  const unreadCount = notifications.filter(n => !n.read).length;

  return (
    <div className="flex flex-col gap-5">
      <div className="animate-fade-in-up">
        <h1 className="text-2xl font-medium text-zinc-900">การแจ้งเตือน</h1>
        <p className="text-sm text-zinc-400 mt-1">{unreadCount} รายการที่ยังไม่ได้อ่าน</p>
      </div>
      <div className="flex flex-col gap-2">
        {notifications.length === 0 && (
          <div className="bg-white rounded-2xl border border-zinc-100 p-12 text-center text-sm text-zinc-400">ไม่มีการแจ้งเตือน</div>
        )}
        {notifications.map((n, i) => (
          <div
            key={n.id}
            onClick={() => !n.read && markRead(n.id)}
            className={`flex items-start gap-3 p-4 rounded-2xl border transition-all animate-fade-in-up cursor-pointer ${n.read ? 'bg-white border-zinc-100' : 'bg-[#B294D6]/5 border-[#B294D6]/20'}`}
            style={{ animationDelay: `${0.05 * i}s` }}
          >
            <div className={`w-2 h-2 rounded-full mt-1.5 flex-shrink-0 ${n.read ? 'bg-zinc-300' : 'bg-[#B294D6]'}`}></div>
            <div className="flex-1">
              <p className={`text-sm ${n.read ? 'text-zinc-500' : 'text-zinc-800 font-medium'}`}>{n.text}</p>
              <p className="text-[10px] text-zinc-400 mt-1 flex items-center gap-1"><Clock size={9}/> {new Date(n.createdAt).toLocaleDateString('th-TH')}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

const ProfileView = ({ user: authUser }) => {
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState(false);
  const [form, setForm] = useState({ name: '', phone: '' });
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    fetch(`${API_BASE}/user/profile`, { headers: authH() })
      .then(r => r.json())
      .then(data => {
        setProfile(data);
        setForm({ name: data.name || '', phone: data.phone || '' });
      })
      .catch(err => console.error('Profile fetch error:', err))
      .finally(() => setLoading(false));
  }, []);

  const handleSave = async () => {
    setSaving(true);
    try {
      const res = await fetch(`${API_BASE}/user/profile`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json', ...authH() },
        body: JSON.stringify(form),
      });
      const result = await res.json();
      setProfile(prev => ({ ...prev, ...result.user }));
      setEditing(false);
    } catch (err) { console.error('Profile update error:', err); }
    finally { setSaving(false); }
  };

  if (loading) return (
    <div className="flex items-center justify-center py-20">
      <div className="animate-spin w-8 h-8 border-3 border-[#B294D6] border-t-transparent rounded-full"></div>
    </div>
  );

  const data = profile || authUser;

  return (
    <div className="flex flex-col gap-5 max-w-lg">
      <div className="animate-fade-in-up">
        <h1 className="text-2xl font-medium text-zinc-900">โปรไฟล์ของฉัน</h1>
        <p className="text-sm text-zinc-400 mt-1">จัดการข้อมูลส่วนตัวของคุณ</p>
      </div>
      <div className="bg-white rounded-2xl border border-zinc-100 shadow-sm p-6 animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
        <div className="flex items-center gap-4 mb-6 pb-6 border-b border-zinc-50">
          <div className="w-16 h-16 rounded-full bg-[#B294D6] flex items-center justify-center text-white text-xl font-medium shadow-lg shadow-[#B294D6]/30">
            {data?.name?.slice(0, 2).toUpperCase()}
          </div>
          <div>
            <p className="text-lg font-medium text-zinc-900">{data?.name}</p>
            <p className="text-sm text-zinc-400">{data?.email}</p>
            <span className="mt-1 inline-flex items-center px-2 py-0.5 bg-[#B294D6]/10 text-[#643A97] text-[10px] font-medium rounded-full">
              {data?.role === 'ADMIN' ? 'ผู้ดูแลระบบ' : 'สมาชิกทั่วไป'}
            </span>
          </div>
        </div>

        {editing ? (
          <div className="flex flex-col gap-4">
            <div>
              <label className="text-xs font-medium text-zinc-500 mb-1 block">ชื่อ-นามสกุล</label>
              <input value={form.name} onChange={e => setForm(f => ({ ...f, name: e.target.value }))} className="w-full px-3 py-2 border border-zinc-200 rounded-lg text-sm outline-none focus:border-[#B294D6]" />
            </div>
            <div>
              <label className="text-xs font-medium text-zinc-500 mb-1 block">เบอร์โทร</label>
              <input value={form.phone} onChange={e => setForm(f => ({ ...f, phone: e.target.value }))} className="w-full px-3 py-2 border border-zinc-200 rounded-lg text-sm outline-none focus:border-[#B294D6]" />
            </div>
            <div className="flex gap-2 mt-2">
              <button onClick={handleSave} disabled={saving} className="flex-1 py-2.5 bg-[#B294D6] text-white rounded-xl text-sm font-medium hover:bg-[#9a7bc0] transition-all disabled:opacity-50">
                {saving ? 'กำลังบันทึก...' : 'บันทึก'}
              </button>
              <button onClick={() => setEditing(false)} className="flex-1 py-2.5 border border-zinc-200 text-zinc-500 rounded-xl text-sm font-medium hover:bg-zinc-50 transition-all">
                ยกเลิก
              </button>
            </div>
          </div>
        ) : (
          <>
            <div className="flex flex-col gap-4">
              {[['ชื่อ-นามสกุล', data?.name], ['อีเมล', data?.email], ['เบอร์โทร', data?.phone || 'ยังไม่ได้ระบุ']].map(([label, val]) => (
                <div key={label} className="flex items-center justify-between py-2 border-b border-zinc-50 last:border-0">
                  <span className="text-xs font-medium text-zinc-500">{label}</span>
                  <span className="text-sm font-medium text-zinc-800">{val}</span>
                </div>
              ))}
            </div>
            <button onClick={() => setEditing(true)} className="mt-6 w-full py-3 border border-[#B294D6]/30 text-[#B294D6] rounded-xl text-sm font-medium hover:bg-[#B294D6]/5 transition-all">
              แก้ไขโปรไฟล์
            </button>
          </>
        )}
      </div>
    </div>
  );
};

// ── Main Component ─────────────────────────────────────────────
const UserDashboard = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [activeView, setActiveView] = useState('overview');
  const [notificationCount, setNotificationCount] = useState(0);

  useEffect(() => {
    fetch(`${API_BASE}/user/notifications`, { headers: authH() })
      .then(r => r.json())
      .then(data => setNotificationCount(Array.isArray(data) ? data.filter(n => !n.read).length : 0))
      .catch(() => {});
  }, []);

  const handleLogout = () => { logout(); navigate('/'); };

  const renderView = () => {
    switch (activeView) {
      case 'overview':      return <OverviewView user={user} />;
      case 'listings':      return <ListingsView />;
      case 'notifications': return <NotificationsView />;
      case 'profile':       return <ProfileView user={user} />;
      default:              return <OverviewView user={user} />;
    }
  };

  const viewTitles = { overview: 'ภาพรวม', listings: 'ประกาศของฉัน', notifications: 'การแจ้งเตือน', profile: 'โปรไฟล์' };

  return (
    <div className="min-h-screen flex bg-[#f7f7f9] font-['Prompt']">
      <Sidebar active={activeView} setActive={setActiveView} user={user} onLogout={handleLogout} notificationCount={notificationCount} />
      <div className="flex-1 flex flex-col min-h-screen">
        {/* Topbar */}
        <header className="h-14 bg-white border-b border-zinc-100 flex items-center justify-between px-8 flex-shrink-0 sticky top-0 z-10">
          <p className="text-sm font-medium text-zinc-800">{viewTitles[activeView]}</p>
          <div className="flex items-center gap-3">
            <button onClick={() => setActiveView('notifications')} className="relative w-8 h-8 rounded-full hover:bg-zinc-50 flex items-center justify-center text-zinc-400 hover:text-zinc-700 transition-colors">
              <Bell size={16} />
              {notificationCount > 0 && <span className="absolute top-1 right-1 w-2 h-2 bg-[#B294D6] rounded-full"></span>}
            </button>
            <div className="w-8 h-8 rounded-full bg-[#B294D6] flex items-center justify-center text-white text-xs font-medium shadow-sm">
              {user?.name?.slice(0, 2).toUpperCase()}
            </div>
          </div>
        </header>
        <main className="flex-1 overflow-y-auto">
          <div className="max-w-4xl mx-auto px-8 py-8">
            {renderView()}
          </div>
        </main>
      </div>
    </div>
  );
};

export default UserDashboard;
