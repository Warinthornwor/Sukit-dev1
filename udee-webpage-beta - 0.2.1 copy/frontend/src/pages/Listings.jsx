import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { Search, SlidersHorizontal, X, ChevronDown, LayoutGrid, List, MapPin } from 'lucide-react';
import PropertyCard from '../components/PropertyCard';
import exploreHouses from '../data/db.js';

const priceRanges = [
  { label: 'ทั้งหมด', min: 0, max: Infinity },
  { label: 'ไม่เกิน ฿5,000', min: 0, max: 5000 },
  { label: '฿5,000 - ฿8,000', min: 5000, max: 8000 },
  { label: '฿8,000 - ฿10,000', min: 8000, max: 10000 },
  { label: '฿10,000 ขึ้นไป', min: 10000, max: Infinity },
];

const sortOptions = [
  { label: 'แนะนำ', value: 'recommended' },
  { label: 'ราคาต่ำ → สูง', value: 'price-asc' },
  { label: 'ราคาสูง → ต่ำ', value: 'price-desc' },
  { label: 'คะแนนสูงสุด', value: 'rating' },
];

const parsePrice = (priceStr) => {
  return parseInt(priceStr.replace(/,/g, ''), 10) || 0;
};

const Listings = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedPrice, setSelectedPrice] = useState(0);
  const [sortBy, setSortBy] = useState('recommended');
  const [showFilters, setShowFilters] = useState(false);

  const filtered = useMemo(() => {
    let result = [...exploreHouses];

    // Search
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      result = result.filter(h =>
        h.title.toLowerCase().includes(q) || h.location.toLowerCase().includes(q)
      );
    }

    // Price filter
    const range = priceRanges[selectedPrice];
    if (range) {
      result = result.filter(h => {
        const p = parsePrice(h.price);
        return p >= range.min && p <= range.max;
      });
    }

    // Sort
    switch (sortBy) {
      case 'price-asc':
        result.sort((a, b) => parsePrice(a.price) - parsePrice(b.price));
        break;
      case 'price-desc':
        result.sort((a, b) => parsePrice(b.price) - parsePrice(a.price));
        break;
      case 'rating':
        result.sort((a, b) => (b.rating || 0) - (a.rating || 0));
        break;
      default:
        break;
    }

    return result;
  }, [searchQuery, selectedPrice, sortBy]);

  return (
    <div className="min-h-screen bg-[#f7f7f9] font-['Prompt'] pt-20">
      {/* Header */}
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

          {/* Search + Filter Bar */}
          <div className="flex flex-col sm:flex-row gap-3 mt-6 animate-fade-in-up" style={{ animationDelay: '0.05s' }}>
            {/* Search */}
            <div className="flex-1 relative">
              <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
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

            {/* Filter toggle */}
            <button
              onClick={() => setShowFilters(!showFilters)}
              className={`flex items-center gap-2 px-5 py-3 border rounded-xl text-sm font-medium transition-all ${showFilters ? 'bg-[#B294D6] text-white border-[#B294D6]' : 'bg-white border-zinc-200 text-zinc-600 hover:border-zinc-300'}`}
            >
              <SlidersHorizontal size={16} /> ตัวกรอง
            </button>
          </div>

          {/* Filter panel */}
          {showFilters && (
            <div className="mt-4 p-5 bg-zinc-50 rounded-2xl border border-zinc-100 animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
              <div className="flex flex-col sm:flex-row gap-6">
                {/* Price range */}
                <div className="flex-1">
                  <p className="text-xs font-medium text-zinc-500 mb-2">ช่วงราคา</p>
                  <div className="flex flex-wrap gap-2">
                    {priceRanges.map((range, i) => (
                      <button
                        key={i}
                        onClick={() => setSelectedPrice(i)}
                        className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${selectedPrice === i ? 'bg-[#B294D6] text-white' : 'bg-white border border-zinc-200 text-zinc-600 hover:border-zinc-300'}`}
                      >
                        {range.label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Sort */}
                <div>
                  <p className="text-xs font-medium text-zinc-500 mb-2">เรียงตาม</p>
                  <div className="flex flex-wrap gap-2">
                    {sortOptions.map(opt => (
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

      {/* Results */}
      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* Results count */}
        <div className="flex items-center justify-between mb-6 animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
          <p className="text-sm text-zinc-500">
            พบ <span className="font-medium text-zinc-800">{filtered.length}</span> ประกาศ
            {searchQuery && <span className="ml-1">สำหรับ "<span className="text-[#B294D6]">{searchQuery}</span>"</span>}
          </p>
        </div>

        {/* Grid */}
        {filtered.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filtered.map((house, i) => (
              <div key={house.id} className="animate-fade-in-up" style={{ animationDelay: `${0.05 * i}s` }}>
                <PropertyCard {...house} />
              </div>
            ))}
          </div>
        ) : (
          <div className="bg-white rounded-2xl border border-zinc-100 p-16 text-center animate-fade-in-up">
            <MapPin size={40} className="text-zinc-200 mx-auto mb-3" strokeWidth={1} />
            <p className="text-sm font-medium text-zinc-400">ไม่พบประกาศที่ตรงกับเงื่อนไข</p>
            <button
              onClick={() => { setSearchQuery(''); setSelectedPrice(0); setSortBy('recommended'); }}
              className="mt-3 px-4 py-2 bg-zinc-100 text-zinc-600 rounded-lg text-xs font-medium hover:bg-zinc-200 transition-all"
            >
              ล้างตัวกรอง
            </button>
          </div>
        )}
      </div>

      {/* TODO note */}
      <div className="max-w-7xl mx-auto px-6 pb-10">
        <div className="p-3 bg-amber-50 border border-amber-100 rounded-xl animate-fade-in-up">
          <p className="text-[10px] font-medium text-amber-500 uppercase tracking-wider">TODO: Backend</p>
          <p className="text-xs text-amber-600 font-mono mt-0.5">GET /api/listings?search=&priceMin=&priceMax=&sort=&page=&limit=</p>
        </div>
      </div>
    </div>
  );
};

export default Listings;
