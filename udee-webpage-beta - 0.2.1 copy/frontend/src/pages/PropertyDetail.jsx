import { useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import {
  ArrowLeft, Heart, Share2, Star, MapPin, Bed, Bath,
  Maximize2, Phone, MessageCircle, ChevronLeft, ChevronRight,
  CheckCircle, Eye, Calendar, Shield, Home
} from 'lucide-react';
import exploreHouses from '../data/db.js';
import { useAuth } from '../context/AuthContext';

const mockExtras = {
  type: 'คอนโด',
  listingType: 'เช่า',
  floor: 12,
  totalFloors: 25,
  parking: 1,
  furnished: 'เฟอร์นิเจอร์ครบ',
  views: 342,
  listedAt: '12 มี.ค. 2026',
  owner: { name: 'สมชาย มั่นคง', phone: '081-234-5678', line: '@somchai', verified: true },
  amenities: ['สระว่ายน้ำ', 'ฟิตเนส', 'รักษาความปลอดภัย 24 ชม.', 'ที่จอดรถ', 'ลิฟต์', 'CCTV', 'ร้านสะดวกซื้อ', 'ซักรีด'],
  description: 'ห้องพักสภาพดี แต่งครบพร้อมอยู่ ชั้นสูง วิวสวย ใกล้ BTS เดินทางสะดวก ห้องสะอาด ไม่มีสัตว์เลี้ยง ไม่สูบบุหรี่ในห้อง ราคาพิเศษสำหรับสัญญา 1 ปีขึ้นไป',
  images: [
    'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&q=80&w=1200',
    'https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e?auto=format&fit=crop&q=80&w=1200',
    'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&q=80&w=1200',
    'https://images.unsplash.com/photo-1536376072261-38c75010e6c9?auto=format&fit=crop&q=80&w=1200',
  ],
};

function PropertyDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();

  const property = exploreHouses.find(h => String(h.id) === String(id));
  const [liked, setLiked] = useState(false);
  const [imgIdx, setImgIdx] = useState(0);
  const [imgFading, setImgFading] = useState(false);
  const [showContact, setShowContact] = useState(false);

  const images = mockExtras.images;

  const changeImg = (newIdx) => {
    setImgFading(true);
    setTimeout(() => { setImgIdx(newIdx); setImgFading(false); }, 220);
  };
  const prevImg = () => changeImg(imgIdx === 0 ? images.length - 1 : imgIdx - 1);
  const nextImg = () => changeImg(imgIdx === images.length - 1 ? 0 : imgIdx + 1);

  if (!property) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-[#f7f7f9] font-['Prompt'] gap-4">
        <Home size={48} className="text-zinc-300" strokeWidth={1} />
        <p className="text-lg font-medium text-zinc-500">ไม่พบประกาศนี้</p>
        <Link to="/" className="px-5 py-2 bg-[#B294D6] text-white rounded-xl text-sm font-medium hover:bg-[#9a7bc0] transition-all">
          กลับหน้าหลัก
        </Link>
      </div>
    );
  }

  const related = exploreHouses.filter(h => h.id !== property.id).slice(0, 3);

  return (
    <div className="min-h-screen bg-[#f7f7f9] font-['Prompt'] pt-20">

      {/* Back bar */}
      <div className="max-w-7xl mx-auto px-6 py-4 animate-fade-in-up">
        <button
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 text-sm text-zinc-500 hover:text-zinc-900 transition-colors font-medium"
        >
          <ArrowLeft size={16} /> ย้อนกลับ
        </button>
      </div>

      <div className="max-w-7xl mx-auto px-6 pb-20 flex flex-col xl:flex-row gap-8">

        {/* ── Left Column ── */}
        <div className="flex-1 min-w-0 flex flex-col gap-6">

          {/* Gallery */}
          <div className="relative rounded-2xl xl:rounded-3xl overflow-hidden bg-zinc-100 aspect-[16/9] shadow-xl group">
            <img
              src={images[imgIdx]}
              alt={property.title}
              className={`w-full h-full object-cover transition-opacity duration-200 ${imgFading ? 'opacity-0' : 'opacity-100'}`}
            />

            {/* Badge */}
            {property.badge && (
              <span className="absolute top-4 left-4 text-xs px-3 py-1.5 rounded-full bg-zinc-900 text-white font-medium uppercase tracking-wider">
                {property.badge}
              </span>
            )}

            {/* Arrow controls */}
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

            {/* Dots */}
            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-1.5">
              {images.map((_, i) => (
                <button
                  key={i}
                  onClick={() => changeImg(i)}
                  className={`w-2 h-2 rounded-full transition-all duration-300 ${i === imgIdx ? 'bg-white w-5' : 'bg-white/50'}`}
                />
              ))}
            </div>

            {/* Like + Share */}
            <div className="absolute top-4 right-4 flex gap-2">
              <button
                onClick={() => setLiked(l => !l)}
                className="w-10 h-10 rounded-full bg-white/90 backdrop-blur-sm flex items-center justify-center shadow-lg hover:scale-110 transition-all"
              >
                <Heart size={18} className={liked ? 'fill-red-500 text-red-500' : 'text-zinc-600'} />
              </button>
              <button className="w-10 h-10 rounded-full bg-white/90 backdrop-blur-sm flex items-center justify-center shadow-lg hover:scale-110 transition-all">
                <Share2 size={18} className="text-zinc-600" />
              </button>
            </div>
          </div>

          {/* Thumbnails */}
          <div className="flex gap-2 overflow-x-auto pb-1 animate-fade-in-up" style={{ animationDelay: '0.05s' }}>
            {images.map((img, i) => (
              <button
                key={i}
                onClick={() => changeImg(i)}
                className={`w-20 h-14 xl:w-24 xl:h-16 flex-shrink-0 rounded-xl overflow-hidden border-2 transition-all duration-200 ${i === imgIdx ? 'border-[#B294D6] shadow-md' : 'border-transparent opacity-60 hover:opacity-100'}`}
              >
                <img src={img} className="w-full h-full object-cover" />
              </button>
            ))}
          </div>

          {/* Title + Meta */}
          <div className="bg-white rounded-2xl border border-zinc-100 shadow-sm p-6 animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
            <div className="flex items-start justify-between gap-4 mb-3">
              <h1 className="text-2xl xl:text-3xl font-medium text-zinc-900 leading-tight">{property.title}</h1>
              {property.rating && (
                <div className="flex items-center gap-1.5 bg-[#B294D6]/10 px-3 py-1.5 rounded-xl flex-shrink-0">
                  <Star size={14} className="text-[#B294D6] fill-[#B294D6]" />
                  <span className="text-sm font-medium text-[#B294D6]">{property.rating}</span>
                </div>
              )}
            </div>

            <p className="flex items-center gap-2 text-zinc-500 font-medium mb-5">
              <MapPin size={15} className="text-[#B294D6] flex-shrink-0" />
              {property.location}
            </p>

            {/* Stats row */}
            <div className="flex flex-wrap gap-4 py-4 border-y border-zinc-50 mb-5">
              {[
                { icon: Bed, label: 'ห้องนอน', value: `${property.bed} ห้อง` },
                { icon: Bath, label: 'ห้องน้ำ', value: `${property.bath} ห้อง` },
                { icon: Maximize2, label: 'พื้นที่', value: `${property.area} ตร.ม.` },
                { icon: Home, label: 'ประเภท', value: mockExtras.type },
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

            {/* Description */}
            <div>
              <h2 className="text-sm font-medium text-zinc-800 mb-2">รายละเอียด</h2>
              <p className="text-sm text-zinc-500 leading-relaxed font-medium">{mockExtras.description}</p>
            </div>
          </div>

          {/* Amenities */}
          <div className="bg-white rounded-2xl border border-zinc-100 shadow-sm p-6 animate-fade-in-up" style={{ animationDelay: '0.15s' }}>
            <h2 className="text-sm font-medium text-zinc-800 mb-4">สิ่งอำนวยความสะดวก</h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-4 gap-2.5">
              {mockExtras.amenities.map(a => (
                <div key={a} className="flex items-center gap-2 text-sm text-zinc-600 font-medium">
                  <CheckCircle size={14} className="text-[#B294D6] flex-shrink-0" />
                  {a}
                </div>
              ))}
            </div>
          </div>

          {/* Related */}
          <div className="animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
            <h2 className="text-lg font-medium text-zinc-900 mb-4">ประกาศที่คล้ายกัน</h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {related.map(h => (
                <Link
                  key={h.id}
                  to={`/property/${h.id}`}
                  className="group bg-white rounded-2xl border border-zinc-100 shadow-sm hover:shadow-md overflow-hidden transition-all hover:-translate-y-1 duration-300"
                >
                  <div className="h-36 overflow-hidden">
                    <img src={h.image} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                  </div>
                  <div className="p-3">
                    <p className="text-sm font-medium text-zinc-800 line-clamp-1 group-hover:text-[#B294D6] transition-colors">{h.title}</p>
                    <p className="text-xs text-zinc-400 mt-0.5">{h.location}</p>
                    <p className="text-sm font-medium text-zinc-900 mt-1">฿{h.price}<span className="text-xs text-zinc-400 font-normal">/เดือน</span></p>
                  </div>
                </Link>
              ))}
            </div>
          </div>

          {/* TODO Backend note */}
          <div className="p-3 bg-amber-50 border border-amber-100 rounded-xl animate-fade-in-up" style={{ animationDelay: '0.25s' }}>
            <p className="text-[10px] font-medium text-amber-500 uppercase tracking-wider">TODO: Backend</p>
            <p className="text-xs text-amber-600 font-mono mt-0.5">GET /api/properties/:id · POST /api/properties/:id/favorite · POST /api/inquiries</p>
          </div>
        </div>

        {/* ── Right Sticky Column ── */}
        <div className="w-full xl:w-80 flex-shrink-0">
          <div className="sticky top-24 flex flex-col gap-4">

            {/* Price Card */}
            <div className="bg-white rounded-2xl border border-zinc-100 shadow-sm p-6 animate-fade-in-up" style={{ animationDelay: '0.12s' }}>
              <div className="flex items-baseline gap-1 mb-1">
                <span className="text-3xl font-medium text-zinc-900">฿{property.price}</span>
                <span className="text-sm text-zinc-400 font-medium">/เดือน</span>
              </div>
              <p className="text-xs text-zinc-400 mb-5">{mockExtras.listingType} · {mockExtras.type}</p>

              <div className="flex flex-col gap-2 text-xs text-zinc-500 mb-5">
                <div className="flex items-center justify-between">
                  <span className="flex items-center gap-1.5"><Eye size={12}/> ยอดเข้าชม</span>
                  <span className="font-medium text-zinc-800">{mockExtras.views} ครั้ง</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="flex items-center gap-1.5"><Calendar size={12}/> ลงประกาศ</span>
                  <span className="font-medium text-zinc-800">{mockExtras.listedAt}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="flex items-center gap-1.5"><Home size={12}/> ชั้น</span>
                  <span className="font-medium text-zinc-800">{mockExtras.floor}/{mockExtras.totalFloors}</span>
                </div>
              </div>

              <button
                onClick={() => setShowContact(c => !c)}
                className="w-full py-3 bg-[#B294D6] text-white rounded-xl font-medium text-sm hover:bg-[#9a7bc0] transition-all active:scale-95 shadow-lg shadow-[#B294D6]/30 mb-2"
              >
                {showContact ? 'ซ่อนเบอร์โทร' : 'แสดงเบอร์โทร'}
              </button>
              <button className="w-full py-3 border border-zinc-200 text-zinc-700 rounded-xl font-medium text-sm hover:border-zinc-900 hover:bg-zinc-900 hover:text-white transition-all active:scale-95 flex items-center justify-center gap-2">
                <MessageCircle size={15} /> ส่งข้อความ
              </button>
            </div>

            {/* Contact Card */}
            {showContact && (
              <div className="bg-white rounded-2xl border border-zinc-100 shadow-sm p-5 animate-fade-in-up">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-11 h-11 rounded-full bg-[#B294D6]/15 flex items-center justify-center text-[#643A97] font-medium text-sm">
                    {mockExtras.owner.name.slice(0, 2)}
                  </div>
                  <div>
                    <div className="flex items-center gap-1.5">
                      <p className="text-sm font-medium text-zinc-800">{mockExtras.owner.name}</p>
                      {mockExtras.owner.verified && <Shield size={12} className="text-[#B294D6]" />}
                    </div>
                    <p className="text-[10px] text-zinc-400">เจ้าของประกาศ</p>
                  </div>
                </div>
                <a
                  href={`tel:${mockExtras.owner.phone}`}
                  className="flex items-center gap-2 w-full py-2.5 px-4 bg-emerald-50 border border-emerald-100 text-emerald-700 rounded-xl text-sm font-medium hover:bg-emerald-100 transition-all mb-2"
                >
                  <Phone size={14} /> {mockExtras.owner.phone}
                </a>
                <div className="flex items-center gap-2 w-full py-2.5 px-4 bg-zinc-50 border border-zinc-100 text-zinc-600 rounded-xl text-sm font-medium">
                  <MessageCircle size={14} /> Line: {mockExtras.owner.line}
                </div>
              </div>
            )}

            {/* Login CTA */}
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
