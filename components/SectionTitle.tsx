import React from 'react';

interface SectionTitleProps {
  title: string;
  subtitle?: string;
  centered?: boolean;
}

const SectionTitle: React.FC<SectionTitleProps> = ({ title, subtitle, centered = true }) => {
  return (
    <div className={`mb-12 ${centered ? 'text-center' : 'text-left'}`}>
      <h2 className="text-3xl md:text-4xl font-serif text-slate-100 uppercase tracking-widest mb-4">
        {title}
      </h2>
      <div className={`h-1 w-24 bg-amber-600 mb-6 ${centered ? 'mx-auto' : ''}`}></div>
      {subtitle && (
        <p className="text-slate-400 max-w-2xl mx-auto text-lg font-light leading-relaxed">
          {subtitle}
        </p>
      )}
    </div>
  );
};

export default SectionTitle;