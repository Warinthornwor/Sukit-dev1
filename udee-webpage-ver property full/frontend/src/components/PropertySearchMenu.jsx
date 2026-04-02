import React, { useState, useRef, useEffect } from 'react';
import { Search, ChevronDown, Train, SlidersHorizontal, ArrowLeft, X } from 'lucide-react';
import btsLogo from '../assets/logo/BTS.png';
import mrtLogo from '../assets/logo/mrt.png';
import arlLogo from '../assets/logo/arl.png';

// ── BTS / MRT / ARL logos as inline SVG ──────────────────────────────────────
const BTSLogo = () => (
  <img src={btsLogo} className='w-12 h-12 xl:w-14 xl:h-14' alt="BTS" />
);
const MRTLogo = () => (
  <img src={mrtLogo} className='w-12 h-12 xl:w-14 xl:h-14' alt="MRT" />
);
const ARLLogo = () => (
  <img src={arlLogo} className='w-12 h-12 xl:w-14 xl:h-14' alt="ARL" />
);
// ── Popup wrapper ─────────────────────────────────────────────────────────────
const Popup = ({ open, onClose, anchorRef, children }) => {
  const popupRef = useRef(null);

  useEffect(() => {
    if (!open) return;
    const handleClick = (e) => {
      if (
        popupRef.current && !popupRef.current.contains(e.target) &&
        anchorRef.current && !anchorRef.current.contains(e.target)
      ) onClose();
    };
    document.addEventListener('mousedown', handleClick);
    return () => document.removeEventListener('mousedown', handleClick);
  }, [open, onClose, anchorRef]);

  if (!open) return null;

  return (
    <div
      ref={popupRef}
      className="absolute z-50 mt-3 bg-white rounded-[20px] shadow-[0_24px_64px_-12px_rgba(0,0,0,0.18)] border border-zinc-100 overflow-hidden"
      style={{ minWidth: 280 }}
    >
      {children}
    </div>
  );
};

// ── Property Type popup ───────────────────────────────────────────────────────
const propertyTypes = ['คอนโด', 'บ้านเดี่ยว', 'ที่ดิน', 'ตึกแถว', 'โกดัง', 'อพาร์ทเมนท์', 'ทาวน์เฮ้าส์', 'พื้นที่ขายของ', 'อสังหาทั้งหมด'];

const PropertyTypePopup = ({ onClose }) => {
  const [selected, setSelected] = useState('อสังหาทั้งหมด');
  return (
    <div className="p-5 w-72">
      <div className="flex items-center gap-3 mb-5">
        <button onClick={onClose} className="text-zinc-400 hover:text-zinc-700 transition-colors">
          <ArrowLeft size={18} />
        </button>
        <span className="font-medium text-zinc-800 text-sm font-['Prompt']">อสังหาริมทรัพย์</span>
      </div>
      <div className="flex flex-wrap gap-2">
        {propertyTypes.map((t) => (
          <button
            key={t}
            onClick={() => setSelected(t)}
            className={`px-4 py-2 rounded-full text-xs border transition-all duration-300 font-['Prompt'] ${
              selected === t
                ? 'bg-[#B294D6] border-[#B294D6] text-white shadow-[0_4px_12px_-4px_rgba(178,148,214,0.6)]'
                : 'border-zinc-200 text-zinc-600 hover:border-[#B294D6] hover:text-[#B294D6]'
            }`}
          >
            {t}
          </button>
        ))}
      </div>
    </div>
  );
};

