"use client";

import React, { useEffect, useState } from 'react';
import { ExternalLink } from 'lucide-react';

interface Project {
  id: number;
  project_name: string;
  client_name: string;
  description: string;
  main_image_url: string;
  live_site_url: string;
}

const Portfolio = () => {
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchProjects = async () => {
      try {
        const res = await fetch('/api/projects');
        if (!res.ok) throw new Error('Failed to fetch from backend API');
        const data = await res.json();
        setProjects(data);
      } catch (err: unknown) {
        console.error(err);
        setError('Could not load projects. Make sure the backend is running.');
      } finally {
        setLoading(false);
      }
    };
    fetchProjects();
  }, []);

  return (
    <section id="portfolio" className="py-24 relative bg-black">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(220,38,38,0.05)_0%,transparent_50%)]"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 border-b border-white/10 pb-8">
          <div>
            <h2 className="text-sm font-bold tracking-[0.2em] text-electric-blue uppercase mb-2">Previous Work</h2>
            <h3 className="text-4xl md:text-5xl font-extrabold text-white">Digital Archives</h3>
          </div>
          <p className="text-gray-400 font-light max-w-md mt-4 md:mt-0 md:text-right">
            A selection of high-performance web applications built for scale and aesthetic impact.
          </p>
        </div>

        {loading && (
          <div className="flex justify-center items-center py-20">
            <div className="w-12 h-12 border-4 border-crimson-red border-t-transparent rounded-full animate-spin"></div>
          </div>
        )}

        {error && (
          <div className="text-center py-20 text-red-400 glass-card">
            {error}
          </div>
        )}

        {!loading && !error && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project) => (
              <div key={project.id} className="group relative rounded-xl overflow-hidden glass-card p-0 flex flex-col h-full border border-white/10">
                
                {/* Image Placeholder if url fails or is pseudo */}
                <div className="h-48 bg-obsidian-800 relative overflow-hidden">
                   <div className="absolute inset-0 bg-gradient-to-t from-obsidian-900 to-transparent z-10"></div>
                   {/* In a real scenario we'd use Next/Image, but here we just use background colors or simple img tag */}
                   <div className="absolute inset-0 opacity-40 mix-blend-overlay bg-[url('https://images.unsplash.com/photo-1550745165-9bc0b252726f?q=80&w=600&auto=format&fit=crop')] bg-cover bg-center transition-transform duration-700 group-hover:scale-110"></div>
                   <div className="absolute top-4 left-4 z-20 px-3 py-1 bg-black/60 rounded-full text-xs font-semibold text-white backdrop-blur-md border border-white/10">
                     {project.client_name}
                   </div>
                </div>

                <div className="p-6 flex flex-col flex-grow">
                  <h4 className="text-2xl font-bold text-white mb-2">{project.project_name}</h4>
                  <p className="text-gray-400 text-sm mb-6 flex-grow">{project.description}</p>
                  
                  <a href={project.live_site_url} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 text-electric-blue hover:text-electric-glow transition-colors font-medium">
                    View Deployment <ExternalLink size={16} />
                  </a>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default Portfolio;
