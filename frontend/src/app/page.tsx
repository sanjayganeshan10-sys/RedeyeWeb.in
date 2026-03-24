import Head from 'next/head';
import Navigation from '@/components/Navigation';
import Hero from '@/components/Hero';
import Services from '@/components/Services';
import Portfolio from '@/components/Portfolio';
import Contact from '@/components/Contact';
import { Instagram, Linkedin, Twitter } from 'lucide-react';

export default function Home() {
  return (
    <main className="min-h-screen bg-transparent">
      <Navigation />
      <Hero />
      <Services />
      <Portfolio />
      <Contact />
      
      {/* Footer */}
      <footer className="border-t border-white/10 bg-black py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col items-center gap-6">
          <div className="flex space-x-6">
            <a href="https://x.com/RedeyeWeb?t=eBW2VknsAuFRMtAD-HZB2Q&s=08" target="_blank" rel="noopener noreferrer" className="p-3 rounded-full bg-white/5 text-gray-400 hover:text-white hover:bg-white/10 hover:shadow-[0_0_15px_rgba(255,255,255,0.5)] transition-all duration-300">
              <Twitter className="w-5 h-5 fill-current" />
              <span className="sr-only">Twitter (X)</span>
            </a>
            <a href="https://www.linkedin.com/in/redeye-web-78310a388?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app" target="_blank" rel="noopener noreferrer" className="p-3 rounded-full bg-white/5 text-gray-400 hover:text-[#0A66C2] hover:bg-[#0A66C2]/10 hover:shadow-[0_0_15px_rgba(10,102,194,0.5)] transition-all duration-300">
              <Linkedin className="w-5 h-5 fill-current" />
              <span className="sr-only">LinkedIn</span>
            </a>
            <a href="https://www.instagram.com/red_eye_web.in?igsh=MXdkZXluNHJ1ZDJoeQ==" target="_blank" rel="noopener noreferrer" className="p-3 rounded-full bg-white/5 text-gray-400 hover:text-[#E1306C] hover:bg-[#E1306C]/10 hover:shadow-[0_0_15px_rgba(225,48,108,0.5)] transition-all duration-300">
              <Instagram className="w-5 h-5" />
              <span className="sr-only">Instagram</span>
            </a>
          </div>
          <p className="text-gray-500 text-sm text-center">
            © {new Date().getFullYear()} RedEyeWeb.
          </p>
        </div>
      </footer>
    </main>
  );
}
