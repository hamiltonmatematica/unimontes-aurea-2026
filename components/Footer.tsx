import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-ebony text-white py-12 border-t border-white/10">
      <div className="container mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="text-center md:text-left">
          <h2 className="font-logo text-2xl font-bold tracking-tight">áurea</h2>
          <p className="text-gray-400 text-sm mt-1">Cursos e Pré-Vestibular</p>
        </div>
        
        <div className="text-center md:text-right">
          <p className="font-display text-xl uppercase text-electric-blue">Áurea 2026</p>
          <p className="text-sm text-gray-400 mt-1">Tudo novo de um jeito único</p>
        </div>
      </div>
      <div className="container mx-auto px-6 mt-8 pt-8 border-t border-white/5 text-center text-xs text-gray-600">
        &copy; 2026 Áurea. Todos os direitos reservados.
      </div>
    </footer>
  );
};

export default Footer;