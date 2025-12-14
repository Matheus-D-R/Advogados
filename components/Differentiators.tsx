import React from 'react';
import SectionTitle from './SectionTitle';
import { ShieldCheck, UserCheck, Award, MapPin } from 'lucide-react';
import { Feature } from '../types';

const features: Feature[] = [
  {
    title: "Ética e Transparência",
    description: "Relação advogado-cliente baseada na verdade real dos fatos e na clareza sobre riscos e possibilidades.",
    icon: ShieldCheck
  },
  {
    title: "Atendimento Personalizado",
    description: "Não tratamos processos como números. Cada estratégia é desenhada sob medida para o caso concreto.",
    icon: UserCheck
  },
  {
    title: "Profissionais Qualificados",
    description: "Equipe em constante atualização acadêmica e prática para oferecer a melhor tese defensiva.",
    icon: Award
  },
  {
    title: "Referência Local",
    description: "Profundo conhecimento do judiciário local e tradição consolidada na comarca de Ilha Solteira.",
    icon: MapPin
  }
];

const Differentiators: React.FC = () => {
  return (
    <section id="diferenciais" className="py-24 bg-slate-900 relative overflow-hidden">
      {/* Decorative background element */}
      <div className="absolute top-0 right-0 w-1/3 h-full bg-gradient-to-l from-slate-800/20 to-transparent pointer-events-none"></div>

      <div className="container mx-auto px-6 md:px-12 relative z-10">
        <SectionTitle 
          title="Por Que Nos Escolher" 
          subtitle="O escritório referência em advocacia de alto nível na cidade."
        />

        <div className="grid md:grid-cols-2 gap-12 mt-16">
          {features.map((feature, index) => (
            <div key={index} className="flex gap-6 items-start">
              <div className="shrink-0 p-3 bg-slate-950 border border-amber-900/30 rounded-md">
                <feature.icon className="w-6 h-6 text-amber-500" />
              </div>
              <div>
                <h4 className="text-xl font-serif text-slate-200 mb-2">{feature.title}</h4>
                <p className="text-slate-400 font-light leading-relaxed">
                  {feature.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Differentiators;