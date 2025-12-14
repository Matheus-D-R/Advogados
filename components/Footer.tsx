import React from 'react';
import { Scale } from 'lucide-react';
import { OFFICE_DETAILS } from '../constants';

const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-950 border-t border-slate-900 pt-16 pb-8">
      <div className="container mx-auto px-6 md:px-12 text-center">
        
        <div className="flex justify-center items-center gap-3 mb-8">
          <Scale className="w-8 h-8 text-amber-700" />
          <span className="font-serif text-xl text-slate-300 tracking-wider">
            {OFFICE_DETAILS.name.toUpperCase()}
          </span>
        </div>

        <p className="text-slate-500 text-sm mb-8 max-w-md mx-auto">
          {OFFICE_DETAILS.address}
        </p>

        <div className="w-16 h-px bg-slate-800 mx-auto mb-8"></div>

        <p className="text-slate-600 text-xs max-w-2xl mx-auto mb-6 leading-relaxed">
          Este site tem caráter meramente informativo e não constitui consulta jurídica, em estrita observância ao Código de Ética e Disciplina da OAB (Ordem dos Advogados do Brasil). O uso deste site não estabelece vínculo de advogado e cliente.
        </p>

        <p className="text-slate-700 text-[10px] uppercase tracking-wider">
          &copy; {new Date().getFullYear()} {OFFICE_DETAILS.name}. Todos os direitos reservados.
        </p>
      </div>
    </footer>
  );
};

export default Footer;