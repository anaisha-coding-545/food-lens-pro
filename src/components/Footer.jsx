import React from 'react';
import { Apple, Heart, Shield, Sparkles, ExternalLink } from 'lucide-react';

export default function Footer({ onOpenHowItWorks, onOpenAbout, onResetToHome }) {
  return (
    <footer className="bg-stone-900 text-stone-300 pt-16 pb-12 border-t border-stone-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 pb-12 border-b border-stone-800">
          
          {/* Brand Info */}
          <div className="md:col-span-2 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-brand-600 flex items-center justify-center text-white shadow-md shadow-brand-600/30">
                <Apple className="w-6 h-6" />
              </div>
              <span className="font-black text-2xl tracking-tight text-white">
                Food<span className="text-brand-400">Lens</span>
              </span>
            </div>
            
            <p className="text-sm text-stone-400 max-w-md leading-relaxed">
              Empowering consumers to look beyond catchy marketing claims on packaged foods. 
              Understand nutritional advantages, flagged ingredients, and instant health scores at a glance.
            </p>

            <div className="flex items-center gap-2 text-xs text-stone-400">
              <span className="w-2 h-2 rounded-full bg-brand-500 animate-pulse" />
              <span>Know What You Eat • 100% Free Food Transparency</span>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-stone-100">Quick Links</h4>
            <ul className="space-y-2 text-sm text-stone-400">
              <li>
                <button 
                  onClick={onResetToHome}
                  className="hover:text-brand-400 transition-colors"
                >
                  Home
                </button>
              </li>
              <li>
                <button 
                  onClick={onOpenHowItWorks}
                  className="hover:text-brand-400 transition-colors"
                >
                  How It Works
                </button>
              </li>
              <li>
                <button 
                  onClick={onOpenAbout}
                  className="hover:text-brand-400 transition-colors"
                >
                  About FoodLens
                </button>
              </li>
              <li>
                <button 
                  onClick={onResetToHome}
                  className="hover:text-brand-400 transition-colors"
                >
                  Sample Demo Products
                </button>
              </li>
            </ul>
          </div>

          {/* Categories analyzed */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-stone-100">Categories Covered</h4>
            <ul className="space-y-2 text-sm text-stone-400">
              <li>Packaged Snacks & Crisps</li>
              <li>Biscuits, Cookies & Granola</li>
              <li>Chocolates & Confectionery</li>
              <li>Instant Noodles & Meals</li>
              <li>Packaged Fruit Juices & Sodas</li>
              <li>Dairy, Yogurts & Cereals</li>
            </ul>
          </div>

        </div>

        {/* Bottom bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-stone-400">
          <p>© {new Date().getFullYear()} FoodLens – Smart Food Analyzer. All rights reserved.</p>
          <div className="flex items-center gap-1 text-stone-400">
            <span>Built for healthier lifestyles with</span>
            <Heart className="w-3.5 h-3.5 text-rose-500 fill-rose-500" />
            <span>and transparent food data</span>
          </div>
        </div>

      </div>
    </footer>
  );
}
