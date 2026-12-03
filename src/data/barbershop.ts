export type ServiceCategory = 'Todos' | 'Cabelo' | 'Barba' | 'Combos' | 'Tratamentos';

export interface ServiceItem {
  id: string;
  name: string;
  category: Exclude<ServiceCategory, 'Todos'>;
  price: number;
  duration: string;
  description: string;
  popular?: boolean;
}

export interface BarberItem {
  id: string;
  name: string;
  initials: string;
  role: string;
  experience: string;
  bio: string;
  specialties: string[];
}

export interface AmenityItem {
  id: string;
  title: string;
  description: string;
  icon: 'coffee' | 'flame' | 'sparkles' | 'shield';
}

export interface TestimonialItem {
  id: string;
  author: string;
  service: string;
  quote: string;
}

export const SERVICE_CATEGORIES: ServiceCategory[] = [
  'Todos',
  'Cabelo',
  'Barba',
  'Combos',
  'Tratamentos',
];

export const SERVICES: ServiceItem[] = [
  {
    id: 'corte-assinatura',
    name: 'Corte Assinatura',
    category: 'Cabelo',
    price: 75,
    duration: '45 min',
    description:
      'Consultoria de visagismo, corte na tesoura e máquina, lavagem revitalizante e finalização com pomada matte.',
    popular: true,
  },
  {
    id: 'fade-navalhado',
    name: 'Degradê Navalhado',
    category: 'Cabelo',
    price: 80,
    duration: '50 min',
    description:
      'Transição precisa em zero navalhado com acabamento limpo na nuca e alinhamento de contornos.',
  },
  {
    id: 'barboterapia',
    name: 'Barboterapia Clássica',
    category: 'Barba',
    price: 65,
    duration: '40 min',
    description:
      'Toalha quente com óleos essenciais, espuma cremosa, navalha tradicional e loção pós-barba calmante.',
    popular: true,
  },
  {
    id: 'combo-navalha-brasa',
    name: 'Combo Navalha & Brasa',
    category: 'Combos',
    price: 125,
    duration: '80 min',
    description:
      'Corte completo + Barboterapia com toalha quente, esfoliação facial e bebida cortesia da casa.',
    popular: true,
  },
  {
    id: 'pai-e-filho',
    name: 'Experiência Pai & Filho',
    category: 'Combos',
    price: 130,
    duration: '75 min',
    description:
      'Dois cortes completos lado a lado em ambiente descontraído para celebrar a tradição entre gerações.',
  },
  {
    id: 'hidratacao-carbono',
    name: 'Detox Capilar & Ozônio',
    category: 'Tratamentos',
    price: 55,
    duration: '30 min',
    description:
      'Limpeza profunda do couro cabeludo com vapor de ozônio para fortalecer os fios e reduzir a oleosidade.',
  },
];

export const BARBERS: BarberItem[] = [
  {
    id: 'rafael-mendes',
    name: 'Rafael Mendes',
    initials: 'RM',
    role: 'Mestre Barbeiro & Fundador',
    experience: '12 anos de navalha',
    bio: 'Especialista em cortes clássicos na tesoura, visagismo masculino e barboterapia tradicional.',
    specialties: ['Tesoura Clássica', 'Visagismo', 'Barboterapia'],
  },
  {
    id: 'lucas-teixeira',
    name: 'Lucas Teixeira',
    initials: 'LT',
    role: 'Especialista em Fade & Urbano',
    experience: '8 anos de experiência',
    bio: 'Referência em degradês milimétricos, freestyle discreto e finalizações texturizadas.',
    specialties: ['Skin Fade', 'Crop Texturizado', 'Navalhado'],
  },
  {
    id: 'bruno-castro',
    name: 'Bruno Castro',
    initials: 'BC',
    role: 'Barbeiro & Terapeuta Capilar',
    experience: '6 anos de experiência',
    bio: 'Focado em alinhamento de barba longa, hidratação profunda e cuidados com a pele masculina.',
    specialties: ['Barba Longa', 'Detox Capilar', 'Acabamento'],
  },
];

export const AMENITIES: AmenityItem[] = [
  {
    id: 'bebida',
    title: 'Café & Cerveja Artesanal',
    description: 'Espresso moído na hora ou chope gelado por conta da casa enquanto você aguarda.',
    icon: 'coffee',
  },
  {
    id: 'toalha',
    title: 'Ritual de Toalha Quente',
    description: 'Aromaterapia com eucalipto e abertura de poros para um barbear sem irritações.',
    icon: 'flame',
  },
  {
    id: 'produtos',
    title: 'Linha Premium Exclusiva',
    description: 'Balms, óleos e pomadas de alta performance selecionados para cada tipo de fio.',
    icon: 'sparkles',
  },
  {
    id: 'higiene',
    title: 'Esterilização Hospitalar',
    description: 'Lâminas descartáveis individuais e instrumentos higienizados em autoclave a cada atendimento.',
    icon: 'shield',
  },
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 't1',
    author: 'Henrique Almeida',
    service: 'Combo Navalha & Brasa',
    quote:
      'Ambiente impecável, música na medida certa e o melhor degradê que já fiz. A barboterapia com toalha quente é outro nível.',
  },
  {
    id: 't2',
    author: 'Gabriel Vasconcelos',
    service: 'Corte Assinatura',
    quote:
      'Pontualidade britânica no agendamento. O Rafael entendeu exatamente o formato do meu rosto antes mesmo de pegar na tesoura.',
  },
  {
    id: 't3',
    author: 'Thiago Nogueira',
    service: 'Barboterapia Clássica',
    quote:
      'Virou meu ritual de sexta-feira. Atendimento atencioso, café excelente e acabamento perfeito na navalha.',
  },
];

export const TIME_SLOTS = [
  '09:30',
  '10:30',
  '11:30',
  '14:00',
  '15:00',
  '16:30',
  '18:00',
  '19:30',
];
