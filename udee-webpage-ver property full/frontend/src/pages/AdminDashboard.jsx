import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Home, Users, Edit3, CheckCircle, XCircle, AlertCircle, LogOut, BarChart2, Shield, Trash2, Eye, Search, ChevronDown, TrendingUp, TrendingDown, Bell } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:3000/api';
const authH = () => ({ 'x-user-id': localStorage.getItem('userId') || '1' });

// ── Sub-components ──────────────────────────────────────────────
const StatCard = ({ icon: Icon, label, value, growth, color, prefix, delay }) => (
  <div className="bg-white rounded-2xl border border-zinc-100 shadow-sm hover:shadow-md transition-shadow p-5 animate-fade-in-up" style={{ animationDelay: delay }}>
    <div className="flex items-center justify-between mb-4">
      <div className={`w-11 h-11 rounded-xl flex items-center justify-center ${color}`}>
        <Icon size={19} className="text-white" />
      </div>
      {growth !== undefined && (
        <span className={`flex items-center gap-1 text-[10px] font-medium px-2 py-1 rounded-full ${growth >= 0 ? 'bg-emerald-50 text-emerald-600' : 'bg-red-50 text-red-500'}`}>
          {growth >= 0 ? <TrendingUp size={10}/> : <TrendingDown size={10}/>}
          {Math.abs(growth)}%
        </span>
      )}
    </div>
    <p className="text-2xl font-medium text-zinc-900 leading-none">{prefix}{value}</p>
    <p className="text-xs font-medium text-zinc-400 mt-1">{label}</p>
  </div>
);

const StatusBadge = ({ status }) => {
  const map = {
    active:    { label: 'ใช้งาน',       color: 'bg-emerald-50 text-emerald-600 border-emerald-100' },
    inactive:  { label: 'ปิดใช้งาน',    color: 'bg-zinc-100 text-zinc-500 border-zinc-200' },
    pending:   { label: 'รอตรวจสอบ',    color: 'bg-amber-50 text-amber-600 border-amber-100' },
    suspended: { label: 'ระงับ',         color: 'bg-red-50 text-red-500 border-red-100' },
  };
  const { label, color } = map[status] || map.inactive;
  return <span className={`inline-flex items-center px-2 py-0.5 rounded-full border text-[10px] font-medium ${color}`}>{label}</span>;
};

