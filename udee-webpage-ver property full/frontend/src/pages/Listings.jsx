import { useEffect, useMemo, useState } from 'react';
import { Search, SlidersHorizontal, X, MapPin, ChevronLeft, ChevronRight } from 'lucide-react';
import PropertyCard from '../components/PropertyCard';

const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:3000/api';
const API_ORIGIN = API_BASE.replace(/\/api\/?$/, '');
const authH = () => ({ 'x-user-id': localStorage.getItem('userId') || '1' });
const DEFAULT_IMAGE = 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&q=80&w=1200';

const priceRanges = [
  { label: 'ทั้งหมด', min: null, max: null },
  { label: 'ไม่เกิน ฿5,000', min: null, max: 5000 },
  { label: '฿5,000 - ฿8,000', min: 5000, max: 8000 },
  { label: '฿8,000 - ฿10,000', min: 8000, max: 10000 },
  { label: '฿10,000 ขึ้นไป', min: 10000, max: null },
];

const sortOptions = [
  { label: 'ล่าสุด', value: 'latest' },
  { label: 'ราคาต่ำ → สูง', value: 'priceAsc' },
  { label: 'ราคาสูง → ต่ำ', value: 'priceDesc' },
  { label: 'ยอดเข้าชมมากสุด', value: 'mostViewed' },
];

const toAssetUrl = (path) => {
  if (!path) return DEFAULT_IMAGE;
  if (path.startsWith('http://') || path.startsWith('https://')) return path;
  return `${API_ORIGIN}${path}`;
};

const mapPropertyCard = (property) => {
  const image = toAssetUrl(property.images?.[0]);
  return {
    id: property.id,
    title: property.title,
    location: `${property.city}, ${property.province}`,
    price: Number(property.price || 0).toLocaleString('th-TH'),
    badge: property.featured ? 'Featured' : property.status,
    bed: property.bedrooms,
    bath: property.bathrooms,
    area: property.area,
    image,
  };
};

