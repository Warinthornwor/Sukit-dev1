import React from 'react';
import { Star, MapPin } from 'lucide-react';
import { FaArrowRightLong, FaChevronLeft, FaChevronRight } from "react-icons/fa6";

const locations = [
  {
    id: 1,
    name: "อโศก",
    subtitle: "ย่านธุรกิจใจกลางเมือง",
    properties: "12k",
    rating: "4.8",
    image: "https://images.unsplash.com/photo-1508009603885-50cf7c579365?auto=format&fit=crop&q=80&w=800",
    startPrice: "15,000",
    region: "Bangkok, CBD"
  },
  {
    id: 2,
    name: "พระราม 9",
    subtitle: "ศูนย์กลางธุรกิจแห่งใหม่",
    properties: "950",
    rating: "4.6",
    image: "https://images.unsplash.com/photo-1563492065599-3520f775eeed?auto=format&fit=crop&q=80&w=800",
    startPrice: "12,000",
    region: "Bangkok, New CBD"
  },
  {
    id: 3,
    name: "จตุจักร",
    subtitle: "จุดเชื่อมต่อการเดินทาง",
    properties: "2k",
    rating: "4.9",
    image: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&q=80&w=800",
    startPrice: "10,000",
    region: "Bangkok, North"
  },
  {
    id: 4,
    name: "บางเขน",
    subtitle: "ย่านพักอาศัยยอดนิยม",
    properties: "780",
    rating: "4.7",
    image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&q=80&w=800",
    startPrice: "6,500",
    region: "Bangkok, North"
  }
];

function PopularLocation() {
  return (
    <section className="max-w-7xl mx-auto px-6 py-10">
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12 gap-6">
        <div className="max-w-xl">
          <h2 className="text-4xl md:text-5xl font-bold tracking-tighter font-['prompt'] text-zinc-900 mb-4">สถานที่ยอดนิยม</h2>
          <p className="text-zinc-500 font-medium font-['Prompt']"> ค้นหาทำเลยอดฮิต จากย่านธุรกิจใจกลางเมืองสู่ย่านพักอาศัยที่เงียบสงบ </p>
        </div>
      </div>

      {/* Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {locations.map((loc) => (
          <div key={loc.id} className="group relative h-[400px] rounded-3xl overflow-hidden cursor-pointer shadow-lg hover:shadow-2xl transition-all duration-500 font-['Inter']">
            {/* Background Image */}
            <div className="absolute inset-0">
              <img 
                src={loc.image} 
                alt={loc.name} 
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
              />
              {/* Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-black/10 group-hover:via-black/50 transition-colors duration-500"></div>
            </div>

            {/* Price Tag */}
            <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-md px-4 py-2 rounded-full shadow-lg transform group-hover:-translate-y-1 transition-transform duration-300">
              <p className="text-xs font-medium text-zinc-500">Starts at <span className="text-sm font-bold text-zinc-900 ml-1">฿{loc.startPrice}</span></p>
            </div>

            {/* Content Bottom */}
            <div className="absolute bottom-0 left-0 right-0 p-6 transform translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
              <h3 className="text-2xl font-bold text-white mb-2 font-['Prompt']">{loc.name}</h3>
              
              <div className="flex items-center gap-3 text-sm text-zinc-300 mb-3 font-['Prompt']">
                <span>{loc.subtitle}</span>
                <span className="w-1 h-1 bg-zinc-400 rounded-full"></span>
                <div className="flex items-center gap-1">
                  <Star size={14} className="text-yellow-400 fill-yellow-400" />
                  <span className="text-white font-semibold font-['Inter']">{loc.rating} <span className="text-zinc-400 font-normal">({loc.properties})</span></span>
                </div>
              </div>

              <div className="flex items-center gap-2 text-sm text-red-400 font-medium group-hover:text-red-300 transition-colors">
                <MapPin size={16} />
                <span>{loc.region}</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Footer Navigation */}
      <div className="flex justify-center items-center mt-5">
        <div className="flex gap-4">
          <button className="w-12 h-12 rounded-full border-2 border-zinc-200 flex items-center justify-center text-zinc-600 hover:border-zinc-900 hover:text-zinc-900 transition-all duration-300 hover:shadow-md bg-white">
            <FaChevronLeft size={16} />
          </button>
          <button className="w-12 h-12 rounded-full border-2 border-zinc-200 flex items-center justify-center text-zinc-600 hover:border-zinc-900 hover:text-zinc-900 transition-all duration-300 hover:shadow-md bg-white">
            <FaChevronRight size={16} />
          </button>
        </div>
      </div>
    </section>
  );
}

export default PopularLocation;
