import React from 'react';
import { RESERVATION_LINK } from '../constants';
import Button from './Button';
import { ArrowRight } from 'lucide-react';

const Reservation: React.FC = () => {
  return (
    <section className="py-20 px-6">
      <div className="container mx-auto">
        <div className="bg-ebony rounded-[3rem] p-12 md:p-20 text-center relative overflow-hidden">
          {/* Decorative background elements */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-electric-blue rounded-full opacity-20 blur-[80px] translate-x-1/2 -translate-y-1/2"></div>
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-tangerine rounded-full opacity-20 blur-[80px] -translate-x-1/2 translate-y-1/2"></div>
          
          <div className="relative z-10 max-w-3xl mx-auto">
            <h2 className="font-display text-4xl md:text-6xl text-white uppercase mb-6 leading-tight">
              Garanta sua vaga nas <br /> Turmas Unimontes 2026
            </h2>
                <p className="text-gray-300 text-xl mb-10">
                  Reserve sua vaga até 31 de dezembro e garanta descontos especiais.
                </p>
                <ul className="text-gray-300 text-xl mb-10 space-y-1">
                  <li>30% de desconto até 31/12 para alunos novos</li>
                  <li>50% de desconto até 31/12 para alunos Áurea</li>
                </ul>

            <Button href={RESERVATION_LINK} variant="primary" className="text-lg px-12 py-5" icon={<ArrowRight />}>
              Reservar agora com desconto
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Reservation;