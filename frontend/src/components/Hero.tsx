import React from 'react';
import Image from 'next/image';

const Hero = () => {
  return (
    <div className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Background Elements */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(37,99,235,0.05)_0%,rgba(0,0,0,1)_100%)]"></div>
      
      {/* Grid Pattern */}
      <div className="absolute inset-0 opacity-10 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:40px_40px]"></div>

      {/* Falling Data Streams (CSS driven) */}
      <div className="absolute inset-0 overflow-hidden opacity-50">
         <div className="data-stream left-[10%]" style={{ animationDelay: '0s' }}></div>
         <div className="data-stream left-[30%]" style={{ animationDelay: '1.5s' }}></div>
         <div className="data-stream left-[70%]" style={{ animationDelay: '0.8s' }}></div>
         <div className="data-stream left-[90%]" style={{ animationDelay: '2.1s' }}></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          
          {/* Text Content */}
          <div className="text-center lg:text-left space-y-8">
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight text-white uppercase">
              REDEYEWEB: <br/>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-crimson-red to-crimson-glow glow-text-red">
                Digital Insight, <br/> Precision Code.
              </span>
            </h1>
            <p className="mt-4 text-xl sm:text-2xl text-gray-400 font-light tracking-wide max-w-2xl mx-auto lg:mx-0">
              PREMIUM BACKEND & FULL-STACK DEVELOPMENT.
            </p>
            <div className="pt-4 flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <a href="#contact" className="px-8 py-4 rounded-lg bg-electric-blue text-white text-lg font-bold shadow-[0_0_20px_rgba(37,99,235,0.4)] hover:shadow-[0_0_30px_rgba(37,99,235,0.7)] hover:bg-electric-glow transition-all duration-300">
                Start Framework
              </a>
              <a href="#portfolio" className="px-8 py-4 rounded-lg border border-white/20 text-white text-lg font-bold hover:bg-white/5 transition-all duration-300 backdrop-blur-sm">
                View Archives
              </a>
            </div>
          </div>

          {/* 3D Glowing Eye Graphic (CSS/DOM based for performance) */}
          <div className="relative h-[400px] sm:h-[500px] flex items-center justify-center mt-12 lg:mt-0">
            {/* Outer Rotating Elements (Obsidian Shards / Wireframes simulation) */}
            <div className="orbit-ring w-[350px] h-[350px] sm:w-[450px] sm:h-[450px]" style={{ animationDuration: '20s' }}></div>
            <div className="orbit-ring w-[300px] h-[300px] sm:w-[380px] sm:h-[380px] border-crimson-red/20 border-dashed" style={{ animationDuration: '15s', animationDirection: 'reverse' }}></div>
            <div className="orbit-ring w-[250px] h-[250px] sm:w-[320px] sm:h-[320px] border-white/10" style={{ animationDuration: '10s' }}></div>
            
            {/* Core Eye using Custom Image */}
            <div className="w-[250px] h-[250px] sm:w-[320px] sm:h-[320px] rounded-full shadow-[0_0_50px_rgba(255,0,0,0.8)] z-20 overflow-hidden relative border border-crimson-red/30 animate-pulse-glow flex items-center justify-center">
               <Image src="/logo.jpg" alt="RedEyeWeb Logo" fill sizes="(max-width: 640px) 250px, 320px" className="object-cover" priority />
            </div>

            {/* Glowing Backdrop */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-crimson-red/20 rounded-full blur-[80px] z-0"></div>
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-48 bg-electric-blue/10 rounded-full blur-[60px] mix-blend-screen z-0"></div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Hero;
