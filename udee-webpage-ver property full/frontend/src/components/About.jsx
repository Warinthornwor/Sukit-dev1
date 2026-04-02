import React from 'react';

function About() {
  return (
    <section className="max-w-7xl mx-auto px-5 py-20 border-t border-zinc-100 font-['Inter']">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
        {/* Left Content */}
        <div className="flex flex-col gap-10">
          <div>
            <h2 className="text-4xl md:text-5xl font-bold text-zinc-900 mb-6 ">About Udee</h2>
            <p className="text-zinc-500 text-base md:text-lg leading-relaxed max-w-lg hover:text-zinc-600 transition-colors duration-300">
              Udee is your trusted real estate marketplace platform, connecting property seekers, landlords, and sellers. Whether you're looking to buy, rent, or sell properties, we make the process simple, transparent, and secure
            </p>
          </div>
          
          {/* Partners */}
          <div className="flex items-center gap-8 md:gap-12 animate-auto-hover-partners flex-wrap group cursor-pointer">
            <span className="text-2xl font-bold tracking-tighter flex items-center gap-1">
              <svg className="w-6 h-6" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2L2 12l3 3 7-7 7 7 3-3L12 2z"/></svg>
              SCB
            </span>
            <span className="text-xl font-semibold tracking-tight">KBank</span>
            <div className="flex items-center gap-2">
              <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"></path>
              </svg>
              <span className="text-xl font-bold tracking-widest uppercase">DDPROPERTY</span>
            </div>
          </div>
        </div>

        {/* Right Content - Stats Grid */}
        <div className="grid grid-cols-2 gap-x-8 gap-y-12 lg:gap-x-12 lg:gap-y-16">
          <div className="flex flex-col gap-3 group cursor-pointer">
            <h3 className="text-5xl lg:text-6xl font-black text-zinc-900 animate-auto-hover" style={{animationDelay: '0.5s'}}>50K+</h3>
            <p className="text-zinc-500 text-sm md:text-base leading-relaxed max-w-[200px]">
              Active Property Listings
            </p>
          </div>
          <div className="flex flex-col gap-3 group cursor-pointer">
            <h3 className="text-5xl lg:text-6xl font-black text-zinc-900 animate-auto-hover" style={{animationDelay: '1s'}}>25K+</h3>
            <p className="text-zinc-500 text-sm md:text-base leading-relaxed max-w-[200px]">
              Successful Transactions
            </p>
          </div>
          <div className="flex flex-col gap-3 group cursor-pointer">
            <h3 className="text-5xl lg:text-6xl font-black text-zinc-900 animate-auto-hover" style={{animationDelay: '1.5s'}}>95%</h3>
            <p className="text-zinc-500 text-sm md:text-base leading-relaxed max-w-[200px]">
              Customer Satisfaction Rate
            </p>
          </div>
          <div className="flex flex-col gap-3 group cursor-pointer">
            <h3 className="text-5xl lg:text-6xl font-black text-zinc-900 animate-auto-hover" style={{animationDelay: '2s'}}>77</h3>
            <p className="text-zinc-500 text-sm md:text-base leading-relaxed max-w-[200px]">
              Provinces Covered Nationwide
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
