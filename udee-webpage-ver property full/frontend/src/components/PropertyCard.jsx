import { useState } from 'react';
import { Heart, Star } from 'lucide-react';
import { Link } from 'react-router-dom';
import { FaBed } from "react-icons/fa";
import { FaBath } from "react-icons/fa";
import { BiSolidArea } from "react-icons/bi";

// PropertyCard.jsx
function PropertyCard({ id, title, location, price, badge, bed, bath, area, rating, image }) {
  const [liked, setLiked] = useState(false);
  return (
    <Link to={`/property/${id}`} className="group rounded-2xl xl:rounded-3xl border border-zinc-200 overflow-hidden hover:-translate-y-2 transition-all duration-500 bg-white shadow-lg hover:shadow-2xl cursor-pointer font-['Inter'] hover:border-[#B294D6]/30 block">
      {/* Image */}
      <div className="relative h-48 md:h-52 xl:h-56 overflow-hidden">
        <img src={image} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
        <span className="absolute top-3 left-3 text-xs px-3 py-1.5 rounded-full bg-zinc-900 text-white font-semibold uppercase tracking-wider font-['Inter'] opacity-0 group-hover:opacity-100 transition-opacity duration-300">{badge || 'Featured'}</span>
        <button 
          onClick={(e) => { e.preventDefault(); setLiked(!liked); }} 
          className="absolute top-3 right-3 w-9 h-9 rounded-full bg-white/90 backdrop-blur-sm flex items-center justify-center hover:bg-white hover:scale-110 hover:rotate-12 transition-all duration-300 shadow-lg"
        >
          <Heart size={16} className={`transition-colors duration-300 ${liked ? "fill-red-500 text-red-500 scale-110" : "text-zinc-600 hover:text-red-400"}`} />
        </button>
        <div className="absolute bottom-3 left-3 bg-white/95 backdrop-blur-sm rounded-xl px-3 py-2 shadow-lg transform translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
          <span className="text-lg xl:text-xl font-medium text-zinc-900 font-['Inter']">{price}</span>
          <span className="text-zinc-400 text-sm ml-1 font-medium font-['Inter']">/เดือน</span>
        </div>
      </div>

      {/* Body */}
      <div className="p-5 xl:p-6">
        <div className="flex items-start justify-between mb-2">
          <h3 className="font-medium text-lg xl:text-xl text-zinc-900 line-clamp-1 font-['Inter'] group-hover:text-[#B294D6] transition-colors duration-300">{title}</h3>
          {rating && (
            <div className="flex items-center gap-1 bg-[#B294D6]/10 px-2 py-1 rounded-lg group-hover:bg-[#B294D6]/20 transition-colors duration-300">
              <Star size={12} className="text-[#B294D6] fill-[#B294D6] group-hover:rotate-12 transition-transform duration-300" />
              <span className="text-xs font-medium text-[#B294D6] font-['Inter']">{rating}</span>
            </div>
          )}
        </div>
        <p className="text-zinc-500 text-sm xl:text-base font-medium mb-4 flex items-center font-['Prompt'] group-hover:text-zinc-700 transition-colors duration-300">
          <span className="w-1.5 h-1.5 bg-[#B294D6] rounded-full mr-2 group-hover:scale-150 transition-transform duration-300"></span>
          {location}
        </p>
        <div className="flex items-center gap-4 xl:gap-6 text-sm xl:text-base text-zinc-600 font-medium font-['Prompt']">
          <span className="flex items-center gap-1 hover:text-zinc-900 transition-colors duration-300">
            <span className="w-8 h-8 rounded flex items-center justify-center text-xs transition-colors duration-300"><FaBed /></span>
            {bed || 3} 
          </span>
          <span className="flex items-center gap-1 hover:text-zinc-900 transition-colors duration-300">
            <span className="w-8 h-8 rounded flex items-center justify-center text-xs transition-colors duration-300"><FaBath /></span>
            {bath || 2} 
          </span>
          <span className="flex items-center gap-1 hover:text-zinc-900 transition-colors duration-300">
            <span className="w-8 h-8 rounded flex items-center justify-center text-xs transition-colors duration-300"><BiSolidArea /></span>
            {area || 120} 
          </span>
        </div>
      </div>
    </Link>
  );
}

export default PropertyCard