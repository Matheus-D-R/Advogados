import React, { useState, useEffect } from 'react';
import { Menu, X, Scale } from 'lucide-react';
import { NAV_ITEMS, OFFICE_DETAILS } from '../constants';

const Header: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ease-in-out border-b ${
        isScrolled 
          ? 'bg-slate-950/95 backdrop-blur-md border-slate-800 py-3 shadow-lg' 
          : 'bg-transparent border-transparent py-6'
      }`}
    >
      <div className="container mx-auto px-6 md:px-12 flex justify-between items-center">
        {/* Logo */}
        <div className="flex items-center gap-3">
            <div className="bg-amber-700/20 p-2 rounded-full border border-amber-600/30">
                <Scale className="w-6 h-6 text-amber-500" />
            </div>
            <div className="flex flex-col">
                <span className="font-serif text-lg md:text-xl text-slate-100 tracking-wider font-semibold leading-none">
                {OFFICE_DETAILS.name.toUpperCase()}
                </span>
                <span className="text-[10px] text-amber-500 tracking-[0.2em] uppercase font-bold">
                    Ilha Solteira • SP
                </span>
            </div>
        </div>

        {/* Desktop Nav */}
        <nav className="hidden md:flex gap-8 items-center">
          {NAV_ITEMS.map((item) => (
            <a 
              key={item.label}
              href={item.href}
              className="text-sm uppercase tracking-widest text-slate-300 hover:text-amber-500 transition-colors duration-300 font-medium"
            >
              {item.label}
            </a>
          ))}
          <a 
            href="#contato"
            className="px-6 py-2 border border-amber-600 text-amber-500 text-xs uppercase tracking-widest hover:bg-amber-600 hover:text-white transition-all duration-300 rounded-sm"
          >
            Agendar
          </a>
        </nav>

        {/* Mobile Toggle */}
        <button 
          className="md:hidden text-slate-200"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden absolute top-full left-0 w-full bg-slate-950 border-b border-slate-800 p-6 flex flex-col gap-6 shadow-2xl">
          {NAV_ITEMS.map((item) => (
            <a 
              key={item.label}
              href={item.href}
              className="text-center text-slate-300 hover:text-amber-500 uppercase tracking-widest py-2 border-b border-slate-800 last:border-0"
              onClick={() => setMobileMenuOpen(false)}
            >
              {item.label}
            </a>
          ))}
        </div>
      )}
    </header>
  );
};

export default Header;