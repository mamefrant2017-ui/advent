
import React from 'react';

const Hero: React.FC = () => {
  return (
    <section id="hero" className="relative overflow-hidden bg-white pt-16 pb-24 lg:pt-32 lg:pb-40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="lg:grid lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-6 flex flex-col justify-center">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 text-sm font-semibold mb-6">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
              New Arrivals: Spring Expedition 2024
            </div>
            <h1 className="text-4xl sm:text-6xl font-extrabold text-slate-900 leading-tight tracking-tight mb-6">
              Adventure <span className="text-emerald-600">Consciously</span>. <br />
              Peak Sustainably.
            </h1>
            <p className="text-lg text-slate-600 mb-8 max-w-lg leading-relaxed">
              Premium outdoor equipment crafted from reclaimed ocean plastics and sustainable materials. Explore the wild without leaving a footprint.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <a 
                href="#products" 
                className="inline-flex items-center justify-center px-8 py-4 bg-emerald-600 text-white font-bold rounded-xl hover:bg-emerald-700 transition-all shadow-lg shadow-emerald-200"
              >
                Shop Collection
              </a>
              <button className="inline-flex items-center justify-center px-8 py-4 border-2 border-slate-200 text-slate-700 font-bold rounded-xl hover:bg-slate-50 transition-all">
                Our Impact Story
              </button>
            </div>
            
            <div className="mt-12 flex items-center gap-8 grayscale opacity-60">
              <div className="text-sm font-bold tracking-widest text-slate-400">TRUSTED BY</div>
              <div className="text-xl font-black italic">OUTSIDE</div>
              <div className="text-xl font-black italic">HIKER</div>
              <div className="text-xl font-black italic">TERRA</div>
            </div>
          </div>
          
          <div className="mt-12 lg:mt-0 lg:col-span-6 relative">
            <div className="absolute -top-12 -right-12 w-64 h-64 bg-orange-100 rounded-full blur-3xl opacity-50"></div>
            <div className="absolute -bottom-12 -left-12 w-64 h-64 bg-emerald-100 rounded-full blur-3xl opacity-50"></div>
            <div className="relative rounded-3xl overflow-hidden shadow-2xl">
              <img 
                src="https://images.unsplash.com/photo-1501555088652-021faa106b9b?auto=format&fit=crop&q=80&w=1200" 
                alt="Hiker overlooking a mountain range" 
                className="w-full h-[500px] object-cover transform hover:scale-105 transition-transform duration-1000"
              />
              <div className="absolute bottom-6 left-6 right-6 p-6 bg-white/20 backdrop-blur-xl border border-white/30 rounded-2xl">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-white text-xs font-semibold uppercase tracking-widest">Featured Item</p>
                    <p className="text-white text-xl font-bold">Solar-Lite Series</p>
                  </div>
                  <div className="flex gap-1">
                    {[1, 2, 3, 4, 5].map(s => (
                      <svg key={s} className="w-4 h-4 fill-orange-400 text-orange-400" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" /></svg>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
