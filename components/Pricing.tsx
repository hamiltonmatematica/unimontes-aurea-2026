import React from 'react';
import SectionHeader from './SectionHeader';
import { PRICING_DATA, PRICING_FEATURES, RESERVATION_LINK } from '../constants';
import Button from './Button';
import { Star, CheckCircle2 } from 'lucide-react';

const Pricing: React.FC = () => {
  return (
    <section className="py-20 bg-gray-50" id="precos">
      <div className="container mx-auto px-6">
        <SectionHeader title="TABELA DE INVESTIMENTOS" subtitle="Escolha a modalidade ideal para o seu objetivo" />

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {PRICING_DATA.map((card, index) => (
            <div key={index} className="flex flex-col bg-white rounded-3xl p-6 shadow-lg border border-gray-100 hover:border-tangerine hover:shadow-xl transition-all duration-300 relative overflow-hidden group">
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-electric-blue to-tangerine transform origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-500"></div>

              <h3 className="font-display text-2xl uppercase text-ebony leading-none mb-3 h-14 flex items-end">
                {card.title}
              </h3>
              <p className="text-gray-500 text-sm mb-6 h-10 leading-tight">
                {card.subtitle}
              </p>

              {/* Feature List */}
              <div className="mb-6 space-y-2 border-t border-b border-gray-100 py-4">
                {PRICING_FEATURES.map((feature, idx) => (
                  <div key={idx} className="flex items-start gap-2">
                    <CheckCircle2 size={14} className="text-tangerine mt-0.5 flex-shrink-0" />
                    <span className="text-xs text-gray-600 leading-tight">{feature}</span>
                  </div>
                ))}
              </div>

              <div className="mt-auto">
                <div className="mb-6">
                  <p className="text-sm text-gray-400 uppercase font-semibold">À vista</p>
                  <p className="text-3xl font-bold text-electric-blue tracking-tight">{card.priceCash}</p>
                </div>

                <div className="mb-8">
                  <p className="text-sm text-gray-400 uppercase font-semibold">Parcelado</p>
                  <p className="text-xl font-bold text-ebony">{card.priceInstallment}</p>
                </div>

                <div className="space-y-3">
                  <Button href={card.linkCash} variant="primary" className="w-full text-sm">
                    Quero à vista com 30% de desconto
                  </Button>
                  <Button href={card.linkInstallment} variant="secondary" className="w-full text-sm">
                    Quero parcelado com 30% de desconto
                  </Button>
                </div>

                {/* The discount info is already covered in the feature list, but keeping the highlighted footer for emphasis on specific percentages if needed. 
                    However, since it's redundant with lines 6/7 of PRICING_FEATURES, we can keep it as a summary or visual highlight. */}
                <div className="mt-6 pt-6 border-t border-gray-100">
                  <div className="flex items-center gap-2 mb-2">
                    <Star size={14} className="text-tangerine fill-tangerine" />
                    <p className="text-xs font-bold text-tangerine uppercase tracking-wide">Promoção de Lançamento</p>
                  </div>
                  <p className="text-xs text-gray-600 mb-1">Confira os descontos aplicáveis para novos alunos e alunos Áurea na lista acima.</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Pricing;