// ── BTS/MRT popup ─────────────────────────────────────────────────────────────
const TrainPopup = () => {
  const [query, setQuery] = useState('');
  return (
    <div className="p-5 w-72">
      <div className="flex items-center gap-3 mb-4">
        <span className="font-medium text-zinc-800 text-sm font-['Prompt']">รถไฟฟ้า</span>
      </div>
      <div className="relative mb-4">
        <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-400" />
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          type="text"
          placeholder="ค้นหาสถานี BTS MRT แอร์พอร์ตลิ้งก์"
          className="w-full pl-8 pr-3 py-2.5 bg-zinc-50 rounded-full text-xs text-zinc-700 outline-none border border-transparent focus:border-[#B294D6]/40 transition-all font-['Prompt'] placeholder:text-zinc-300"
        />
      </div>
      <div className="flex gap-4 justify-center py-2">
        {[{ Logo: BTSLogo, label: 'BTS' }, { Logo: MRTLogo, label: 'MRT' }, { Logo: ARLLogo, label: 'ARL' }].map(({ Logo, label }) => (
          <button key={label} className="flex flex-col items-center gap-2 p-3 rounded-2xl hover:bg-zinc-50 transition-colors group">
            <Logo />
            <span className="text-[10px] text-zinc-500 group-hover:text-[#B294D6] font-['Prompt'] transition-colors">{label}</span>
          </button>
        ))}
      </div>
    </div>
  );
};

// ── Filter popup (กรอง) ───────────────────────────────────────────────────────
const filterSections = [
  { key: 'price', label: 'ราคา' },
  { key: 'area', label: 'พื้นที่ใช้สอย' },
  { key: 'bedroom', label: 'ห้องนอน' },
  { key: 'bathroom', label: 'ห้องน้ำ' },
  { key: 'parking', label: 'ที่จอดรก' },
];

const priceRanges = ['0 - 50,000 บาท', '50,000 - 100,000 บาท', '100,000 - 1,00,000 บาท', '1,000,000 - 25,000,000 บาท'];
const areaRanges = ['0 - 50 ตรม.', '50 - 100 ตรม.', '100 - 500 ตรม.', '500 - 1,000 ตรม.'];
const roomOptions = ['1 ห้อง', '2 ห้อง', '3 ห้อง', '4 ห้อง'];

