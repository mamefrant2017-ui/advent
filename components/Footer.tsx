
import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-900 text-white pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <div>
            <div className="flex items-center gap-2 mb-6">
              <div className="w-8 h-8 bg-emerald-500 rounded-lg flex items-center justify-center">
                <span className="text-slate-900 font-bold">V</span>
              </div>
              <span className="text-xl font-bold tracking-tight">Verdant Peak</span>
            </div>
            <p className="text-slate-400 text-sm leading-relaxed mb-6">
              We're more than a gear company. We're a commitment to the wild places we love. Join us in protecting our planet one trail at a time.
            </p>
            <div className="flex gap-4">
              {[1, 2, 3, 4].map(i => (
                <div key={i} className="w-8 h-8 bg-slate-800 rounded-lg flex items-center justify-center hover:bg-emerald-600 transition-colors cursor-pointer">
                  <div className="w-4 h-4 bg-slate-400"></div>
                </div>
              ))}
            </div>
          </div>
          
          <div>
            <h4 className="font-bold text-white mb-6 uppercase tracking-widest text-xs">Navigation</h4>
            <ul className="space-y-4 text-slate-400 text-sm">
              <li><a href="#hero" className="hover:text-emerald-400 transition-colors">Home</a></li>
              <li><a href="#products" className="hover:text-emerald-400 transition-colors">All Gear</a></li>
              <li><a href="#" className="hover:text-emerald-400 transition-colors">Ambassadors</a></li>
              <li><a href="#" className="hover:text-emerald-400 transition-colors">Impact Report</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-white mb-6 uppercase tracking-widest text-xs">Resources</h4>
            <ul className="space-y-4 text-slate-400 text-sm">
              <li><a href="#" className="hover:text-emerald-400 transition-colors">Size Guide</a></li>
              <li><a href="#" className="hover:text-emerald-400 transition-colors">Shipping & Returns</a></li>
              <li><a href="#" className="hover:text-emerald-400 transition-colors">Warranty</a></li>
              <li><a href="#" className="hover:text-emerald-400 transition-colors">Affiliates</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-white mb-6 uppercase tracking-widest text-xs">Newsletter</h4>
            <p className="text-slate-400 text-sm mb-4 leading-relaxed">Join the tribe for exclusive drops and sustainability news.</p>
            <form className="space-y-3">
              <input 
                type="email" 
                placeholder="Email address" 
                className="w-full bg-slate-800 border-none rounded-lg px-4 py-3 text-sm focus:ring-2 focus:ring-emerald-500 outline-none"
              />
              <button className="w-full py-3 bg-orange-500 text-white font-bold rounded-lg hover:bg-orange-600 transition-all">
                Subscribe
              </button>
            </form>
          </div>
        </div>
        
        <div className="pt-10 border-t border-slate-800 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-slate-500 uppercase tracking-widest">
          <p>© 2024 VERDANT PEAK EQUIPMENT CO. ALL RIGHTS RESERVED.</p>
          <div className="flex gap-8">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
