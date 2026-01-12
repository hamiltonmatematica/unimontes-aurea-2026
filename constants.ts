import { LucideIcon, MapPin, Monitor, Video, BookOpen, PenTool, CheckCircle, Youtube, MessageCircle, Star } from 'lucide-react';

export const RESERVATION_LINK = "https://delicategiantpanda-n8n.cloudfy.live/form/71f89cb2-cc61-41b7-a0a8-2459cc14e4ca";

export interface PricingCardProps {
  title: string;
  subtitle: string;
  priceCash: string;
  priceInstallment: string;
  linkCash: string;
  linkInstallment: string;
}

export const PRICING_DATA: PricingCardProps[] = [
  {
    title: "Unimontes Extensivo",
    subtitle: "Turma noturna de março a novembro",
    priceCash: "R$ 4.100,00",
    priceInstallment: "10 x R$ 470,00",
    linkCash: "https://www.asaas.com/c/vqoqnet5mmsyfuiq",
    linkInstallment: "https://www.asaas.com/c/6s04wtohz8a8m8fh"
  },
  {
    title: "Unimontes Intensivo",
    subtitle: "Preparação concentrada para quem busca foco na reta final",
    priceCash: "R$ 2.700,00",
    priceInstallment: "10 x R$ 320,00",
    linkCash: "https://www.asaas.com/c/8x6egr7s4j6sroe9",
    linkInstallment: "https://www.asaas.com/c/42kvf3t5j627j3ms"
  },
  {
    title: "Unimontes Extensivo Online",
    subtitle: "Aulas ao vivo e acompanhamento completo à distância",
    priceCash: "R$ 1.300,00",
    priceInstallment: "10 x R$ 180,00",
    linkCash: "https://www.asaas.com/c/e4pd5tab9whc8tvl",
    linkInstallment: "https://www.asaas.com/c/qejs8iuar6chvy9j"
  },
  {
    title: "Unimontes Intensivo Online",
    subtitle: "Preparação online para quem precisa de flexibilidade",
    priceCash: "R$ 1.000,00",
    priceInstallment: "10 x R$ 150,00",
    linkCash: "https://www.asaas.com/c/cjzzzb08mc7snu45",
    linkInstallment: "https://www.asaas.com/c/i71xz6q68lwnb62c"
  }
];

export const PRICING_FEATURES = [
  "22% de desconto até 20/01 (alunos novos)",
  "Acesso a plataforma Áurea Prime",
  "Turma presencial ou online",
  "Coleção Unimontes 2026 (3 volumes)",
  "Bolsa de 100% no curso de redação",
  "6 Simulados completos + 4 compactos",
  "Revisa Unimontes Gratuito",
  "Sem taxa de material",
  "Início: 02 de Março"
];

export interface TeamMember {
  initial: string;
  name: string;
  role: string;
  link: string;
}

export const TEAM_DATA: TeamMember[] = [
  {
    initial: "A",
    name: "Alysson Luiz Freitas",
    role: "Sócio Diretor",
    link: "https://wa.me/5538999573075?text=Olá%20Alysson"
  },
  {
    initial: "H",
    name: "Hamilton Vinícius",
    role: "Sócio Diretor",
    link: "https://wa.me/5538991538392?text=Olá%20Hamilton"
  },
  {
    initial: "E",
    name: "Emanuelle",
    role: "Coordenação Pedagógica",
    link: "https://wa.me/5538998317477?text=Olá%20Emanuelle"
  },
  {
    initial: "A",
    name: "Atendimento Áurea",
    role: "Secretaria",
    link: "https://wa.me/553832133244?text=Olá%20quero%20tirar%20uma%20dúvida"
  }
];

export const UNIMONTES_BENEFITS = [
  "22% de desconto até 20/01 (alunos novos)",
  "Acesso à plataforma Áurea Prime",
  "Turma presencial ou online",
  "Coleção Unimontes 2026 com três volumes",
  "Bolsa de 100% no curso de redação",
  "6 simulados completos e 4 compactos",
  "Revisa Unimontes gratuito na reta final",
  "Sem taxa de material",
  "Início das aulas dia 2 de março"
];