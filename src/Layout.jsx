import { useState } from "react";
import { Link } from "react-router-dom";
import { createPageUrl } from "@/utils";

export default function Layout({ children, currentPageName }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#0F0616]">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,600;1,300;1,400&family=Jost:wght@200;300;400&family=Outfit:wght@300;400;500&family=Alex+Brush&family=Tangerine:wght@400;700&display=swap');

        body {
          font-family: 'Jost', sans-serif;
          background-color: #0F0616;
          color: white;
        }
        section {
          background-color: #0F0616;
        }
        .font-serif {
          font-family: 'Cormorant Garamond', Georgia, serif;
        }
        h1, h2, h3, h4, h5, h6 {
          font-family: 'Outfit', sans-serif;
          font-weight: 300;
          letter-spacing: 0.04em;
        }
        .font-serif h1, .font-serif h2, .font-serif h3,
        h1.font-serif, h2.font-serif, h3.font-serif {
          font-family: 'Cormorant Garamond', Georgia, serif;
        }

        html {
          scroll-behavior: smooth;
        }

        section {
          position: relative;
        }

        section::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          height: 1px;
          background: linear-gradient(to right, transparent, rgba(201, 168, 76, 0.2), transparent);
        }

        h1, h2, h3 {
          text-shadow: 0 0 30px rgba(201, 168, 76, 0.1), 0 0 60px rgba(255, 255, 255, 0.05);
        }

        a {
          position: relative;
        }

        a::after {
          content: '';
          position: absolute;
          bottom: -2px;
          left: 0;
          width: 0;
          height: 1px;
          background: linear-gradient(to right, #c9a84c, rgba(201, 168, 76, 0.3));
          transition: width 0.3s ease;
        }

        a:hover::after {
          width: 100%;
        }
      `}</style>

      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 px-8 py-5 flex justify-between items-center">
        <div className="absolute inset-0 bg-gradient-to-b from-[#0F0616]/80 to-transparent backdrop-blur-sm" style={{zIndex: -1}} />
        <button
          className="flex items-center md:cursor-default"
          onClick={() => setMobileMenuOpen(prev => !prev)}
        >
          <img src="https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/69a771ec063bb995248daec8/eff928fe1_f45632ff-e292-4a26-9bff-a2dfdf934d00.png" alt="Logo" className="h-28 w-auto object-contain" />
        </button>
        <div className="hidden md:flex gap-10 text-xs tracking-[0.3em] uppercase text-white/60">
          <a href="#about" className="hover:text-[#c9a84c] transition-colors">About</a>
          <a href="#portfolio" className="hover:text-[#c9a84c] transition-colors">Portfolio</a>
          <a href="#vision" className="hover:text-[#c9a84c] transition-colors">Vision</a>
          <a href="#contact" className="hover:text-[#c9a84c] transition-colors">Contact</a>
        </div>
        {/* Mobile menu */}
        {mobileMenuOpen && (
          <div className="md:hidden absolute top-full left-0 right-0 bg-[#0F0616]/95 backdrop-blur-sm flex flex-col items-center gap-6 py-8 text-xs tracking-[0.3em] uppercase text-white/60">
            <a href="#about" onClick={() => setMobileMenuOpen(false)} className="hover:text-[#c9a84c] transition-colors">About</a>
            <a href="#portfolio" onClick={() => setMobileMenuOpen(false)} className="hover:text-[#c9a84c] transition-colors">Portfolio</a>
            <a href="#vision" onClick={() => setMobileMenuOpen(false)} className="hover:text-[#c9a84c] transition-colors">Vision</a>
            <a href="#contact" onClick={() => setMobileMenuOpen(false)} className="hover:text-[#c9a84c] transition-colors">Contact</a>
          </div>
        )}
      </nav>

      {children}
    </div>
  );
}