import React from 'react';
import { Database, Server, Code2, Cpu } from 'lucide-react';

const services = [
  {
    title: 'Custom REST APIs',
    description: 'High-performance backend systems built with Node.js & Express, ensuring secure data flow and minimal latency.',
    icon: <Server className="w-8 h-8 text-electric-blue" />
  },
  {
    title: 'Database Architecture',
    description: 'Robust PostgreSQL design with optimized queries for scaling enterprise-level applications effortlessly.',
    icon: <Database className="w-8 h-8 text-crimson-red" />
  },
  {
    title: 'Modern Frontend',
    description: 'Dynamic, SSR/SSG Next.js applications featuring cinematic UI, glassmorphism, and complex state management.',
    icon: <Code2 className="w-8 h-8 text-electric-blue" />
  },
  {
    title: 'System Integration',
    description: 'Seamless third-party API connections, payment gateways, and cloud deployment pipelines.',
    icon: <Cpu className="w-8 h-8 text-crimson-red" />
  }
];

const Services = () => {
  return (
    <section id="services" className="py-24 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-sm font-bold tracking-[0.2em] text-crimson-red uppercase mb-2">Our Capabilities</h2>
          <h3 className="text-4xl md:text-5xl font-extrabold text-white">Engineering Excellence</h3>
          <div className="w-24 h-1 bg-gradient-to-r from-electric-blue to-crimson-red mx-auto mt-6 rounded-full"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => (
            <div key={index} className="glass-card hover:-translate-y-2 transition-transform duration-300 group cursor-default relative overflow-hidden">
               {/* Hover Glow */}
               <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
               
               <div className="p-4 rounded-full bg-black/50 inline-block mb-6 shadow-inner border border-white/5">
                 {service.icon}
               </div>
               <h4 className="text-xl font-bold text-white mb-3 tracking-wide">{service.title}</h4>
               <p className="text-gray-400 font-light leading-relaxed">
                 {service.description}
               </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
