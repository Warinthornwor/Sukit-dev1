import React from 'react';
import { FaArrowRightLong } from "react-icons/fa6";
import { Calendar, User } from 'lucide-react';

const newsItems = [
  {
    id: 1,
    title: "แนวโน้มตลาดอสังหาฯ ปี 2567: ผู้ซื้อบ้านต้องรู้อะไรบ้าง",
    category: "Market Trends",
    date: "15 Mar 2024",
    author: "Udee Team",
    image: "https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&q=80&w=800",
    excerpt: "วิเคราะห์ทิศทางตลาดที่อยู่อาศัย ดอกเบี้ย และมาตรการรัฐที่มีผลต่อการตัดสินใจซื้อบ้านในปีนี้"
  },
  {
    id: 2,
    title: "5 ทำเลทองน่าลงทุนในกรุงเทพฯ ใกล้รถไฟฟ้าสายใหม่",
    category: "Investment",
    date: "12 Mar 2024",
    author: "Udee Analyst",
    image: "https://images.unsplash.com/photo-1449844908441-8829872d2607?auto=format&fit=crop&q=80&w=800",
    excerpt: "เจาะลึกทำเลศักยภาพที่มีโอกาสเติบโตสูง เหมาะสำหรับทั้งการอยู่อาศัยและการลงทุนระยะยาว"
  },
  {
    id: 3,
    title: "เทคนิคการกู้ซื้อบ้านให้ผ่านฉลุย สำหรับมนุษย์เงินเดือน",
    category: "Tips & Guides",
    date: "10 Mar 2024",
    author: "Financial Guru",
    image: "https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?auto=format&fit=crop&q=80&w=800",
    excerpt: "เตรียมตัวอย่างไรให้พร้อมก่อนยื่นกู้ เอกสารที่ต้องใช้ และวิธีบริหารเครดิตให้ดูดีในสายตาธนาคาร"
  }
];

function News() {
  return (
    <section className="max-w-7xl mx-auto px-6 py-20  font-['Inter']">
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12 gap-6">
        <div className="max-w-xl">
          <div className="flex items-center gap-2 mb-3">
            <div className="w-12 h-[2px] bg-[#B294D6]"></div>
            <span className="text-xs font-medium uppercase tracking-[0.3em] text-[#B294D6] font-['Prompt']">INSIGHTS</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold tracking-tighter text-zinc-900 mb-4">News & Articles</h2>
          <p className="text-zinc-500 font-medium font-['Prompt'] text-base md:text-lg">อัปเดตข่าวสาร ข้อมูลเชิงลึก และเคล็ดลับดีๆ เกี่ยวกับอสังหาริมทรัพย์</p>
        </div>
        <button className="hidden md:flex items-center gap-2 px-6 py-3 rounded-full border border-zinc-200 text-sm font-bold hover:bg-zinc-900 hover:text-white transition-all duration-300 group">
          View all articles
          <FaArrowRightLong className="group-hover:translate-x-1 transition-transform" />
        </button>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {newsItems.map((item) => (
          <div key={item.id} className="group cursor-pointer flex flex-col h-full bg-white rounded-2xl overflow-hidden border border-zinc-100 shadow-sm hover:shadow-xl hover:-translate-y-2 transition-all duration-500">
            {/* Image Container */}
            <div className="relative h-60 overflow-hidden">
              <img 
                src={item.image} 
                alt={item.title} 
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
              />
              <div className="absolute top-4 left-4 bg-white/95 backdrop-blur-md px-3 py-1.5 rounded-full shadow-sm">
                <span className="text-xs font-bold text-[#B294D6] uppercase tracking-wider">{item.category}</span>
              </div>
            </div>

            {/* Content */}
            <div className="flex flex-col flex-grow p-6">
              <div className="flex items-center gap-4 text-xs text-zinc-400 mb-4 font-medium">
                <div className="flex items-center gap-1.5">
                  <Calendar size={14} />
                  <span>{item.date}</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <User size={14} />
                  <span>{item.author}</span>
                </div>
              </div>

              <h3 className="text-xl font-bold text-zinc-900 mb-3 line-clamp-2 font-['Prompt'] group-hover:text-[#B294D6] transition-colors duration-300">
                {item.title}
              </h3>
              
              <p className="text-zinc-500 text-sm leading-relaxed mb-6 line-clamp-3 font-['Prompt'] flex-grow">
                {item.excerpt}
              </p>

              <div className="flex items-center text-sm font-bold text-zinc-900 group-hover:text-[#B294D6] transition-colors mt-auto">
                Read More 
                <FaArrowRightLong className="ml-2 w-4 h-4 group-hover:translate-x-2 transition-transform duration-300" />
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Mobile Button */}
      <button className="md:hidden w-full mt-8 flex justify-center items-center gap-2 px-6 py-3 rounded-full border border-zinc-200 text-sm font-bold hover:bg-zinc-900 hover:text-white transition-all duration-300 group">
        View all articles
        <FaArrowRightLong className="group-hover:translate-x-1 transition-transform" />
      </button>
    </section>
  );
}

export default News;