const Listings = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedPrice, setSelectedPrice] = useState(0);
  const [sortBy, setSortBy] = useState('latest');
  const [showFilters, setShowFilters] = useState(false);
  const [page, setPage] = useState(1);

  const [properties, setProperties] = useState([]);
  const [pagination, setPagination] = useState({ page: 1, totalPages: 1, total: 0 });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const activeRange = priceRanges[selectedPrice];

  useEffect(() => {
    const timer = setTimeout(async () => {
      try {
        setLoading(true);
        setError('');

        const params = new URLSearchParams();
        if (searchQuery.trim()) params.set('search', searchQuery.trim());
        if (activeRange?.min !== null) params.set('minPrice', String(activeRange.min));
        if (activeRange?.max !== null) params.set('maxPrice', String(activeRange.max));
        params.set('sort', sortBy);
        params.set('page', String(page));
        params.set('limit', '12');

        const res = await fetch(`${API_BASE}/properties?${params.toString()}`, { headers: authH() });
        if (!res.ok) throw new Error('โหลดประกาศไม่สำเร็จ');
        const data = await res.json();
        setProperties(data.items || []);
        setPagination(data.pagination || { page: 1, totalPages: 1, total: 0 });
      } catch (err) {
        setError(err.message || 'โหลดประกาศไม่สำเร็จ');
      } finally {
        setLoading(false);
      }
    }, 350);

    return () => clearTimeout(timer);
  }, [searchQuery, activeRange?.min, activeRange?.max, sortBy, page]);

  useEffect(() => {
    setPage(1);
  }, [searchQuery, selectedPrice, sortBy]);

  const cards = useMemo(() => properties.map(mapPropertyCard), [properties]);

  return (
    <div className="min-h-screen bg-[#f7f7f9] font-['Prompt'] pt-20">
      <div className="bg-white border-b border-zinc-100">
        <div className="max-w-7xl mx-auto px-6 py-8">
          <div className="animate-fade-in-up">
            <div className="flex items-center gap-2 mb-2">
              <div className="w-10 h-[2px] bg-[#B294D6]"></div>
              <span className="text-xs font-medium uppercase tracking-[0.3em] text-[#B294D6]">All Properties</span>
            </div>
            <h1 className="text-3xl md:text-4xl font-medium tracking-tight text-zinc-900">ประกาศทั้งหมด</h1>
            <p className="text-zinc-400 mt-2 text-sm">ค้นพบอสังหาริมทรัพย์ที่ตรงใจคุณจากประกาศทั้งหมดในระบบ</p>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 mt-6 animate-fade-in-up" style={{ animationDelay: '0.05s' }}>
            <div className="flex-1 relative">
              <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="ค้นหาชื่อโครงการ หรือ ทำเล..."
                className="w-full pl-11 pr-10 py-3 bg-zinc-50 border border-zinc-200 rounded-xl text-sm outline-none focus:border-[#B294D6] focus:ring-4 focus:ring-[#B294D6]/10 transition-all placeholder:text-zinc-300 hover:border-zinc-300"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute right-3 top-1/2 -translate-y-1/2 w-6 h-6 rounded-full bg-zinc-200 flex items-center justify-center text-zinc-500 hover:bg-zinc-300 transition-colors"
                >
                  <X size={12} />
                </button>
              )}
            </div>

            <button
              onClick={() => setShowFilters((v) => !v)}
              className={`flex items-center gap-2 px-5 py-3 border rounded-xl text-sm font-medium transition-all ${showFilters ? 'bg-[#B294D6] text-white border-[#B294D6]' : 'bg-white border-zinc-200 text-zinc-600 hover:border-zinc-300'}`}
            >
              <SlidersHorizontal size={16} /> ตัวกรอง
            </button>
          </div>

          {showFilters && (
            <div className="mt-4 p-5 bg-zinc-50 rounded-2xl border border-zinc-100 animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
              <div className="flex flex-col sm:flex-row gap-6">
                <div className="flex-1">
                  <p className="text-xs font-medium text-zinc-500 mb-2">ช่วงราคา</p>
                  <div className="flex flex-wrap gap-2">
                    {priceRanges.map((range, index) => (
                      <button
                        key={range.label}
                        onClick={() => setSelectedPrice(index)}
                        className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${selectedPrice === index ? 'bg-[#B294D6] text-white' : 'bg-white border border-zinc-200 text-zinc-600 hover:border-zinc-300'}`}
                      >
                        {range.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <p className="text-xs font-medium text-zinc-500 mb-2">เรียงตาม</p>
                  <div className="flex flex-wrap gap-2">
                    {sortOptions.map((opt) => (
                      <button
                        key={opt.value}
                        onClick={() => setSortBy(opt.value)}
                        className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${sortBy === opt.value ? 'bg-[#B294D6] text-white' : 'bg-white border border-zinc-200 text-zinc-600 hover:border-zinc-300'}`}
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-8">
        <div className="flex items-center justify-between mb-6 animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
          <p className="text-sm text-zinc-500">
            พบ <span className="font-medium text-zinc-800">{pagination.total || 0}</span> ประกาศ
          </p>
        </div>

        {loading ? (
          <div className="bg-white rounded-2xl border border-zinc-100 p-16 text-center">
            <p className="text-sm font-medium text-zinc-400">กำลังโหลดประกาศ...</p>
          </div>
        ) : error ? (
          <div className="bg-white rounded-2xl border border-red-100 p-16 text-center">
            <p className="text-sm font-medium text-red-500">{error}</p>
          </div>
        ) : cards.length > 0 ? (
          <>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {cards.map((house, i) => (
                <div key={house.id} className="animate-fade-in-up" style={{ animationDelay: `${0.04 * i}s` }}>
                  <PropertyCard {...house} />
                </div>
              ))}
            </div>

            <div className="mt-8 flex items-center justify-center gap-3">
              <button
                onClick={() => setPage((p) => Math.max(1, p - 1))}
                disabled={page <= 1}
                className="inline-flex items-center gap-1 px-3 py-2 rounded-lg border border-zinc-200 bg-white text-sm disabled:opacity-50"
              >
                <ChevronLeft size={15} /> ก่อนหน้า
              </button>
              <span className="text-sm text-zinc-500">หน้า {pagination.page} / {pagination.totalPages || 1}</span>
              <button
                onClick={() => setPage((p) => Math.min(pagination.totalPages || 1, p + 1))}
                disabled={page >= (pagination.totalPages || 1)}
                className="inline-flex items-center gap-1 px-3 py-2 rounded-lg border border-zinc-200 bg-white text-sm disabled:opacity-50"
              >
                ถัดไป <ChevronRight size={15} />
              </button>
            </div>
          </>
        ) : (
          <div className="bg-white rounded-2xl border border-zinc-100 p-16 text-center animate-fade-in-up">
            <MapPin size={40} className="text-zinc-200 mx-auto mb-3" strokeWidth={1} />
            <p className="text-sm font-medium text-zinc-400">ไม่พบประกาศที่ตรงกับเงื่อนไข</p>
            <button
              onClick={() => {
                setSearchQuery('');
                setSelectedPrice(0);
                setSortBy('latest');
              }}
              className="mt-3 px-4 py-2 bg-zinc-100 text-zinc-600 rounded-lg text-xs font-medium hover:bg-zinc-200 transition-all"
            >
              ล้างตัวกรอง
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Listings;