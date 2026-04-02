const Hero = () => {
  return (
    <section className="relative pt-24 pb-32 mt-2 md:pb-48 xl:pb-56 px-4 max-w-[106.25rem]  mx-auto">
      <div className="relative aspect-[16/10] xl:aspect-[21/6] rounded-[20px] xl:rounded-[24px] overflow-hidden shadow-[0_40px_100px_-20px_rgba(0,0,0,0.25)]">
        <img 
          src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=2000&auto=format&fit=crop" 
          alt="Modern Architecture"
          className="w-full h-full object-cover animate-hero-zoom object-center"
        />
        {/* Advanced Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>
        <div className="absolute inset-0 bg-gradient-to-r from-black/40 via-transparent to-transparent"></div>
        
        {/* Hero Content Overlay */}
        <div className="absolute bottom-12 left-8 md:bottom-20 xl:bottom-24 md:left-20 xl:left-24 right-8 xl:right-12 flex flex-col gap-6 max-w-3xl xl:max-w-4xl">
          <div className="flex flex-wrap items-center gap-3">
            <div className="flex items-center gap-2.5 px-5 py-2.5 bg-white/10 backdrop-blur-2xl rounded-full border border-white/20 shadow-2xl animate-float">
              <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
              <span className="text-[10px] md:text-xs font-black text-white uppercase tracking-[0.3em]">New Property</span>
            </div>
          </div>

          <h1 className="text-5xl md:text-7xl xl:text-8xl font-black text-white tracking-tighter leading-[0.85] drop-shadow-2xl">
            Modern <br /> Real Estate
          </h1>
          
          <div className="flex flex-col md:flex-row md:items-center gap-4 md:gap-8 mt-2">
            <p className="text-lg md:text-xl xl:text-2xl text-white/90 font-medium tracking-tight leading-relaxed max-w-xl xl:max-w-2xl">
              Exquisite living spaces designed for the contemporary lifestyle.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
