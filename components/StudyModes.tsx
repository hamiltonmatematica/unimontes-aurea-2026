import React from 'react';
import { MapPin, Monitor, Video } from 'lucide-react';
import SectionHeader from './SectionHeader';

const modes = [
  {
    icon: <MapPin className="w-10 h-10 text-electric-blue" />,
    title: "Presencial",
    desc: "A experiência completa de sala de aula, com contato direto com professores e colegas no ambiente Áurea."
  },
  {
    icon: <Monitor className="w-10 h-10 text-tangerine" />,
    title: "Online ao vivo",
    desc: "Assista às aulas em tempo real de onde estiver, interagindo e seguindo o mesmo ritmo da turma presencial."
  },
  {
    icon: <Video className="w-10 h-10 text-ebony" />,
    title: "Gravada",
    desc: "Acesse todo o conteúdo gravado com planejamento semanal para estudar no seu próprio horário e ritmo."
  }
];

const StudyModes: React.FC = () => {
  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-6">
        <SectionHeader title="Formas de Estudo" />
        
        <div className="grid md:grid-cols-3 gap-8 mb-12">
          {modes.map((mode, index) => (
            <div key={index} className="group p-8 rounded-3xl bg-gray-50 border border-gray-100 hover:border-electric-blue/30 hover:shadow-xl transition-all duration-300">
              <div className="mb-6 p-4 rounded-2xl bg-white shadow-sm inline-block group-hover:scale-110 transition-transform duration-300">
                {mode.icon}
              </div>
              <h3 className="font-display text-2xl uppercase mb-4 text-ebony">{mode.title}</h3>
              <p className="text-gray-600 leading-relaxed">{mode.desc}</p>
            </div>
          ))}
        </div>

        <p className="text-center text-gray-500 max-w-2xl mx-auto text-lg">
          O aluno escolhe como deseja estudar e recebe o mesmo padrão de acompanhamento, simulados, materiais e suporte.
        </p>
      </div>
    </section>
  );
};

export default StudyModes;