const FilterPopup = ({ onClose }) => {
  const [activeSection, setActiveSection] = useState(null);
  const [priceMin, setPriceMin] = useState('');
  const [priceMax, setPriceMax] = useState('');
  const [areaMin, setAreaMin] = useState('');
  const [areaMax, setAreaMax] = useState('');
  const [selectedPrice, setSelectedPrice] = useState(null);
  const [selectedArea, setSelectedArea] = useState(null);
  const [selectedBedroom, setSelectedBedroom] = useState(null);
  const [selectedBathroom, setSelectedBathroom] = useState(null);
  const [selectedParking, setSelectedParking] = useState(null);

  const renderSection = () => {
    switch (activeSection) {
      case 'price':
        return (
          <div className="p-5 w-72">
            <button onClick={() => setActiveSection(null)} className="flex items-center gap-2 text-zinc-500 hover:text-zinc-800 mb-4 transition-colors">
              <ArrowLeft size={16} /><span className="text-sm font-['Prompt']">ราคา</span>
            </button>
            <div className="flex gap-2 mb-3">
              <div className="flex-1">
                <div className="text-[10px] text-zinc-400 mb-1 font-['Prompt']">ตั้งแต่</div>
                <input value={priceMin} onChange={e=>setPriceMin(e.target.value)} placeholder="บาท" className="w-full border border-zinc-200 rounded-xl px-3 py-2.5 text-xs outline-none focus:border-[#B294D6] font-['Prompt'] transition-all"/>
              </div>
              <div className="flex-1">
                <div className="text-[10px] text-zinc-400 mb-1 font-['Prompt']">ไม่เกิน</div>
                <input value={priceMax} onChange={e=>setPriceMax(e.target.value)} placeholder="บาท" className="w-full border border-zinc-200 rounded-xl px-3 py-2.5 text-xs outline-none focus:border-[#B294D6] font-['Prompt'] transition-all"/>
              </div>
            </div>
            <div className="text-[10px] text-zinc-400 mb-2 font-['Prompt']">ช่วงราคาแนะนำ</div>
            <div className="flex flex-col gap-2">
              {priceRanges.map(r => (
                <button key={r} onClick={() => setSelectedPrice(r)} className={`px-4 py-2.5 rounded-xl text-xs border text-left transition-all font-['Prompt'] ${selectedPrice===r ? 'bg-[#B294D6]/10 border-[#B294D6] text-[#B294D6]' : 'border-zinc-200 text-zinc-600 hover:border-[#B294D6]/50'}`}>{r}</button>
              ))}
            </div>
          </div>
        );
      case 'area':
        return (
          <div className="p-5 w-72">
            <button onClick={() => setActiveSection(null)} className="flex items-center gap-2 text-zinc-500 hover:text-zinc-800 mb-4 transition-colors">
              <ArrowLeft size={16} /><span className="text-sm font-['Prompt']">พื้นที่ใช้สอย</span>
            </button>
            <div className="flex gap-2 mb-3">
              <div className="flex-1">
                <div className="text-[10px] text-zinc-400 mb-1 font-['Prompt']">ตั้งแต่</div>
                <input value={areaMin} onChange={e=>setAreaMin(e.target.value)} placeholder="ตรม." className="w-full border border-zinc-200 rounded-xl px-3 py-2.5 text-xs outline-none focus:border-[#B294D6] font-['Prompt'] transition-all"/>
              </div>
              <div className="flex-1">
                <div className="text-[10px] text-zinc-400 mb-1 font-['Prompt']">ไม่เกิน</div>
                <input value={areaMax} onChange={e=>setAreaMax(e.target.value)} placeholder="ตรม." className="w-full border border-zinc-200 rounded-xl px-3 py-2.5 text-xs outline-none focus:border-[#B294D6] font-['Prompt'] transition-all"/>
              </div>
            </div>
            <div className="text-[10px] text-zinc-400 mb-2 font-['Prompt']">ขนาดพื้นที่แนะนำ</div>
            <div className="flex flex-col gap-2">
              {areaRanges.map(r => (
                <button key={r} onClick={() => setSelectedArea(r)} className={`px-4 py-2.5 rounded-xl text-xs border text-left transition-all font-['Prompt'] ${selectedArea===r ? 'bg-[#B294D6]/10 border-[#B294D6] text-[#B294D6]' : 'border-zinc-200 text-zinc-600 hover:border-[#B294D6]/50'}`}>{r}</button>
              ))}
            </div>
          </div>
        );
      case 'bedroom':
        return <RoomSelector label="ห้องนอน" selected={selectedBedroom} setSelected={setSelectedBedroom} onBack={() => setActiveSection(null)} />;
      case 'bathroom':
        return <RoomSelector label="ห้องน้ำ" selected={selectedBathroom} setSelected={setSelectedBathroom} onBack={() => setActiveSection(null)} />;
      case 'parking':
        return <RoomSelector label="ที่จอดรถ" selected={selectedParking} setSelected={setSelectedParking} onBack={() => setActiveSection(null)} />;
      default:
        return (
          <div className="p-5 w-64">
            <div className="flex items-center justify-between mb-4">
              <span className="font-medium text-zinc-800 text-sm font-['Prompt']">กรอง</span>
            </div>
            <div className="flex flex-col gap-2">
              {filterSections.map(s => (
                <button key={s.key} onClick={() => setActiveSection(s.key)}
                  className="flex items-center justify-between px-4 py-3 border border-zinc-200 rounded-xl text-sm text-zinc-700 hover:border-[#B294D6] hover:text-[#B294D6] transition-all font-['Prompt']">
                  <span>{s.label}</span>
                  <ChevronDown size={14} className="-rotate-90" />
                </button>
              ))}
            </div>
          </div>
        );
    }
  };

  return renderSection();
};

const RoomSelector = ({ label, selected, setSelected, onBack }) => (
  <div className="p-5 w-72">
    <button onClick={onBack} className="flex items-center gap-2 text-zinc-500 hover:text-zinc-800 mb-4 transition-colors">
      <ArrowLeft size={16} /><span className="text-sm font-['Prompt']">{label}</span>
    </button>
    <div className="flex flex-wrap gap-2">
      {roomOptions.map(r => (
        <button key={r} onClick={() => setSelected(r)} className={`px-5 py-2.5 rounded-xl text-xs border transition-all font-['Prompt'] ${selected===r ? 'bg-[#B294D6]/10 border-[#B294D6] text-[#B294D6]' : 'border-zinc-200 text-zinc-600 hover:border-[#B294D6]/50'}`}>{r}</button>
      ))}
    </div>
  </div>
);

