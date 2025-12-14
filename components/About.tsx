import React from 'react';
import SectionTitle from './SectionTitle';

const About: React.FC = () => {
  return (
    <section id="sobre" className="py-24 bg-slate-900">
      <div className="container mx-auto px-6 md:px-12">
        {/* Layout alterado para coluna única centralizada com foco no texto institucional */}
        <div className="max-w-4xl mx-auto">
          <SectionTitle 
            title="Sobre o Escritório" 
            centered={true}
            subtitle="Uma trajetória sólida construída com integridade, rigor técnico e resultados."
          />
          
          <div className="space-y-8 text-slate-300 font-light text-lg leading-relaxed text-justify">
            <p>
              Fundado com o propósito de elevar o padrão da advocacia em Ilha Solteira, nosso escritório consolidou-se como uma verdadeira referência jurídica na região. Nossa atuação é pautada por um rigor ético inegociável e uma busca incessante pela excelência técnica em cada demanda que assumimos.
            </p>
            
            <p>
              Mais do que advogados, somos estrategistas jurídicos. Compreendemos que cada processo carrega consigo a história, o patrimônio ou a liberdade de um indivíduo. Por isso, recusamos soluções padronizadas. Desenvolvemos estratégias personalizadas e artesanais, analisando minuciosamente cada detalhe processual para garantir a defesa mais robusta e eficaz possível.
            </p>

            <p>
              Nossa equipe mantém-se em constante atualização acadêmica, acompanhando as mais recentes jurisprudências dos Tribunais Superiores. Essa profundidade intelectual, aliada a uma prática forense combativa, nos permite enfrentar as causas mais complexas com segurança, autoridade e precisão.
            </p>

            {/* Destaque / Citação */}
            <div className="bg-slate-950/50 p-8 border-l-4 border-amber-600 rounded-r-sm my-10 shadow-lg">
              <p className="italic text-slate-400 font-serif text-xl text-center md:text-left leading-normal">
                “Atuamos com rigor técnico absoluto, responsabilidade e total compromisso com a defesa intransigente dos interesses de nossos clientes. A sua confiança e a proteção dos seus direitos são o nosso maior patrimônio.”
              </p>
            </div>

            <p>
              Seja no âmbito Criminal, Civil ou do Direito de Família, nosso compromisso é entregar não apenas um serviço jurídico de alta performance, mas também tranquilidade e segurança. Valorizamos a comunicação clara e transparente, mantendo o cliente informado e seguro em todas as etapas de sua jornada jurídica.
            </p>
          </div>

          {/* Stats Grid - Expandido para 3 colunas para equilíbrio visual */}
          <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8 border-t border-slate-800 pt-12 text-center">
            <div className="p-4">
              <span className="block text-5xl font-serif text-amber-500 mb-2">+15</span>
              <span className="text-xs uppercase tracking-[0.2em] text-slate-400 font-semibold">Anos de Experiência</span>
            </div>
            <div className="p-4 border-t md:border-t-0 md:border-l border-slate-800">
              <span className="block text-5xl font-serif text-amber-500 mb-2">Ref.</span>
              <span className="text-xs uppercase tracking-[0.2em] text-slate-400 font-semibold">Em Ilha Solteira</span>
            </div>
            <div className="p-4 border-t md:border-t-0 md:border-l border-slate-800">
              <span className="block text-5xl font-serif text-amber-500 mb-2">100%</span>
              <span className="text-xs uppercase tracking-[0.2em] text-slate-400 font-semibold">Compromisso Ético</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;