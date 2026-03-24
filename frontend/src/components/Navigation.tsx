import React from 'react';
import Image from 'next/image';

const Navigation = () => {
  return (
    <nav className="fixed w-full z-50 top-0 left-0 border-b border-white/5 bg-obsidian-900/60 backdrop-blur-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <div className="flex-shrink-0 flex items-center gap-2 cursor-pointer group">
            <div className="relative w-12 h-12 rounded-full border border-crimson-red/50 shadow-[0_0_15px_rgba(255,0,0,0.8)] animate-pulse-glow flex items-center justify-center bg-black overflow-hidden">
               <Image src="/logo.jpg" alt="RedEyeWeb Logo" fill sizes="48px" className="object-cover" priority />
            </div>
            <span className="text-xl font-bold tracking-widest text-white glow-text-red group-hover:text-crimson-red transition-colors">
              REDEYEWEB
            </span>
          </div>
          
          {/* Desktop Menu */}
          <div className="hidden md:flex space-x-8 items-center">
            <a href="#services" className="text-gray-300 hover:text-white transition-colors text-sm uppercase tracking-wider">Services</a>
            <a href="#portfolio" className="text-gray-300 hover:text-white transition-colors text-sm uppercase tracking-wider">Portfolio</a>
            <a href="#contact" className="px-6 py-2 rounded-full bg-crimson-red text-white text-sm uppercase tracking-wider font-bold shadow-[0_0_15px_rgba(239,68,68,0.5)] hover:bg-crimson-glow hover:shadow-[0_0_25px_rgba(239,68,68,0.8)] transition-all duration-300">
              Get Started
            </a>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navigation;
