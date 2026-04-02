import React from 'react';
import { Link } from 'react-router-dom';
import { Home, ArrowLeft, Search } from 'lucide-react';

const NotFound = () => {
  return (
    <div className="min-h-screen bg-[#f7f7f9] font-['Prompt'] flex items-center justify-center px-6">
      <div className="max-w-md w-full text-center animate-fade-in-up">
        {/* 404 Number */}
        <div className="relative mb-6">
          <h1 className="text-[120px] md:text-[160px] font-medium text-zinc-100 leading-none select-none tracking-tighter font-['Inter']">
            404
          </h1>
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-20 h-20 rounded-2xl bg-[#B294D6]/10 flex items-center justify-center">
              <Search size={32} className="text-[#B294D6]" strokeWidth={1.5} />
            </div>
          </div>
        </div>

        {/* Text */}
        <h2 className="text-xl font-medium text-zinc-900 mb-2">ไม่พบหน้าที่คุณต้องการ</h2>
        <p className="text-sm text-zinc-400 mb-8 leading-relaxed max-w-sm mx-auto">
          หน้าที่คุณกำลังมองหาอาจถูกย้าย ลบ หรือไม่เคยมีอยู่ ลองกลับไปหน้าหลักเพื่อค้นหาสิ่งที่ต้องการ
        </p>

        {/* Actions */}
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <Link
            to="/"
            className="flex items-center justify-center gap-2 px-6 py-3 bg-[#B294D6] text-white rounded-xl font-medium text-sm hover:bg-[#9a7bc0] transition-all active:scale-95 shadow-lg shadow-[#B294D6]/20"
          >
            <Home size={16} /> กลับหน้าหลัก
          </Link>
          <button
            onClick={() => window.history.back()}
            className="flex items-center justify-center gap-2 px-6 py-3 border border-zinc-200 text-zinc-600 rounded-xl font-medium text-sm hover:border-zinc-300 hover:text-zinc-800 transition-all"
          >
            <ArrowLeft size={16} /> ย้อนกลับ
          </button>
        </div>

        {/* Logo */}
        <div className="mt-12 flex items-center justify-center gap-1.5 opacity-30">
          <div className="w-8 h-8 bg-[#B294D6] rounded-lg flex items-center justify-center">
            <span className="text-white font-medium text-sm italic">U</span>
          </div>
          <span className="text-lg font-medium tracking-tighter text-[#B294D6] uppercase">dee</span>
        </div>
      </div>
    </div>
  );
};

export default NotFound;
