import React from 'react';
import { Heart, MapPin, Star } from 'lucide-react';

const HouseCard = ({ image, title, location, price, rating }) => {
  return (
    <div className="group cursor-pointer">
      <div className="relative aspect-square overflow-hidden rounded-[32px] bg-zinc-100 mb-5 shadow-sm group-hover:shadow-2xl group-hover:shadow-black/10 transition-all duration-500">
        <img 
          src={image} 
          alt={title}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        <button className="absolute top-4 right-4 p-3 bg-white/20 backdrop-blur-xl rounded-2xl text-white hover:bg-white hover:text-red-500 transition-all active:scale-90 border border-white/30 shadow-xl opacity-0 group-hover:opacity-100 transform translate-y-2 group-hover:translate-y-0 duration-300">
          <Heart size={20} />
        </button>
        <div className="absolute bottom-4 left-4 flex items-center gap-2 px-3.5 py-2 bg-zinc-900/90 backdrop-blur-md rounded-2xl border border-white/10 shadow-2xl">
          <Star size={14} className="fill-yellow-400 text-yellow-400" />
          <span className="text-xs font-black text-white">{rating}</span>
        </div>
      </div>
      
      <div className="flex justify-between items-start px-2">
        <div className="max-w-[70%]">
          <h3 className="text-lg font-black text-zinc-900 group-hover:text-zinc-600 transition-colors leading-tight truncate">{title}</h3>
          <div className="flex items-center gap-1.5 text-zinc-400 mt-1.5">
            <MapPin size={14} className="text-zinc-300" />
            <span className="text-xs font-bold uppercase tracking-wider">{location}</span>
          </div>
        </div>
        <div className="text-right">
          <div className="flex items-baseline gap-0.5">
            <span className="text-xl font-black text-zinc-900">${price}</span>
          </div>
          <p className="text-[10px] font-black uppercase tracking-widest text-zinc-400">/ night</p>
        </div>
      </div>
    </div>
  );
};

export default HouseCard;
