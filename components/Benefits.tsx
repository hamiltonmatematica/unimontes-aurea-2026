import React from 'react';
import { BookOpen, PenTool, FileCheck, CalendarCheck, RefreshCw, Layers } from 'lucide-react';
import SectionHeader from './SectionHeader';

const benefits = [
  { icon: <BookOpen />, text: "Material gratuito sem taxa" },
  { icon: <PenTool />, text: "Curso de redação com bolsa de 100 por cento" },
  { icon: <FileCheck />, text: "Simulados completos e compactos focados na banca Unimontes" },
  { icon: <CalendarCheck />, text: "Diagnóstico Áurea Unimontes em fevereiro" },
  { icon: <RefreshCw />, text: "Revisa Unimontes gratuito nas duas semanas que antecedem a prova" },
  { icon: <Layers />, text: "Turma de Questões Unimontes de agosto a novembro sem custo adicional" },
];

const Benefits: React.FC = () => {
  return (
    <section className="py-20 bg-gray-50">
      <div className="container mx-auto px-6">
        <SectionHeader title="Benefícios Gerais 2026" subtitle="Vantagens exclusivas para todos os alunos Unimontes Áurea" />
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {benefits.map((item, index) => (
            <div key={index} className="flex items-start gap-4 p-6 bg-white rounded-2xl shadow-sm hover:shadow-md transition-shadow">
              <div className="p-3 bg-electric-blue/10 text-electric-blue rounded-xl">
                {React.cloneElement(item.icon as React.ReactElement, { size: 24 })}
              </div>
              <p className="font-medium text-ebony pt-2">{item.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Benefits;