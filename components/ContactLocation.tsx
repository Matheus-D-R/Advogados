import React from 'react';
import SectionTitle from './SectionTitle';
import { MapPin, Clock, Phone, Mail, MessageCircle } from 'lucide-react';
import { OFFICE_DETAILS } from '../constants';

const ContactLocation: React.FC = () => {
  return (
    <section id="contato" className="py-24 bg-slate-950">
      <div className="container mx-auto px-6 md:px-12">
        <SectionTitle 
          title="Localização e Atendimento" 
          subtitle="Entre em contato diretamente conosco para agendar sua consulta."
        />

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-24">
          {/* Info Side */}
          <div className="space-y-10">
            <div className="bg-slate-900 p-8 border border-slate-800 rounded-sm">
              <h3 className="text-2xl font-serif text-slate-100 mb-6">Informações de Contato</h3>
              
              <ul className="space-y-6">
                <li className="flex items-start gap-4">
                  <MapPin className="text-amber-500 mt-1" />
                  <div>
                    <strong className="block text-slate-200 uppercase tracking-wide text-sm mb-1">Endereço</strong>
                    <p className="text-slate-400">{OFFICE_DETAILS.address}</p>
                  </div>
                </li>
                <li className="flex items-start gap-4">
                  <Clock className="text-amber-500 mt-1" />
                  <div>
                    <strong className="block text-slate-200 uppercase tracking-wide text-sm mb-1">Horário</strong>
                    <p className="text-slate-400">{OFFICE_DETAILS.hours}</p>
                    <p className="text-amber-600/80 text-sm mt-1 italic">Atendimento presencial mediante agendamento.</p>
                  </div>
                </li>
                <li className="flex items-start gap-4">
                  <Phone className="text-amber-500 mt-1" />
                  <div>
                    <strong className="block text-slate-200 uppercase tracking-wide text-sm mb-1">Telefone / WhatsApp</strong>
                    <p className="text-slate-400">{OFFICE_DETAILS.phone}</p>
                  </div>
                </li>
                <li className="flex items-start gap-4">
                  <Mail className="text-amber-500 mt-1" />
                  <div>
                    <strong className="block text-slate-200 uppercase tracking-wide text-sm mb-1">E-mail</strong>
                    <p className="text-slate-400">{OFFICE_DETAILS.email}</p>
                  </div>
                </li>
              </ul>
            </div>

            {/* Map */}
            <div className="w-full h-64 md:h-80 bg-slate-800 rounded-sm overflow-hidden border border-slate-700">
               <iframe 
                src={OFFICE_DETAILS.mapEmbedUrl} 
                width="100%" 
                height="100%" 
                style={{ border: 0, filter: 'grayscale(100%) invert(90%)' }} 
                allowFullScreen={true} 
                loading="lazy" 
                referrerPolicy="no-referrer-when-downgrade"
                title="Mapa do Escritório"
              ></iframe>
            </div>
          </div>

          {/* Action Side (Replaces Form) */}
          <div className="flex flex-col justify-center">
            <div className="bg-white/5 p-10 border border-slate-800 rounded-sm text-center relative overflow-hidden">
              <div className="absolute top-0 right-0 p-4 opacity-5 pointer-events-none">
                <Phone size={120} />
              </div>

              <h3 className="text-3xl font-serif text-slate-100 mb-6 relative z-10">Agendamento Exclusivo</h3>
              <p className="text-slate-400 mb-10 font-light text-lg relative z-10 leading-relaxed">
                Para oferecer um atendimento mais ágil e personalizado, centralizamos nossos agendamentos através do WhatsApp e telefone.
                <br/><br/>
                Clique abaixo para falar diretamente com nossa equipe.
              </p>

              <div className="space-y-4 relative z-10">
                <a 
                  href={OFFICE_DETAILS.whatsappLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-3 w-full bg-green-700 text-white py-5 uppercase tracking-[0.15em] font-medium hover:bg-green-600 transition-all shadow-lg hover:shadow-green-900/20 rounded-sm group"
                >
                  <MessageCircle className="w-6 h-6 group-hover:scale-110 transition-transform" />
                  Agendar pelo WhatsApp
                </a>

                <a 
                  href={`tel:${OFFICE_DETAILS.phone.replace(/[^0-9]/g, '')}`}
                  className="flex items-center justify-center gap-3 w-full bg-transparent border border-amber-700 text-amber-500 py-5 uppercase tracking-[0.15em] font-medium hover:bg-amber-900/20 hover:text-amber-400 transition-colors rounded-sm"
                >
                  <Phone className="w-5 h-5" />
                  Ligar Agora
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactLocation;