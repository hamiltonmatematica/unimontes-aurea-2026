import React from 'react';
import { CheckCircle2 } from 'lucide-react';
import { UNIMONTES_BENEFITS } from '../constants';

const About: React.FC = () => {
  return (
    <section className="bg-tangerine py-20 text-white">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-5">
            <h2 className="font-display text-5xl md:text-6xl uppercase leading-none mb-6">
              Unimontes <br />
              <span className="text-ebony">Foco Regional</span>
            </h2>
            <p className="text-xl font-medium leading-relaxed opacity-90">
              Preparação específica com material exclusivo e simulados direcionados para a banca da Unimontes.
            </p>
            <div className="mt-8 p-6 bg-white/10 rounded-2xl backdrop-blur-sm border border-white/20">
              <p className="font-semibold text-lg">O diferencial Áurea:</p>
              <p className="mt-2 text-sm opacity-90">Entendemos a banca como ninguém. Não é apenas estudar o conteúdo, é saber como ele é cobrado especificamente neste vestibular.</p>
            </div>
          </div>
          
          <div className="lg:col-span-7">
            <ul className="grid md:grid-cols-2 gap-y-4 gap-x-8">
              {UNIMONTES_BENEFITS.map((item, index) => (
                <li key={index} className="flex items-start gap-3">
                  <CheckCircle2 className="flex-shrink-0 w-6 h-6 text-ebony mt-0.5" />
                  <span className="text-lg leading-tight">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;