// ── Admin Sidebar ───────────────────────────────────────────────
const AdminSidebar = ({ active, setActive, user, onLogout, pendingCount }) => {
  const navItems = [
    { id: 'overview',  icon: BarChart2, label: 'ภาพรวม' },
    { id: 'approval',  icon: AlertCircle, label: 'รออนุมัติ', badge: pendingCount },
    { id: 'listings',  icon: Edit3,     label: 'ประกาศทั้งหมด' },
    { id: 'users',     icon: Users,     label: 'สมาชิก' },
  ];

  return (
    <aside className="w-64 flex-shrink-0 bg-[#1a1128] flex flex-col h-screen sticky top-0">
      {/* Logo */}
      <Link to="/" className="flex items-center gap-2 px-6 py-5 border-b border-white/5 group">
        <div className="w-9 h-9 bg-[#B294D6] rounded-xl flex items-center justify-center shadow-md shadow-[#B294D6]/30 transition-all duration-300 group-hover:scale-110">
          <span className="text-white font-medium text-lg italic">U</span>
        </div>
        <div>
          <span className="text-xl font-medium tracking-tighter text-white uppercase">dee</span>
          <span className="block text-[9px] font-medium text-[#B294D6] uppercase tracking-widest -mt-0.5">Admin Panel</span>
        </div>
      </Link>

      {/* Admin badge */}
      <div className="px-4 py-3 border-b border-white/5">
        <div className="flex items-center gap-3 p-3 bg-white/5 rounded-xl">
          <div className="w-9 h-9 rounded-full bg-[#B294D6] flex items-center justify-center text-white text-xs font-medium flex-shrink-0">
            {user?.name?.slice(0, 2).toUpperCase()}
          </div>
          <div className="min-w-0">
            <p className="text-xs font-medium text-white truncate">{user?.name}</p>
            <span className="inline-flex items-center gap-1 text-[9px] font-medium text-[#B294D6]">
              <Shield size={9}/> Administrator
            </span>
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
                ? 'bg-[#B294D6]/20 text-[#B294D6]'
                : 'text-white/50 hover:bg-white/5 hover:text-white'
            }`}
          >
            {active === id && <span className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-5 bg-[#B294D6] rounded-r-full" />}
            <Icon size={16} className={active === id ? 'text-[#B294D6]' : ''} />
            <span className="flex-1 text-left">{label}</span>
            {badge > 0 && (
              <span className="px-1.5 py-0.5 bg-rose-500 text-white text-[9px] font-medium rounded-full">{badge}</span>
            )}
          </button>
        ))}
      </nav>

      {/* Logout */}
      <div className="px-3 pb-5">
        <button
          onClick={onLogout}
          className="w-full flex items-center justify-center gap-2 py-2.5 text-white/40 rounded-xl text-sm font-medium hover:bg-white/5 hover:text-red-400 transition-all"
        >
          <LogOut size={15} /> ออกจากระบบ
        </button>
      </div>
    </aside>
  );
};

// ── Overview View ───────────────────────────────────────────────
const OverviewView = () => {
  const [stats, setStats] = useState(null);
  const [pending, setPending] = useState([]);
  const [dailyStats, setDailyStats] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      fetch(`${API_BASE}/admin/stats`, { headers: authH() }).then(r => r.json()),
      fetch(`${API_BASE}/admin/properties/pending`, { headers: authH() }).then(r => r.json()),
      fetch(`${API_BASE}/admin/stats/daily`, { headers: authH() }).then(r => r.json()),
    ])
      .then(([statsData, pendingData, dailyData]) => {
        setStats(statsData);
        setPending(pendingData);
        setDailyStats(dailyData);
      })
      .catch(err => console.error('OverviewView fetch error:', err))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return (
    <div className="flex items-center justify-center py-20">
      <div className="animate-spin w-8 h-8 border-3 border-[#B294D6] border-t-transparent rounded-full"></div>
    </div>
  );

  const pendingCount = stats?.propertiesByStatus?.find(s => s.status === 'PENDING')?.count || 0;

  return (
    <div className="flex flex-col gap-6">
      <div className="animate-fade-in-up">
        <h1 className="text-2xl font-medium text-zinc-900">Admin Dashboard</h1>
        <p className="text-sm text-zinc-400 mt-1">ภาพรวมระบบ Udee ทั้งหมด</p>
      </div>

      <div className="grid grid-cols-2 xl:grid-cols-4 gap-4">
        <StatCard icon={Users}       label="สมาชิกทั้งหมด"  value={stats?.totalUsers?.toLocaleString() || 0}      color="bg-[#B294D6]"   delay="0.05s" />
        <StatCard icon={Edit3}       label="ประกาศทั้งหมด"  value={stats?.totalProperties?.toLocaleString() || 0} color="bg-blue-400"    delay="0.1s" />
        <StatCard icon={AlertCircle} label="รออนุมัติ"      value={pendingCount}                                   color="bg-amber-400"   delay="0.15s" />
        <StatCard icon={Eye}         label="ยอดชมรวม"       value={stats?.totalViews?.toLocaleString() || 0}       color="bg-emerald-500" delay="0.2s" />
      </div>

      {/* Chart */}
      <div className="bg-white rounded-2xl border border-zinc-100 shadow-sm p-5 animate-fade-in-up" style={{ animationDelay: '0.25s' }}>
        <div className="flex items-center justify-between mb-4">
          <h2 className="font-medium text-zinc-900 text-sm flex items-center gap-2"><TrendingUp size={16} className="text-[#B294D6]" /> ประกาศใหม่รายวัน (7 วันล่าสุด)</h2>
        </div>
        <div className="flex items-end gap-2 h-32">
          {(() => {
            const maxCount = Math.max(...dailyStats.map(d => d.count), 1);
            return dailyStats.map((d, i) => (
              <div key={i} className="flex-1 flex flex-col items-center gap-1.5">
                <p className="text-[9px] text-zinc-400 font-medium">{d.count}</p>
                <div
                  className="w-full rounded-t-lg bg-[#B294D6]/20 hover:bg-[#B294D6] transition-all duration-500 cursor-default"
                  style={{ height: `${(d.count / maxCount) * 100}%`, minHeight: d.count > 0 ? '4px' : '0', transitionDelay: `${i * 60}ms` }}
                ></div>
                <span className="text-[9px] text-zinc-400 font-medium">{d.day}</span>
              </div>
            ));
          })()}
        </div>
      </div>

      {/* Pending quick list */}
      <div className="bg-white rounded-2xl border border-zinc-100 shadow-sm animate-fade-in-up" style={{ animationDelay: '0.3s' }}>
        <div className="flex items-center justify-between px-5 py-4 border-b border-zinc-50">
          <h2 className="font-medium text-zinc-900 text-sm flex items-center gap-2">
            <AlertCircle size={14} className="text-amber-400" /> รออนุมัติล่าสุด
          </h2>
          <span className="text-xs font-medium text-amber-500 bg-amber-50 border border-amber-100 px-2 py-0.5 rounded-full">{pending.length} รายการ</span>
        </div>
        <div className="divide-y divide-zinc-50">
          {pending.slice(0, 3).map(l => (
            <div key={l.id} className="flex items-center gap-4 px-5 py-3">
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-zinc-800 truncate">{l.title}</p>
                <p className="text-[10px] text-zinc-400 mt-0.5">{l.owner?.email} · {new Date(l.createdAt).toLocaleDateString('th-TH')}</p>
              </div>
              <div className="flex gap-2 flex-shrink-0">
                <button className="flex items-center gap-1 px-3 py-1.5 bg-emerald-50 text-emerald-600 border border-emerald-100 rounded-lg text-xs font-medium hover:bg-emerald-100 transition-all">
                  <CheckCircle size={12}/> อนุมัติ
                </button>
                <button className="flex items-center gap-1 px-3 py-1.5 bg-red-50 text-red-500 border border-red-100 rounded-lg text-xs font-medium hover:bg-red-100 transition-all">
                  <XCircle size={12}/> ปฏิเสธ
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

// ── Approval View ───────────────────────────────────────────────
const ApprovalView = () => {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`${API_BASE}/admin/properties/pending`, { headers: authH() })
      .then(r => r.json())
      .then(setItems)
      .catch(err => console.error('ApprovalView fetch error:', err))
      .finally(() => setLoading(false));
  }, []);

  const approve = async (id) => {
    try {
      await fetch(`${API_BASE}/admin/properties/${id}/approve`, { method: 'PATCH', headers: { 'Content-Type': 'application/json', ...authH() }, body: '{}' });
      setItems(prev => prev.filter(i => i.id !== id));
    } catch (err) { console.error('Approve error:', err); }
  };

  const reject = async (id) => {
    try {
      await fetch(`${API_BASE}/admin/properties/${id}/reject`, { method: 'PATCH', headers: { 'Content-Type': 'application/json', ...authH() }, body: '{}' });
      setItems(prev => prev.filter(i => i.id !== id));
    } catch (err) { console.error('Reject error:', err); }
  };

  if (loading) return (
    <div className="flex items-center justify-center py-20">
      <div className="animate-spin w-8 h-8 border-3 border-[#B294D6] border-t-transparent rounded-full"></div>
    </div>
  );

  return (
    <div className="flex flex-col gap-5">
      <div className="animate-fade-in-up">
        <h1 className="text-2xl font-medium text-zinc-900">รออนุมัติ</h1>
        <p className="text-sm text-zinc-400 mt-1">{items.length} ประกาศรอการตรวจสอบ</p>
      </div>
      <div className="flex flex-col gap-3">
        {items.length === 0 && (
          <div className="bg-white rounded-2xl border border-zinc-100 p-12 text-center">
            <CheckCircle size={40} className="text-emerald-300 mx-auto mb-3" strokeWidth={1} />
            <p className="text-sm font-medium text-zinc-400">ไม่มีประกาศรอตรวจสอบแล้ว</p>
          </div>
        )}
        {items.map((l, i) => (
          <div key={l.id} className="bg-white rounded-2xl border border-zinc-100 shadow-sm p-5 animate-fade-in-up" style={{ animationDelay: `${0.1 + i * 0.05}s` }}>
            <div className="flex items-start gap-4">
              <div className="w-14 h-14 rounded-xl bg-zinc-100 flex items-center justify-center flex-shrink-0 text-zinc-300">
                <Home size={22} strokeWidth={1} />
              </div>
              <div className="flex-1 min-w-0">
                <p className="font-medium text-zinc-900">{l.title}</p>
                <div className="flex items-center gap-3 mt-1 flex-wrap">
                  <span className="text-[10px] text-zinc-500 bg-zinc-50 px-2 py-0.5 rounded-full border border-zinc-100">{l.type}</span>
                  <span className="text-xs font-medium text-zinc-800">฿ {Number(l.price).toLocaleString()}</span>
                  <span className="text-[10px] text-zinc-400">{l.owner?.email}</span>
                </div>
                <p className="text-[10px] text-zinc-400 mt-1">{new Date(l.createdAt).toLocaleDateString('th-TH')}</p>
              </div>
              <div className="flex gap-2 flex-shrink-0">
                <button onClick={() => approve(l.id)} className="flex items-center gap-1.5 px-4 py-2 bg-emerald-500 text-white rounded-xl text-xs font-medium hover:bg-emerald-600 transition-all active:scale-95">
                  <CheckCircle size={14}/> อนุมัติ
                </button>
                <button onClick={() => reject(l.id)} className="flex items-center gap-1.5 px-4 py-2 bg-red-50 text-red-500 border border-red-100 rounded-xl text-xs font-medium hover:bg-red-100 transition-all active:scale-95">
                  <XCircle size={14}/> ปฏิเสธ
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

// ── All Listings View ───────────────────────────────────────────
const AllListingsView = () => {
  const [listings, setListings] = useState([]);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`${API_BASE}/admin/properties`, { headers: authH() })
      .then(r => r.json())
      .then(setListings)
      .catch(err => console.error('AllListingsView fetch error:', err))
      .finally(() => setLoading(false));
  }, []);

  const statusMap = { AVAILABLE: 'active', SOLD: 'inactive', RENTED: 'inactive', PENDING: 'pending' };

  const filtered = listings.filter(l =>
    l.title.toLowerCase().includes(search.toLowerCase()) || l.owner?.email?.toLowerCase().includes(search.toLowerCase())
  );

  if (loading) return (
    <div className="flex items-center justify-center py-20">
      <div className="animate-spin w-8 h-8 border-3 border-[#B294D6] border-t-transparent rounded-full"></div>
    </div>
  );

  return (
    <div className="flex flex-col gap-5">
      <div className="animate-fade-in-up">
        <h1 className="text-2xl font-medium text-zinc-900">ประกาศทั้งหมด</h1>
        <p className="text-sm text-zinc-400 mt-1">{listings.length} ประกาศในระบบ</p>
      </div>
      <div className="relative animate-fade-in-up" style={{ animationDelay: '0.05s' }}>
        <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-zinc-400 pointer-events-none" />
        <input
          value={search}
          onChange={e => setSearch(e.target.value)}
          placeholder="ค้นหาชื่อประกาศ หรืออีเมลเจ้าของ..."
          className="w-full pl-10 pr-4 py-3 bg-white border border-zinc-200 rounded-xl text-sm outline-none focus:border-[#B294D6] focus:ring-4 focus:ring-[#B294D6]/10 transition-all"
        />
      </div>
      <div className="bg-white rounded-2xl border border-zinc-100 shadow-sm overflow-hidden animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
        <table className="w-full">
          <thead>
            <tr className="border-b border-zinc-50 bg-zinc-50/50">
              {['ชื่อประกาศ','เจ้าของ','ประเภท','ราคา','ยอดชม','สถานะ','จัดการ'].map(h => (
                <th key={h} className="text-left text-[10px] font-medium text-zinc-400 uppercase tracking-wider px-4 py-3">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-zinc-50">
            {filtered.map(l => (
              <tr key={l.id} className="hover:bg-zinc-50/50 transition-colors group">
                <td className="px-4 py-3.5 text-sm font-medium text-zinc-800 max-w-[180px]">
                  <p className="truncate">{l.title}</p>
                </td>
                <td className="px-4 py-3.5 text-xs text-zinc-500 max-w-[120px] truncate">{l.owner?.email}</td>
                <td className="px-4 py-3.5">
                  <span className="text-[10px] font-medium text-zinc-600 bg-zinc-50 border border-zinc-100 px-2 py-0.5 rounded-full">{l.type}</span>
                </td>
                <td className="px-4 py-3.5 text-xs font-medium text-zinc-800">฿{Number(l.price).toLocaleString()}</td>
                <td className="px-4 py-3.5">
                  <span className="text-xs text-zinc-500 flex items-center gap-1"><Eye size={11} className="text-zinc-400"/>{l.views}</span>
                </td>
                <td className="px-4 py-3.5"><StatusBadge status={statusMap[l.status] || 'inactive'} /></td>
                <td className="px-4 py-3.5">
                  <button className="w-7 h-7 rounded-lg bg-red-50 border border-red-100 flex items-center justify-center text-red-400 hover:bg-red-100 transition-all opacity-0 group-hover:opacity-100">
                    <Trash2 size={12} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {filtered.length === 0 && (
          <div className="text-center py-12 text-sm text-zinc-400 font-medium">ไม่พบประกาศที่ค้นหา</div>
        )}
      </div>
    </div>
  );
};

// ── Users View ──────────────────────────────────────────────────
const UsersView = () => {
  const [users, setUsers] = useState([]);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`${API_BASE}/admin/users`, { headers: authH() })
      .then(r => r.json())
      .then(setUsers)
      .catch(err => console.error('UsersView fetch error:', err))
      .finally(() => setLoading(false));
  }, []);

  const toggleSuspend = async (id) => {
    try {
      const res = await fetch(`${API_BASE}/admin/users/${id}/suspend`, { method: 'PATCH', headers: { 'Content-Type': 'application/json', ...authH() }, body: '{}' });
      const result = await res.json();
      setUsers(prev => prev.map(u =>
        u.id === id ? { ...u, suspended: result.user.suspended } : u
      ));
    } catch (err) { console.error('Suspend error:', err); }
  };

  const filtered = users.filter(u =>
    u.name.toLowerCase().includes(search.toLowerCase()) || u.email.toLowerCase().includes(search.toLowerCase())
  );

  if (loading) return (
    <div className="flex items-center justify-center py-20">
      <div className="animate-spin w-8 h-8 border-3 border-[#B294D6] border-t-transparent rounded-full"></div>
    </div>
  );

  return (
    <div className="flex flex-col gap-5">
      <div className="animate-fade-in-up">
        <h1 className="text-2xl font-medium text-zinc-900">สมาชิกทั้งหมด</h1>
        <p className="text-sm text-zinc-400 mt-1">{users.length} บัญชีในระบบ</p>
      </div>
      <div className="relative animate-fade-in-up" style={{ animationDelay: '0.05s' }}>
        <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-zinc-400 pointer-events-none" />
        <input
          value={search}
          onChange={e => setSearch(e.target.value)}
          placeholder="ค้นหาชื่อ หรืออีเมล..."
          className="w-full pl-10 pr-4 py-3 bg-white border border-zinc-200 rounded-xl text-sm outline-none focus:border-[#B294D6] focus:ring-4 focus:ring-[#B294D6]/10 transition-all"
        />
      </div>
      <div className="flex flex-col gap-3">
        {filtered.map((u, i) => (
          <div key={u.id} className="bg-white rounded-2xl border border-zinc-100 shadow-sm p-4 flex items-center gap-4 animate-fade-in-up" style={{ animationDelay: `${0.05 + i * 0.04}s` }}>
            <div className="w-11 h-11 rounded-full bg-[#B294D6]/15 flex items-center justify-center text-[#643A97] text-sm font-medium flex-shrink-0">
              {u.name.slice(0, 2)}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-zinc-800">{u.name}</p>
              <p className="text-xs text-zinc-400">{u.email}</p>
            </div>
            <div className="text-center flex-shrink-0 hidden sm:block">
              <p className="text-sm font-medium text-zinc-900">{u._count?.properties || 0}</p>
              <p className="text-[10px] text-zinc-400">ประกาศ</p>
            </div>
            <div className="text-center flex-shrink-0 hidden md:block">
              <p className="text-xs text-zinc-500">{new Date(u.createdAt).toLocaleDateString('th-TH')}</p>
              <p className="text-[10px] text-zinc-400">วันที่สมัคร</p>
            </div>
            <div className="flex-shrink-0 flex items-center gap-2">
              <StatusBadge status={u.suspended ? 'suspended' : 'active'} />
              <button
                onClick={() => toggleSuspend(u.id)}
                className={`px-2.5 py-1 rounded-lg border text-[10px] font-medium transition-all ${
                  u.suspended
                    ? 'bg-emerald-50 border-emerald-100 text-emerald-600 hover:bg-emerald-100'
                    : 'bg-red-50 border-red-100 text-red-400 hover:bg-red-100'
                }`}
              >
                {u.suspended ? 'ปลดแบน' : 'ระงับ'}
              </button>
            </div>
          </div>
        ))}
        {filtered.length === 0 && (
          <div className="bg-white rounded-2xl border border-zinc-100 p-12 text-center text-sm text-zinc-400 font-medium">
            ไม่พบสมาชิกที่ค้นหา
          </div>
        )}
      </div>
    </div>
  );
};

// ── Main Component ─────────────────────────────────────────────
const AdminDashboard = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [activeView, setActiveView] = useState('overview');
  const [pendingCount, setPendingCount] = useState(0);

  useEffect(() => {
    fetch(`${API_BASE}/admin/properties/pending`, { headers: authH() })
      .then(r => r.json())
      .then(data => setPendingCount(data.length))
      .catch(() => {});
  }, []);

  const handleLogout = () => { logout(); navigate('/'); };

  const renderView = () => {
    switch (activeView) {
      case 'overview': return <OverviewView />;
      case 'approval': return <ApprovalView />;
      case 'listings': return <AllListingsView />;
      case 'users':    return <UsersView />;
      default:         return <OverviewView />;
    }
  };

  const viewTitles = { overview: 'ภาพรวม', approval: 'รออนุมัติ', listings: 'ประกาศทั้งหมด', users: 'จัดการสมาชิก' };

  return (
    <div className="min-h-screen flex bg-[#f7f7f9] font-['Prompt']">
      <AdminSidebar active={activeView} setActive={setActiveView} user={user} onLogout={handleLogout} pendingCount={pendingCount} />
      <div className="flex-1 flex flex-col min-h-screen">
        {/* Topbar */}
        <header className="h-14 bg-white border-b border-zinc-100 flex items-center justify-between px-8 flex-shrink-0 sticky top-0 z-10">
          <div className="flex items-center gap-3">
            <p className="text-sm font-medium text-zinc-800">{viewTitles[activeView]}</p>
            {activeView === 'approval' && pendingCount > 0 && (
              <span className="px-2 py-0.5 bg-amber-100 text-amber-600 text-[10px] font-medium rounded-full border border-amber-200">{pendingCount} รายการ</span>
            )}
          </div>
          <div className="flex items-center gap-2">
            <span className="flex items-center gap-1.5 text-[10px] font-medium text-[#B294D6] bg-[#B294D6]/10 border border-[#B294D6]/20 px-3 py-1.5 rounded-full">
              <Shield size={10} /> Administrator
            </span>
            <div className="w-8 h-8 rounded-full bg-[#B294D6] flex items-center justify-center text-white text-xs font-medium shadow-sm">
              {user?.name?.slice(0, 2).toUpperCase()}
            </div>
          </div>
        </header>
        <main className="flex-1 overflow-y-auto">
          <div className="max-w-5xl mx-auto px-8 py-8">
            {renderView()}
          </div>
        </main>
      </div>
    </div>
  );
};

export default AdminDashboard;
