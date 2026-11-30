/** Todas as informações de negócio da Lili Decorado (preservadas do site original). */

export const WHATSAPP_NUMBER = '5511945208101'

export const wa = (message?: string) =>
  `https://wa.me/${WHATSAPP_NUMBER}${message ? `?text=${encodeURIComponent(message)}` : ''}`

export const img = (file: string) => `/assets/${encodeURIComponent(file)}`

export const LOGO = img('BACKGROUND LILI DECORADO.jpg')

export const brand = {
  name: 'Lili Decorado',
  heroTitle: ['Detalhes que encantam,', 'lembranças que permanecem'],
  heroText: 'Papelaria personalizada, lembrancinhas e criações únicas para sua festa.',
  tagline: 'Transformamos papel em emoção, e cada detalhe em lembrança.',
  heroCta: 'Conhecer Lili Decorado',
  footerText:
    'Papelaria personalizada feita com carinho, transformando momentos especiais em lembranças únicas.',
  quoteMessage: 'Olá! quero um orçamento',
  siteMessage: 'Olá! vim pelo site 🎀',
}

export const about = {
  founderImage: img('KEVILYN.jpeg'),
  who: {
    title: 'Quem e o que está por trás da Lili Decorado?',
    lines: [
      'Por trás de cada detalhe existe paixão por criar e encantar.',
      'Cada lembrancinha conta uma história única.',
      'Cada projeto é feito com cuidado e amor.',
    ],
  },
  brand: {
    title: 'Sobre a Lili Decorado',
    lines: [
      'Papelaria personalizada feita com carinho.',
      'Transformamos ideias em experiências únicas.',
      'Mais que produtos, entregamos emoção.',
    ],
  },
}

export const marketing = {
  title: 'Encantamos cada detalhe da sua festa',
  text: 'Na Lili Decorado, cada criação é feita com carinho, qualidade e muita dedicação para transformar momentos especiais em lembranças inesquecíveis.',
  cta: 'Fazer orçamento',
}

export type Testimonial = { name: string; text: string; image: string }

export const testimonials: Testimonial[] = [
  {
    name: 'Daniela Goetsch Moreira',
    text: 'ótima compra! Vendedores super atenciosos e conseguiram mandar no prazo com pressa que pedi, a encomenda ficou uma graça e super bem feita, Indico!, Obrigada!',
    image: img('DEPO 1.jpg'),
  },
  {
    name: 'Maria',
    text: 'Relato da nossa cliente Maria que encomendou o kit da Dora Ventureira e Lembrancinhas e proporcionou essa linda festa!',
    image: img('DEPO 2.jpg'),
  },
]

export const payment = {
  methods: [
    { label: 'Pix', icon: img('PIX IMG.png') },
    { label: 'Cartão', icon: img('CARTAO.png') },
    { label: 'Dinheiro', icon: img('DINHEIRO.png') },
  ],
  installments: 'Parcelamos em até 3x',
  production: 'Produção: até 10 dias úteis',
}

export const quote = {
  title: 'Solicite seu orçamento',
  lines: ['Gostou de algum produto?', 'Envie um print no WhatsApp e personalize seu pedido.'],
}

export const faq = [
  {
    q: 'Quanto tempo demora a produção?',
    a: 'O prazo médio de produção é de até 10 dias úteis, podendo variar conforme a quantidade e personalização.',
  },
  {
    q: 'Fazemos qualquer tema?',
    a: 'Sim! Trabalhamos com diversos temas personalizados para festas infantis, aniversários, chá revelação, mesversário e muito mais.',
  },
  {
    q: 'Como faço meu pedido?',
    a: 'Basta enviar um print do produto desejado no WhatsApp e informar o tema, nome, idade e detalhes da personalização.',
  },
  {
    q: 'Quais formas de pagamento vocês aceitam?',
    a: 'Aceitamos Pix, cartão e dinheiro. Também parcelamos em até 3x.',
  },
  {
    q: 'Vocês entregam?',
    a: 'Sim! Consulte disponibilidade de entrega para sua região diretamente pelo WhatsApp.',
  },
]

/** Passo a passo derivado do FAQ original (sem informações novas). */
export const steps = [
  { title: 'Escolha', text: 'Navegue pela coleção e escolha o produto que mais combina com a sua festa.' },
  { title: 'Envie um print', text: 'Mande o print no WhatsApp com tema, nome, idade e detalhes da personalização.' },
  { title: 'Produção', text: 'Produção artesanal em até 10 dias úteis, conforme quantidade e personalização.' },
  { title: 'Entrega', text: 'Consulte a disponibilidade de entrega para sua região pelo WhatsApp.' },
]

export const footer = {
  specialties: ['Kits Festa', 'Mesversário', 'Topo de Bolo', 'Caixas Personalizadas', 'Lembrancinhas'],
  contact: ['WhatsApp', 'Orçamentos Personalizados', 'Atendimento Online'],
  dev: {
    name: 'Felipe Ferraz',
    text: 'Website desenvolvido com foco em elegância, performance e experiência visual.',
  },
  copyright: '© 2026 Lili Decorado — Todos os direitos reservados.',
}

export const themes = [
  'Festas infantis',
  'Aniversários',
  'Chá revelação',
  'Mesversário',
  'Batizados',
  'Maternidade',
  'Chá de beleza',
  'Festas temáticas',
]
