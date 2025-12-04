import React from 'react';
import SectionHeader from './SectionHeader';

const ClassDetails: React.FC = () => {
  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-6">
        <SectionHeader title="Estrutura das Turmas" subtitle="Tudo pensado para o seu alto rendimento" />
        
        <div className="grid md:grid-cols-2 gap-8">
          <div className="space-y-8">
            <div className="bg-aurea-gray p-8 rounded-3xl border-l-8 border-electric-blue">
              <h3 className="font-display text-2xl uppercase mb-4 text-ebony">Formato das Aulas</h3>
              <ul className="space-y-3 text-gray-700">
                <li className="flex gap-2"><span className="font-bold text-electric-blue">•</span> Noturno presencial: de 19h às 22h, segunda, quarta e sexta</li>
                <li className="flex gap-2"><span className="font-bold text-electric-blue">•</span> Turma online com o mesmo cronograma, ao vivo</li>
              </ul>
            </div>

            <div className="bg-aurea-gray p-8 rounded-3xl border-l-8 border-tangerine">
              <h3 className="font-display text-2xl uppercase mb-4 text-ebony">Duração</h3>
              <p className="text-gray-700">Turma extensiva de março a novembro</p>
            </div>
          </div>

          <div className="space-y-8">
            <div className="bg-aurea-gray p-8 rounded-3xl border-l-8 border-ebony">
              <h3 className="font-display text-2xl uppercase mb-4 text-ebony">Materiais</h3>
              <ul className="space-y-3 text-gray-700">
                <li className="flex gap-2"><span className="font-bold text-ebony">•</span> Coleção Inteligência Áurea Unimontes 2026 com três volumes</li>
                <li className="flex gap-2"><span className="font-bold text-ebony">•</span> Material focado nas áreas gerais e em Biológicas, alinhado ao estilo da prova</li>
              </ul>
            </div>

            <div className="bg-aurea-gray p-8 rounded-3xl border-l-8 border-gray-400">
              <h3 className="font-display text-2xl uppercase mb-4 text-ebony">Cronograma Especial</h3>
              <ul className="space-y-3 text-gray-700">
                <li className="flex gap-2"><span className="font-bold text-gray-500">•</span> Diagnóstico Áurea Unimontes de 23 a 27 de fevereiro</li>
                <li className="flex gap-2"><span className="font-bold text-gray-500">•</span> Revisa Unimontes gratuito nas duas semanas anteriores à prova</li>
                <li className="flex gap-2"><span className="font-bold text-gray-500">•</span> Turma de Questões Unimontes de agosto a novembro, com foco em treino direcionado</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ClassDetails;