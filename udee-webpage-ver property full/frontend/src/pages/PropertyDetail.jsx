import { useEffect, useMemo, useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import {
  ArrowLeft, Heart, Share2, MapPin, Bed, Bath,
  Maximize2, Phone, MessageCircle, ChevronLeft, ChevronRight,
  Eye, Calendar, Shield, Home
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:3000/api';
const API_ORIGIN = API_BASE.replace(/\/api\/?$/, '');
const authH = () => ({ 'x-user-id': localStorage.getItem('userId') || '1' });
const DEFAULT_IMAGE = 'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&q=80&w=1200';

const toAssetUrl = (path) => {
  if (!path) return DEFAULT_IMAGE;
  if (path.startsWith('http://') || path.startsWith('https://')) return path;
  return `${API_ORIGIN}${path}`;
};

function PropertyDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();

  const [property, setProperty] = useState(null);
  const [related, setRelated] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const [liked, setLiked] = useState(false);
  const [imgIdx, setImgIdx] = useState(0);
  const [imgFading, setImgFading] = useState(false);
  const [showContact, setShowContact] = useState(false);
  const [inquiryMessage, setInquiryMessage] = useState('สนใจประกาศนี้ รบกวนติดต่อกลับด้วยครับ');
  const [inquiryLoading, setInquiryLoading] = useState(false);
  const [inquiryFeedback, setInquiryFeedback] = useState('');

  useEffect(() => {
    const load = async () => {
      try {
        setLoading(true);
        setError('');

        const detailRes = await fetch(`${API_BASE}/properties/${id}`, { headers: authH() });
        if (!detailRes.ok) throw new Error('ไม่พบประกาศนี้');
        const detail = await detailRes.json();
        setProperty(detail);
        setLiked(Boolean(detail.isFavorited));

        const relRes = await fetch(`${API_BASE}/properties?excludeId=${id}&city=${encodeURIComponent(detail.city)}&limit=3&sort=latest`, { headers: authH() });
        const rel = relRes.ok ? await relRes.json() : { items: [] };
        setRelated(rel.items || []);
      } catch (err) {
        setError(err.message || 'โหลดรายละเอียดประกาศไม่สำเร็จ');
      } finally {
        setLoading(false);
      }
    };

    load();
  }, [id]);

  const images = useMemo(() => {
    const list = (property?.images || []).map(toAssetUrl).filter(Boolean);
    return list.length > 0 ? list : [DEFAULT_IMAGE];
  }, [property]);

  const changeImg = (newIdx) => {
    setImgFading(true);
    setTimeout(() => {
      setImgIdx(newIdx);
      setImgFading(false);
    }, 180);
  };

  const prevImg = () => changeImg(imgIdx === 0 ? images.length - 1 : imgIdx - 1);
  const nextImg = () => changeImg(imgIdx === images.length - 1 ? 0 : imgIdx + 1);

  const toggleFavorite = async () => {
    if (!user) {
      navigate('/login');
      return;
    }
    try {
      const res = await fetch(`${API_BASE}/properties/${id}/favorite`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', ...authH() },
        body: JSON.stringify({}),
      });
      const result = await res.json();
      setLiked(Boolean(result.liked));
      setProperty((prev) => (prev ? { ...prev, favoritesCount: result.favoritesCount } : prev));
    } catch (err) {
      setInquiryFeedback(err.message || 'ไม่สามารถกดถูกใจได้');
    }
  };

  const submitInquiry = async () => {
    if (!user) {
      navigate('/login');
      return;
    }
    try {
      setInquiryLoading(true);
      setInquiryFeedback('');
      await fetch(`${API_BASE}/properties/${id}/inquiries`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', ...authH() },
        body: JSON.stringify({ message: inquiryMessage }),
      });
      setInquiryFeedback('ส่งข้อความสอบถามเรียบร้อยแล้ว');
      setInquiryMessage('');
    } catch (err) {
      setInquiryFeedback(err.message || 'ส่งข้อความไม่สำเร็จ');
    } finally {
      setInquiryLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#f7f7f9] pt-20 font-['Prompt']">
        <p className="text-zinc-400 text-sm">กำลังโหลดรายละเอียดประกาศ...</p>
      </div>
    );
  }

  if (error || !property) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-[#f7f7f9] font-['Prompt'] gap-4 pt-20">
        <Home size={48} className="text-zinc-300" strokeWidth={1} />
        <p className="text-lg font-medium text-zinc-500">{error || 'ไม่พบประกาศนี้'}</p>
        <Link to="/" className="px-5 py-2 bg-[#B294D6] text-white rounded-xl text-sm font-medium hover:bg-[#9a7bc0] transition-all">
          กลับหน้าหลัก
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#f7f7f9] font-['Prompt'] pt-20">
      <div className="max-w-7xl mx-auto px-6 py-4 animate-fade-in-up">
        <button
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 text-sm text-zinc-500 hover:text-zinc-900 transition-colors font-medium"
        >
          <ArrowLeft size={16} /> ย้อนกลับ
        </button>
      </div>

      <div className="max-w-7xl mx-auto px-6 pb-20 flex flex-col xl:flex-row gap-8">
        <div className="flex-1 min-w-0 flex flex-col gap-6">
          <div className="relative rounded-2xl xl:rounded-3xl overflow-hidden bg-zinc-100 aspect-[16/9] shadow-xl group">
            <img
              src={images[imgIdx]}
              alt={property.title}
              className={`w-full h-full object-cover transition-opacity duration-200 ${imgFading ? 'opacity-0' : 'opacity-100'}`}
            />

            <button
              onClick={prevImg}
              className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/80 backdrop-blur-sm flex items-center justify-center shadow-lg hover:bg-white transition-all opacity-0 group-hover:opacity-100"
            >
              <ChevronLeft size={20} className="text-zinc-700" />
            </button>
            <button
              onClick={nextImg}
              className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/80 backdrop-blur-sm flex items-center justify-center shadow-lg hover:bg-white transition-all opacity-0 group-hover:opacity-100"
            >
              <ChevronRight size={20} className="text-zinc-700" />
            </button>

            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-1.5">
              {images.map((_, i) => (
                <button
                  key={i}
                  onClick={() => changeImg(i)}
                  className={`w-2 h-2 rounded-full transition-all duration-300 ${i === imgIdx ? 'bg-white w-5' : 'bg-white/50'}`}
                />
              ))}
            </div>

            <div className="absolute top-4 right-4 flex gap-2">
              <button
                onClick={toggleFavorite}
                className="w-10 h-10 rounded-full bg-white/90 backdrop-blur-sm flex items-center justify-center shadow-lg hover:scale-110 transition-all"
              >
                <Heart size={18} className={liked ? 'fill-red-500 text-red-500' : 'text-zinc-600'} />
              </button>
              <button className="w-10 h-10 rounded-full bg-white/90 backdrop-blur-sm flex items-center justify-center shadow-lg hover:scale-110 transition-all">
                <Share2 size={18} className="text-zinc-600" />
              </button>
            </div>
          </div>

          <div className="flex gap-2 overflow-x-auto pb-1 animate-fade-in-up" style={{ animationDelay: '0.05s' }}>
            {images.map((img, i) => (
              <button
                key={`${img}-${i}`}
                onClick={() => changeImg(i)}
                className={`w-20 h-14 xl:w-24 xl:h-16 flex-shrink-0 rounded-xl overflow-hidden border-2 transition-all duration-200 ${i === imgIdx ? 'border-[#B294D6] shadow-md' : 'border-transparent opacity-60 hover:opacity-100'}`}
              >
                <img src={img} className="w-full h-full object-cover" />
              </button>
            ))}
          </div>

          <div className="bg-white rounded-2xl border border-zinc-100 shadow-sm p-6 animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
            <h1 className="text-2xl xl:text-3xl font-medium text-zinc-900 leading-tight mb-2">{property.title}</h1>
            <p className="flex items-center gap-2 text-zinc-500 font-medium mb-5">
              <MapPin size={15} className="text-[#B294D6] flex-shrink-0" />
              {property.address}, {property.city}, {property.province}
            </p>

            <div className="flex flex-wrap gap-4 py-4 border-y border-zinc-50 mb-5">
              {[
                { icon: Bed, label: 'ห้องนอน', value: `${property.bedrooms ?? '-'} ห้อง` },
                { icon: Bath, label: 'ห้องน้ำ', value: `${property.bathrooms ?? '-'} ห้อง` },
                { icon: Maximize2, label: 'พื้นที่', value: `${property.area ?? '-'} ตร.ม.` },
                { icon: Home, label: 'ประเภท', value: property.type },
              ].map(({ icon: Icon, label, value }) => (
                <div key={label} className="flex items-center gap-3 bg-zinc-50 rounded-xl px-4 py-2.5">
                  <Icon size={16} className="text-[#B294D6]" />
                  <div>
                    <p className="text-[10px] text-zinc-400 font-medium uppercase tracking-wider">{label}</p>
                    <p className="text-sm font-medium text-zinc-800">{value}</p>
                  </div>
                </div>
              ))}
            </div>

            <h2 className="text-sm font-medium text-zinc-800 mb-2">รายละเอียด</h2>
            <p className="text-sm text-zinc-500 leading-relaxed font-medium">{property.description}</p>
          </div>

          <div className="animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
            <h2 className="text-lg font-medium text-zinc-900 mb-4">ประกาศที่คล้ายกัน</h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {related.map((item) => (
                <Link
                  key={item.id}
                  to={`/property/${item.id}`}
                  className="group bg-white rounded-2xl border border-zinc-100 shadow-sm hover:shadow-md overflow-hidden transition-all hover:-translate-y-1 duration-300"
                >
                  <div className="h-36 overflow-hidden">
                    <img src={toAssetUrl(item.images?.[0])} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                  </div>
                  <div className="p-3">
                    <p className="text-sm font-medium text-zinc-800 line-clamp-1 group-hover:text-[#B294D6] transition-colors">{item.title}</p>
                    <p className="text-xs text-zinc-400 mt-0.5">{item.city}, {item.province}</p>
                    <p className="text-sm font-medium text-zinc-900 mt-1">฿{Number(item.price || 0).toLocaleString('th-TH')}</p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>

        <div className="w-full xl:w-80 flex-shrink-0">
          <div className="sticky top-24 flex flex-col gap-4">
            <div className="bg-white rounded-2xl border border-zinc-100 shadow-sm p-6 animate-fade-in-up" style={{ animationDelay: '0.12s' }}>
              <div className="flex items-baseline gap-1 mb-1">
                <span className="text-3xl font-medium text-zinc-900">฿{Number(property.price || 0).toLocaleString('th-TH')}</span>
              </div>
              <p className="text-xs text-zinc-400 mb-5">{property.status} · {property.type}</p>

              <div className="flex flex-col gap-2 text-xs text-zinc-500 mb-5">
                <div className="flex items-center justify-between">
                  <span className="flex items-center gap-1.5"><Eye size={12}/> ยอดเข้าชม</span>
                  <span className="font-medium text-zinc-800">{property.views || 0} ครั้ง</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="flex items-center gap-1.5"><Calendar size={12}/> ลงประกาศ</span>
                  <span className="font-medium text-zinc-800">{new Date(property.createdAt).toLocaleDateString('th-TH')}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="flex items-center gap-1.5"><Heart size={12}/> คนถูกใจ</span>
                  <span className="font-medium text-zinc-800">{property.favoritesCount || 0}</span>
                </div>
              </div>

              <button
                onClick={() => setShowContact((c) => !c)}
                className="w-full py-3 bg-[#B294D6] text-white rounded-xl font-medium text-sm hover:bg-[#9a7bc0] transition-all active:scale-95 shadow-lg shadow-[#B294D6]/30 mb-2"
              >
                {showContact ? 'ซ่อนเบอร์โทร' : 'แสดงเบอร์โทร'}
              </button>

              <textarea
                value={inquiryMessage}
                onChange={(e) => setInquiryMessage(e.target.value)}
                rows={3}
                className="w-full p-3 mb-2 border border-zinc-200 rounded-xl text-sm outline-none focus:border-[#B294D6]"
                placeholder="พิมพ์ข้อความสอบถาม..."
              />
              <button
                onClick={submitInquiry}
                disabled={inquiryLoading}
                className="w-full py-3 border border-zinc-200 text-zinc-700 rounded-xl font-medium text-sm hover:border-zinc-900 hover:bg-zinc-900 hover:text-white transition-all active:scale-95 flex items-center justify-center gap-2 disabled:opacity-60"
              >
                <MessageCircle size={15} /> {inquiryLoading ? 'กำลังส่ง...' : 'ส่งข้อความ'}
              </button>
              {inquiryFeedback && (
                <p className="mt-2 text-xs text-zinc-500">{inquiryFeedback}</p>
              )}
            </div>

            {showContact && (
              <div className="bg-white rounded-2xl border border-zinc-100 shadow-sm p-5 animate-fade-in-up">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-11 h-11 rounded-full bg-[#B294D6]/15 flex items-center justify-center text-[#643A97] font-medium text-sm">
                    {(property.owner?.name || 'NA').slice(0, 2)}
                  </div>
                  <div>
                    <div className="flex items-center gap-1.5">
                      <p className="text-sm font-medium text-zinc-800">{property.owner?.name || 'ไม่ระบุ'}</p>
                      <Shield size={12} className="text-[#B294D6]" />
                    </div>
                    <p className="text-[10px] text-zinc-400">เจ้าของประกาศ</p>
                  </div>
                </div>
                <a
                  href={`tel:${property.owner?.phone || ''}`}
                  className="flex items-center gap-2 w-full py-2.5 px-4 bg-emerald-50 border border-emerald-100 text-emerald-700 rounded-xl text-sm font-medium hover:bg-emerald-100 transition-all"
                >
                  <Phone size={14} /> {property.owner?.phone || 'ไม่มีเบอร์โทร'}
                </a>
              </div>
            )}

            {!user && (
              <div className="bg-[#B294D6]/5 border border-[#B294D6]/20 rounded-2xl p-4 text-center animate-fade-in-up" style={{ animationDelay: '0.18s' }}>
                <p className="text-xs font-medium text-zinc-600 mb-2">เข้าสู่ระบบเพื่อบันทึกประกาศและติดต่อเจ้าของ</p>
                <Link
                  to="/login"
                  className="inline-block px-5 py-2 bg-[#B294D6] text-white rounded-xl text-xs font-medium hover:bg-[#9a7bc0] transition-all"
                >
                  เข้าสู่ระบบ
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default PropertyDetail;