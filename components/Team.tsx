import React from 'react';
import { TEAM_DATA } from '../constants';
import Button from './Button';
import { MessageCircle } from 'lucide-react';
import SectionHeader from './SectionHeader';

const Team: React.FC = () => {
  return (
    <section className="py-20 bg-gray-50">
      <div className="container mx-auto px-6">
         <SectionHeader title="Fale Conosco" subtitle="Nosso time está pronto para tirar suas dúvidas" />

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {TEAM_DATA.map((member, index) => (
            <div key={index} className="bg-white p-6 rounded-3xl shadow-sm hover:shadow-md transition-shadow flex flex-col items-center text-center">
              <div className="w-20 h-20 rounded-full bg-electric-blue text-white flex items-center justify-center font-display text-3xl mb-4">
                {member.initial}
              </div>
              <h3 className="font-bold text-ebony text-lg mb-2">{member.name}</h3>
              <div className="bg-yellow-100 text-yellow-800 text-xs font-semibold px-3 py-1 rounded-full mb-6 uppercase tracking-wide">
                {member.role}
              </div>
              <Button href={member.link} variant="whatsapp" className="w-full text-sm" icon={<MessageCircle size={16}/>}>
                {member.name.includes("Atendimento") ? "Atendimento Geral" : `Falar com ${member.name.split(' ')[0]}`}
              </Button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Team;