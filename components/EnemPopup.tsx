import React, { useState, useEffect } from 'react';
import { X, GraduationCap, Sparkles } from 'lucide-react';

const EnemPopup: React.FC = () => {
    const [isVisible, setIsVisible] = useState(true);
    const [isAnimating, setIsAnimating] = useState(false);

    useEffect(() => {
        // Animação de entrada
        setTimeout(() => setIsAnimating(true), 100);

        // Fechar automaticamente após 15 segundos
        const timer = setTimeout(() => {
            handleClose();
        }, 15000);

        return () => clearTimeout(timer);
    }, []);

    const handleClose = () => {
        setIsAnimating(false);
        setTimeout(() => setIsVisible(false), 300);
    };

    if (!isVisible) return null;

    return (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm transition-opacity duration-300" style={{ opacity: isAnimating ? 1 : 0 }}>
            <div
                className={`relative bg-gradient-to-br from-white via-white to-blue-50 rounded-3xl shadow-2xl max-w-lg w-full overflow-hidden transform transition-all duration-300 ${isAnimating ? 'scale-100 translate-y-0' : 'scale-95 translate-y-4'}`}
            >
                {/* Decorative elements */}
                <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-electric-blue via-tangerine to-electric-blue"></div>
                <div className="absolute -top-20 -right-20 w-40 h-40 bg-tangerine/10 rounded-full blur-3xl"></div>
                <div className="absolute -bottom-20 -left-20 w-40 h-40 bg-electric-blue/10 rounded-full blur-3xl"></div>

                {/* Close button */}
                <button
                    onClick={handleClose}
                    className="absolute top-4 right-4 p-2 rounded-full bg-gray-100 hover:bg-gray-200 text-gray-500 hover:text-gray-700 transition-all duration-200 z-10"
                    aria-label="Fechar"
                >
                    <X size={20} />
                </button>

                {/* Content */}
                <div className="relative p-8 pt-10 text-center">
                    {/* Icon */}
                    <div className="mx-auto w-20 h-20 rounded-full bg-gradient-to-br from-electric-blue to-tangerine flex items-center justify-center mb-6 shadow-lg">
                        <GraduationCap size={40} className="text-white" />
                    </div>

                    {/* Badge */}
                    <div className="inline-flex items-center gap-2 bg-tangerine/10 text-tangerine px-4 py-2 rounded-full text-sm font-semibold mb-4">
                        <Sparkles size={16} />
                        <span>Oportunidade Exclusiva</span>
                    </div>

                    {/* Title */}
                    <h2 className="font-display text-2xl md:text-3xl font-bold text-ebony mb-2">
                        Seletiva por Desempenho
                    </h2>
                    <h3 className="font-display text-xl md:text-2xl font-bold text-electric-blue mb-6">
                        das Notas Enem
                    </h3>

                    {/* Description */}
                    <p className="text-gray-600 text-lg leading-relaxed mb-8">
                        A sua nota no Enem pode te ajudar a garantir uma bolsa de até <span className="font-bold text-tangerine">80%</span> nas nossas turmas do Áurea em 2026!
                    </p>

                    {/* CTA Button */}
                    <a
                        href="https://delicategiantpanda-n8n.cloudfy.live/form/3d4c98de-ad6c-49ec-ac52-1a984cd83bfe"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-2 w-full py-4 px-6 bg-gradient-to-r from-electric-blue to-electric-blue hover:from-tangerine hover:to-tangerine text-white font-bold text-lg rounded-full shadow-lg hover:shadow-xl transform hover:scale-[1.02] transition-all duration-300"
                    >
                        FAÇA JÁ SUA SIMULAÇÃO
                    </a>

                    {/* Timer indicator */}
                    <p className="text-xs text-gray-400 mt-4">
                        Esta mensagem fechará automaticamente
                    </p>
                </div>
            </div>
        </div>
    );
};

export default EnemPopup;