// ── Main Component ────────────────────────────────────────────────────────────
const PropertySearchMenu = () => {
  const [activeTab, setActiveTab] = useState('rent');
  const [openPopup, setOpenPopup] = useState(null); // 'property' | 'train' | 'filter'

  const propertyRef = useRef(null);
  const trainRef = useRef(null);
  const filterRef = useRef(null);

  const toggle = (name) => setOpenPopup(prev => prev === name ? null : name);
  const close = () => setOpenPopup(null);

  return (
    <div className="w-full relative top-[-100px] max-w-4xl xl:max-w-5xl mx-auto bg-white/95 backdrop-blur-2xl rounded-[30px] xl:rounded-[36px] shadow-[0_32px_80px_-16px_rgba(0,0,0,0.12)] p-5 md:p-5 xl:p-6 border border-white flex flex-col items-center transition-all duration-700 hover:shadow-[0_48px_96px_-24px_rgba(0,0,0,0.15)] font-['Prompt']">
      
      {/* Tab */}
      <div className="flex justify-center mb-5">
        <div className="flex bg-zinc-100/80 p-1.5 max-w-full rounded-full shadow-inner relative overflow-hidden">
          <div className={`absolute top-1.5 bottom-1.5 w-[calc(50%-6px)] bg-[#B294D6] rounded-full shadow-[0_8px_20px_-4px_rgba(178,148,214,0.6)] transition-all duration-500 ease-out z-0 ${activeTab === 'rent' ? 'left-1.5' : 'left-[calc(50%+3px)]'}`}></div>
          <button onClick={() => setActiveTab('rent')} className={`px-8 md:px-12 xl:px-14 py-3 xl:py-4 rounded-full text-xs md:text-sm xl:text-base font-medium uppercase tracking-[0.2em] transition-all duration-500 relative z-10 ${activeTab === 'rent' ? 'text-white' : 'text-zinc-400 hover:text-zinc-600'}`}>เช่า</button>
          <button onClick={() => setActiveTab('buy')} className={`px-8 md:px-12 xl:px-14 py-3 xl:py-4 rounded-full text-xs md:text-sm xl:text-base font-medium uppercase tracking-[0.2em] transition-all duration-500 relative z-10 ${activeTab === 'buy' ? 'text-white' : 'text-zinc-400 hover:text-zinc-600'}`}>ซื้อ</button>
        </div>
      </div>

      {/* Search */}
      <form onSubmit={(e) => e.preventDefault()} className="relative w-full mb-5 group">
        <div className="absolute inset-y-0 left-6 md:left-10 flex items-center pointer-events-none z-10">
          <Search className="h-6 w-6 text-zinc-400 group-focus-within:text-[#B294D6] group-focus-within:scale-110 transition-all duration-500" />
        </div>
        <input
          type="text"
          className="w-full bg-zinc-20 border-2 border-zinc-100 text-zinc-900 text-md md:text-lg xl:text-xl md:rounded-[38px] block pl-15 md:pl-20 xl:pl-24 pr-32 md:pr-44 xl:pr-48 py-5 md:py-8 xl:py-6 shadow-sm transition-all duration-500 focus:bg-white focus:border-[#B294D6]/30 focus:shadow-[0_24px_48px_-12px_rgba(178,148,214,0.1)] outline-none placeholder:text-zinc-300 font-['Prompt']"
          placeholder="ทำเล, จังหวัด, ย่าน, รถไฟฟ้า..."
          autoComplete="off"
        />
        <div className="absolute right-2 md:right-4 inset-y-2 md:inset-y-4 flex items-center">
          <button type="submit" className="bg-[#B294D6] text-white h-full px-6 md:px-12 xl:px-14 rounded-[18px] md:rounded-[32px] xl:rounded-[36px] text-sm md:text-base xl:text-lg uppercase tracking-widest hover:bg-[#A382C9] hover:shadow-[0_12px_24px_-8px_rgba(178,148,214,0.5)] transition-all active:scale-95 flex items-center justify-center font-['Prompt']">
            <span className="hidden md:inline">ค้นหา</span>
            <Search className="md:hidden h-5 w-5" />
          </button>
        </div>
      </form>

      {/* Filters Row */}
      <div className="flex flex-wrap items-center justify-center gap-3 md:gap-5">
        
        {/* Property Type */}
        <div className="relative">
          <button
            ref={propertyRef}
            onClick={() => toggle('property')}
            className={`flex items-center gap-2 md:gap-3 px-5 md:px-8 py-3 md:py-4 bg-white border rounded-full text-[10px] md:text-xs uppercase tracking-[0.2em] transition-all duration-500 group shadow-sm hover:shadow-xl hover:-translate-y-1 font-['Prompt'] ${openPopup === 'property' ? 'border-[#B294D6] text-[#B294D6] bg-[#B294D6]/5 shadow-xl -translate-y-1' : 'border-zinc-100 text-zinc-500 hover:border-[#B294D6] hover:text-[#B294D6] hover:bg-[#B294D6]/5'}`}
          >
            <span>อสังหาทั้งหมด</span>
            <ChevronDown size={16} className={`transition-transform duration-500 ${openPopup === 'property' ? 'rotate-180' : 'group-hover:rotate-180'}`} />
          </button>
          <Popup open={openPopup === 'property'} onClose={close} anchorRef={propertyRef}>
            <PropertyTypePopup onClose={close} />
          </Popup>
        </div>

        {/* Train */}
        <div className="relative">
          <button
            ref={trainRef}
            onClick={() => toggle('train')}
            className={`flex items-center gap-2 md:gap-3 px-5 md:px-8 py-3 md:py-4 bg-white border rounded-full text-[10px] md:text-xs uppercase tracking-[0.2em] transition-all duration-500 group shadow-sm hover:shadow-xl hover:-translate-y-1 font-['Prompt'] ${openPopup === 'train' ? 'border-[#B294D6] text-[#B294D6] bg-[#B294D6]/5 shadow-xl -translate-y-1' : 'border-zinc-100 text-zinc-500 hover:border-[#B294D6] hover:text-[#B294D6] hover:bg-[#B294D6]/5'}`}
          >
            <Train size={16} className={openPopup === 'train' ? '' : 'group-hover:animate-bounce'} />
            <span>รถไฟฟ้า</span>
          </button>
          <Popup open={openPopup === 'train'} onClose={close} anchorRef={trainRef}>
            <TrainPopup />
          </Popup>
        </div>

        {/* Filter */}
        <div className="relative">
          <button
            ref={filterRef}
            onClick={() => toggle('filter')}
            className={`flex items-center gap-2 md:gap-3 px-5 md:px-8 py-3 md:py-4 bg-white border rounded-full text-[10px] md:text-xs uppercase tracking-[0.2em] transition-all duration-500 group shadow-sm hover:shadow-xl hover:-translate-y-1 font-['Prompt'] ${openPopup === 'filter' ? 'border-[#B294D6] text-[#B294D6] bg-[#B294D6]/5 shadow-xl -translate-y-1' : 'border-zinc-100 text-zinc-500 hover:border-[#B294D6] hover:text-[#B294D6] hover:bg-[#B294D6]/5'}`}
          >
            <SlidersHorizontal size={16} className={`transition-transform duration-500 ${openPopup === 'filter' ? 'rotate-90' : 'group-hover:rotate-90'}`} />
            <span>กรองเพิ่มเติม</span>
          </button>
          <Popup open={openPopup === 'filter'} onClose={close} anchorRef={filterRef}>
            <FilterPopup onClose={close} />
          </Popup>
        </div>

      </div>
    </div>
  );
};

export default PropertySearchMenu;