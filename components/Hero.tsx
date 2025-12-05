import React from 'react';
import { RESERVATION_LINK } from '../constants';
import Button from './Button';
import { ChevronRight } from 'lucide-react';

const Hero: React.FC = () => {
  return (
    <section className="relative min-h-[90vh] bg-ebony flex items-center overflow-hidden">
      {/* Abstract Background Shapes */}
      <div className="absolute top-0 right-0 w-[50vw] h-[50vw] bg-electric-blue rounded-full opacity-20 blur-3xl transform translate-x-1/3 -translate-y-1/3 pointer-events-none"></div>
      <div className="absolute bottom-0 left-0 w-[40vw] h-[40vw] bg-tangerine rounded-full opacity-10 blur-3xl transform -translate-x-1/3 translate-y-1/3 pointer-events-none"></div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          <span className="inline-block py-1 px-3 rounded-full bg-white/10 text-white text-sm font-semibold mb-6 tracking-wider uppercase border border-white/20">
            Turma 2026
          </span>
          <h1 className="font-display text-6xl md:text-8xl lg:text-9xl text-white uppercase leading-[0.9] tracking-tight mb-8">
            Unimontes <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-electric-blue to-tangerine">
              Áurea 2026
            </span>
          </h1>
          
          <h2 className="text-xl md:text-2xl text-gray-300 mb-6 font-medium">
            Preparação específica com material exclusivo e simulados direcionados para a banca da Unimontes
          </h2>

          <p className="text-lg text-gray-400 mb-10 max-w-2xl mx-auto leading-relaxed">
            Turmas em três formatos, foco regional, simulados próprios, material pensado para a prova e um pacote tecnológico para você estudar com organização e constância.
          </p>

          <Button href={RESERVATION_LINK} variant="primary" className="text-lg px-10 py-4" icon={<ChevronRight size={20} />}>
            Reservar vaga com o desconto especial
          </Button>
        </div>
      </div>
    </section>
  );
};

export default Hero;