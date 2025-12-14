import React from 'react';
import SectionTitle from './SectionTitle';
import { Gavel, Scale, Users, ShieldAlert } from 'lucide-react';
import { PracticeArea } from '../types';

const areas: PracticeArea[] = [
  {
    title: "Direito Criminal",
    description: "Defesa técnica especializada em inquéritos policiais e ações penais, garantindo o pleno exercício do contraditório e da ampla defesa.",
    icon: ShieldAlert
  },
  {
    title: "Direito Penal",
    description: "Atuação estratégica em todas as fases processuais, desde a audiência de custódia até os tribunais superiores, focada na liberdade.",
    icon: Gavel
  },
  {
    title: "Direito Civil",
    description: "Soluções jurídicas para conflitos patrimoniais, contratuais e obrigacionais, visando a segurança jurídica e a reparação de danos.",
    icon: Scale
  },
  {
    title: "Direito de Família",
    description: "Condução humanizada em processos de separação, divórcio, guarda e pensão, priorizando a resolução consensual sempre que possível.",
    icon: Users
  }
];

const PracticeAreas: React.FC = () => {
  return (
    <section id="atuacao" className="py-24 bg-slate-950">
      <div className="container mx-auto px-6 md:px-12">
        <SectionTitle 
          title="Áreas de Atuação" 
          subtitle="Expertise jurídica multidisciplinar para demandas complexas."
        />

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {areas.map((area, index) => (
            <div 
              key={index} 
              className="group relative bg-slate-900 p-8 border border-slate-800 hover:border-amber-700 transition-all duration-500 hover:-translate-y-2 rounded-sm"
            >
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-amber-700 to-amber-500 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              
              <div className="mb-6 inline-block p-4 bg-slate-950 rounded-full border border-slate-800 group-hover:border-amber-600/30 transition-colors">
                <area.icon className="w-8 h-8 text-amber-500" />
              </div>

              <h3 className="text-xl font-serif text-slate-100 mb-4 group-hover:text-amber-500 transition-colors">
                {area.title}
              </h3>
              
              <p className="text-slate-400 text-sm leading-relaxed text-justify">
                {area.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PracticeAreas;