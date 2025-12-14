import React from 'react';
import { ChevronDown } from 'lucide-react';

const Hero: React.FC = () => {
  return (
    <section id="hero" className="relative h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1464059780743-961655387b90?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80" 
          alt="Escritório de Advocacia" 
          className="w-full h-full object-cover opacity-30"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-slate-950/80 via-slate-950/60 to-slate-950"></div>
      </div>

      <div className="container mx-auto px-6 relative z-10 text-center">
        <div className="inline-block mb-6 px-4 py-1 border border-amber-600/50 rounded-full bg-slate-900/50 backdrop-blur-sm">
            <span className="text-amber-500 text-xs uppercase tracking-[0.2em] font-semibold">
                Excelência & Tradição
            </span>
        </div>
        
        <h1 className="text-4xl md:text-6xl lg:text-7xl font-serif text-slate-100 leading-tight mb-8">
          O Escritório de Advocacia <br />
          <span className="italic text-amber-600/90 font-light">Mais Respeitado</span> de <br />
          Ilha Solteira
        </h1>

        <p className="max-w-2xl mx-auto text-lg md:text-xl text-slate-300 font-light mb-12 leading-relaxed">
          Atuação estratégica, ética e eficaz nas principais áreas do Direito. 
          Defendendo seus interesses com rigor técnico absoluto.
        </p>

        <a 
          href="#contato"
          className="inline-block px-10 py-4 bg-amber-700 text-white text-sm uppercase tracking-[0.15em] hover:bg-amber-600 transition-all duration-300 shadow-[0_0_20px_rgba(180,83,9,0.3)] hover:shadow-[0_0_30px_rgba(180,83,9,0.5)] rounded-sm"
        >
          Agendar Atendimento
        </a>
      </div>

      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce text-slate-500">
        <ChevronDown size={32} />
      </div>
    </section>
  );
};

export default Hero;