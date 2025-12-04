import React from 'react';
import { MonitorPlay, Smartphone, PenTool } from 'lucide-react';

const TechPackage: React.FC = () => {
  return (
    <section className="py-20 bg-ebony text-white relative overflow-hidden">
      {/* Decorative Circles */}
      <div className="absolute -left-20 top-20 w-64 h-64 bg-tangerine rounded-full opacity-10 blur-3xl"></div>
      <div className="absolute right-0 bottom-0 w-96 h-96 bg-electric-blue rounded-full opacity-10 blur-3xl"></div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="mb-16 text-center">
          <h2 className="font-display text-4xl md:text-5xl uppercase mb-4">Pacote Inteligência Áurea</h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Um conjunto de ferramentas para você estudar com foco e organização, sem se perder em redes sociais.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          <div className="bg-white/5 border border-white/10 p-8 rounded-3xl hover:bg-white/10 transition-colors">
            <MonitorPlay className="w-12 h-12 text-electric-blue mb-6" />
            <h3 className="text-xl font-bold mb-3">Plataforma Áurea Prime</h3>
            <p className="text-gray-400 text-sm">Integrada ao Youtube, centralizando seus estudos em um ambiente focado.</p>
          </div>
          
          <div className="bg-white/5 border border-white/10 p-8 rounded-3xl hover:bg-white/10 transition-colors">
            <PenTool className="w-12 h-12 text-electric-blue mb-6" />
            <h3 className="text-xl font-bold mb-1">Fala, Áurea</h3>
            <p className="text-gray-400 text-sm font-medium">(Redação e Atualidades)</p>
          </div>

          <div className="bg-white/5 border border-white/10 p-8 rounded-3xl hover:bg-white/10 transition-colors">
            <Smartphone className="w-12 h-12 text-whatsapp mb-6" />
            <h3 className="text-xl font-bold mb-3">WhatsApp com a Iara</h3>
            <p className="text-gray-400 text-sm">Assistência para lembretes, organização e planejamento semanal.</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TechPackage;