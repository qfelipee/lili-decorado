import { img } from './business'

export type Category = 'caixas' | 'lembrancinhas' | 'topos' | 'kits'

export const categories: { id: Category | 'todos'; label: string }[] = [
  { id: 'todos', label: 'Todos' },
  { id: 'kits', label: 'Kits' },
  { id: 'caixas', label: 'Caixas' },
  { id: 'lembrancinhas', label: 'Lembrancinhas' },
  { id: 'topos', label: 'Topos de bolo' },
]

export type Feature = { title: string; text: string }

export type Product = {
  slug: string
  name: string
  /** Título do hero quebrado em [linha normal, linha em destaque] */
  title: [string, string]
  category: Category
  cover: string
  badge?: string
  description: string[]
  featuresTitle: string
  featuresSubtitle: string
  features: Feature[]
  /** Seção extra "Diferenciais" (Milk Luxo) */
  differentials?: { title: string; subtitle: string; items: Feature[] }
  /** Kits de mesversário: itens inclusos + personalização */
  includes?: { subtitle: string; items: string[]; personalization: string[] }
  gallerySubtitle: string
  gallery: string[]
  cta: { title: string; text: string; button: string }
  interestMessage: string
  quoteMessage: string
}

export const products: Product[] = [
  {
    slug: 'tubetes',
    name: 'Tubetes',
    title: ['Tubetes', 'Personalizados'],
    category: 'lembrancinhas',
    cover: img('TUBETES.webp'),
    description: [
      'Os tubetes personalizados são perfeitos para deixar sua festa ainda mais encantadora e cheia de detalhes únicos.',
      'Ideais para aniversários, mesversários, chá revelação, batizados e festas temáticas.',
      'Cada peça é feita com muito carinho, acabamento impecável e personalizada do jeitinho que você imaginar.',
    ],
    featuresTitle: 'Sobre os Tubetes',
    featuresSubtitle: 'Conheça mais detalhes sobre esse produto',
    features: [
      { title: 'O que são?', text: 'Tubetes personalizados são lembrancinhas decorativas utilizadas para doces, confeitos e brindes em festas.' },
      { title: 'Para que servem?', text: 'Além de decorar a mesa principal, eles também servem como lembrancinhas especiais para os convidados.' },
      { title: 'Personalização', text: 'Fazemos em diversos temas, cores e estilos, deixando cada detalhe único para sua comemoração.' },
    ],
    gallerySubtitle: 'Alguns modelos para inspirar',
    gallery: [img('tubete ex 1.jpg'), img('tubete 22.webp'), img('tubete 33.jpg')],
    cta: { title: 'Faça seu orçamento', text: 'Clique no botão abaixo e fale diretamente no WhatsApp', button: 'Chamar no WhatsApp' },
    interestMessage: 'Olá! Tenho interesse nos Tubetes Personalizados',
    quoteMessage: 'Olá! Quero um orçamento de Tubetes',
  },
  {
    slug: 'milk-simples',
    name: 'Caixa Milk Simples',
    title: ['Caixa Milk', 'Simples'],
    category: 'caixas',
    cover: img('MILK SIMPLES UP.jpg'),
    description: [
      'As caixas milk simples são perfeitas para decorar sua festa com delicadeza, charme e personalidade.',
      'Ideais para doces, lembrancinhas e composição da mesa principal em aniversários, mesversários e festas temáticas.',
      'Produzidas com acabamento impecável e personalizadas no tema da sua comemoração.',
    ],
    featuresTitle: 'Sobre a Caixa Milk',
    featuresSubtitle: 'Conheça mais detalhes sobre esse produto',
    features: [
      { title: 'Decoração', text: 'As caixas milk ajudam a deixar a decoração da festa mais elegante e encantadora.' },
      { title: 'Personalização', text: 'Produzimos em diversos temas, cores e estilos, totalmente personalizados para sua comemoração.' },
      { title: 'Qualidade', text: 'Cada peça é feita com muito carinho, papel premium e acabamento impecável.' },
    ],
    gallerySubtitle: 'Alguns modelos para inspirar',
    gallery: [img('caixa milk.jpg'), img('milk23.jpg'), img('m88.jpg')],
    cta: { title: 'Faça seu orçamento', text: 'Clique abaixo e fale diretamente no WhatsApp', button: 'Chamar no WhatsApp' },
    interestMessage: 'Olá! Tenho interesse na Caixa Milk Simples',
    quoteMessage: 'Olá! Quero um orçamento de Caixa Milk Simples',
  },
  {
    slug: 'sacolinha',
    name: 'Sacolinha',
    title: ['Sacolinha', 'Personalizada'],
    category: 'lembrancinhas',
    cover: img('SACOLINHA.jpg'),
    description: [
      'As sacolinhas personalizadas são perfeitas para deixar sua festa ainda mais charmosa e organizada.',
      'Ideais para lembrancinhas, brindes e doces, encantando os convidados com um toque especial.',
      'Produzimos em diversos temas e cores, sempre com acabamento impecável e muito carinho.',
    ],
    featuresTitle: 'Sobre as Sacolinhas',
    featuresSubtitle: 'Conheça mais detalhes sobre esse produto',
    features: [
      { title: 'Utilidade', text: 'Perfeitas para entregar lembrancinhas, doces e pequenos brindes aos convidados.' },
      { title: 'Personalização', text: 'Desenvolvemos modelos exclusivos em diversos temas, cores e estilos para sua festa.' },
      { title: 'Acabamento', text: 'Produzidas com materiais de qualidade e acabamento impecável para encantar em cada detalhe.' },
    ],
    gallerySubtitle: 'Alguns modelos para inspirar',
    gallery: [img('s1.jpg'), img('s2.jpg'), img('s3.jpg')],
    cta: { title: 'Faça seu orçamento', text: 'Clique abaixo e fale diretamente no WhatsApp', button: 'Chamar no WhatsApp' },
    interestMessage: 'Olá! Tenho interesse nas Sacolinhas Personalizadas',
    quoteMessage: 'Olá! Quero um orçamento de Sacolinhas Personalizadas',
  },
  {
    slug: 'milk-luxo',
    name: 'Caixa Milk Luxo',
    title: ['Caixa Milk', 'Luxo'],
    category: 'caixas',
    cover: img('LUXO CHASE.webp'),
    badge: '✨ Acabamento Premium',
    description: [
      'A versão luxo da caixa milk traz ainda mais sofisticação, detalhes exclusivos e acabamento refinado para sua festa.',
      'Ideal para quem deseja uma decoração mais elegante, encantadora e cheia de personalidade.',
      'Produzida com materiais de alta qualidade, laços, apliques e detalhes que transformam cada peça em uma verdadeira obra de arte.',
    ],
    featuresTitle: 'Por que escolher a versão luxo?',
    featuresSubtitle: 'Mais detalhes, mais charme e muito mais elegância',
    features: [
      { title: 'Acabamento Premium', text: 'Detalhes refinados com materiais especiais para deixar sua decoração ainda mais sofisticada.' },
      { title: 'Visual Encantador', text: 'Uma peça que chama atenção na mesa principal e impressiona os convidados.' },
      { title: 'Temas Personalizados', text: 'Produzimos em diversos estilos, cores e temas, sempre do jeitinho que você imaginar.' },
    ],
    differentials: {
      title: 'Diferenciais da Caixa Milk Luxo',
      subtitle: 'O toque especial que transforma sua festa',
      items: [
        { title: 'Design Exclusivo', text: 'Produção personalizada com visual moderno e elegante.' },
        { title: 'Materiais Premium', text: 'Acabamentos diferenciados que elevam o nível da decoração.' },
        { title: 'Muito Mais Luxo', text: 'Um modelo pensado para festas mais sofisticadas e memoráveis.' },
      ],
    },
    gallerySubtitle: 'Alguns modelos para inspirar',
    gallery: [img('upp12.jpg'), img('vo.jpg'), img('p.jpg')],
    cta: {
      title: 'Faça sua festa ficar inesquecível',
      text: 'Entre em contato agora mesmo e personalize sua Caixa Milk Luxo com o tema que você desejar.',
      button: 'Solicitar orçamento',
    },
    interestMessage: 'Olá! Tenho interesse na Caixa Milk Luxo',
    quoteMessage: 'Olá! Quero um orçamento da Caixa Milk Luxo',
  },
  {
    slug: 'piramide',
    name: 'Caixa Pirâmide',
    title: ['Caixa', 'Pirâmide'],
    category: 'caixas',
    cover: img('PIRAMIDE UP.jpg'),
    description: [
      'A caixa pirâmide é perfeita para deixar sua decoração ainda mais elegante e divertida.',
      'Ideal para lembrancinhas, doces, brindes e composição da mesa principal.',
      'Produzimos em diversos temas e cores, sempre com acabamento impecável e muito carinho.',
    ],
    featuresTitle: 'Sobre a Caixa Pirâmide',
    featuresSubtitle: 'Conheça mais detalhes desse modelo',
    features: [
      { title: 'Decoração', text: 'A caixa pirâmide traz um visual moderno e deixa a mesa da festa ainda mais bonita.' },
      { title: 'Lembrancinha', text: 'Ideal para colocar doces, chocolates e pequenos brindes para os convidados.' },
      { title: 'Personalização', text: 'Fazemos totalmente personalizada no tema da sua festa com riqueza nos detalhes.' },
    ],
    gallerySubtitle: 'Alguns modelos para inspirar',
    gallery: [img('p1.jpg'), img('p2.jpg'), img('p3.jpg')],
    cta: { title: 'Faça seu orçamento', text: 'Clique abaixo e fale diretamente no WhatsApp', button: 'Chamar no WhatsApp' },
    interestMessage: 'Olá! Tenho interesse na Caixa Pirâmide',
    quoteMessage: 'Olá! Quero um orçamento de Caixa Pirâmide',
  },
  {
    slug: 'acrilica',
    name: 'Caixa Acrílica',
    title: ['Caixa', 'Acrílica'],
    category: 'caixas',
    cover: img('ACRILICA UP.jpg'),
    description: [
      'A caixa acrílica personalizada traz um toque moderno e elegante para sua decoração.',
      'Ideal para lembrancinhas, doces e brindes especiais em aniversários, mesversários e festas temáticas.',
      'Produzimos em diversos temas e cores, deixando cada detalhe único para sua comemoração.',
    ],
    featuresTitle: 'Sobre a Caixa Acrílica',
    featuresSubtitle: 'Conheça mais detalhes desse modelo',
    features: [
      { title: 'Elegância', text: 'O acabamento transparente deixa a decoração mais sofisticada e moderna.' },
      { title: 'Lembrancinha', text: 'Perfeita para doces, chocolates e pequenos brindes para os convidados.' },
      { title: 'Personalização', text: 'Produzimos em diversos temas, cores e estilos para combinar com sua festa.' },
    ],
    gallerySubtitle: 'Alguns modelos para inspirar',
    gallery: [img('a1.jpg'), img('a2.jpg'), img('a3.jpg')],
    cta: { title: 'Faça seu orçamento', text: 'Clique abaixo e fale diretamente no WhatsApp', button: 'Chamar no WhatsApp' },
    interestMessage: 'Olá! Tenho interesse na Caixa Acrílica',
    quoteMessage: 'Olá! Quero um orçamento de Caixa Acrílica',
  },
  {
    slug: 'topo-1',
    name: 'Topo de Bolo (Tipo 1)',
    title: ['Topo de Bolo', 'Tipo 1'],
    category: 'topos',
    cover: img('MODELO 1 DE TOPO.jpg'),
    description: [
      'O Topo de Bolo Tipo 1 é um modelo mais simples, delicado e perfeito para complementar sua decoração.',
      'Ideal para aniversários, mesversários e festas temáticas com um toque personalizado.',
      'Produzimos em diversos temas e cores para deixar o bolo ainda mais especial.',
    ],
    featuresTitle: 'Sobre o Topo de Bolo',
    featuresSubtitle: 'Conheça mais detalhes desse modelo',
    features: [
      { title: 'Delicado', text: 'Modelo simples e bonito que combina perfeitamente com diversos estilos de festa.' },
      { title: 'Personalizado', text: 'Fazemos no tema da sua festa com cores, nomes e personagens personalizados.' },
      { title: 'Decoração', text: 'Ideal para deixar o bolo mais bonito e dar destaque especial à mesa principal.' },
    ],
    gallerySubtitle: 'Alguns modelos para inspirar',
    gallery: [img('t11.jpg'), img('t12.jpg'), img('t13.jpg')],
    cta: { title: 'Faça seu orçamento', text: 'Clique abaixo e fale diretamente no WhatsApp', button: 'Chamar no WhatsApp' },
    interestMessage: 'Olá! Tenho interesse no Topo de Bolo Tipo 1',
    quoteMessage: 'Olá! Quero um orçamento de Topo de Bolo Tipo 1',
  },
  {
    slug: 'topo-2',
    name: 'Topo de Bolo (Tipo 2)',
    title: ['Topo de Bolo', 'Tipo 2'],
    category: 'topos',
    cover: img('MODELO 2 DE TOPO.jpg'),
    description: [
      'O Topo de Bolo Tipo 2 possui um acabamento mais completo, trazendo mais elementos decorativos e destaque para sua festa.',
      'Ideal para quem deseja um bolo ainda mais personalizado, sofisticado e cheio de detalhes encantadores.',
      'Produzido com papel fotográfico de alta qualidade, cores vibrantes e personagens incríveis.',
    ],
    featuresTitle: 'Sobre o Modelo',
    featuresSubtitle: 'Conheça os diferenciais do Topo de Bolo Tipo 2',
    features: [
      { title: 'Mais Completo', text: 'Possui mais elementos decorativos e detalhes extras, deixando o bolo ainda mais bonito e chamativo.' },
      { title: 'Temas Variados', text: 'Produzimos em diversos temas infantis, personagens, cores e estilos personalizados.' },
      { title: 'Acabamento', text: 'Impressão de alta qualidade com ótimo acabamento, garantindo um visual incrível na decoração.' },
    ],
    gallerySubtitle: 'Alguns modelos para inspirar',
    gallery: [img('t21.jpg'), img('t22.jpg'), img('t23.jpg')],
    cta: { title: 'Faça seu orçamento', text: 'Clique abaixo e personalize seu topo de bolo', button: 'Chamar no WhatsApp' },
    interestMessage: 'Olá! Tenho interesse no Topo de Bolo Tipo 2',
    quoteMessage: 'Olá! Quero um Topo de Bolo Tipo 2',
  },
  {
    slug: 'latinha',
    name: 'Latinha',
    title: ['Latinhas', 'Personalizadas'],
    category: 'lembrancinhas',
    cover: img('LATINHA UP.jpg'),
    description: [
      'As latinhas personalizadas são lembrancinhas delicadas, criativas e perfeitas para deixar sua festa ainda mais especial.',
      'Ideais para guardar confeitos, balinhas, chocolates e pequenas surpresas para seus convidados.',
      'Produzimos em diversos temas, cores e estilos, tudo personalizado do jeitinho que você imaginar.',
    ],
    featuresTitle: 'Sobre as Latinhas',
    featuresSubtitle: 'Conheça mais detalhes desse produto',
    features: [
      { title: 'Lembrancinha', text: 'As latinhas são perfeitas para presentear os convidados com doces e pequenos brindes personalizados.' },
      { title: 'Temas Variados', text: 'Fazemos em diversos temas infantis, aniversários, chá revelação, mesversário e muito mais.' },
      { title: 'Acabamento', text: 'Produção com alta qualidade, impressão vibrante e acabamento impecável para sua decoração.' },
    ],
    gallerySubtitle: 'Alguns modelos para inspirar',
    gallery: [img('l1.jpg'), img('l2.jpg'), img('l3.jpg')],
    cta: { title: 'Faça seu orçamento', text: 'Clique abaixo e personalize suas latinhas', button: 'Chamar no WhatsApp' },
    interestMessage: 'Olá! Tenho interesse nas Latinhas Personalizadas',
    quoteMessage: 'Olá! Quero um orçamento de Latinhas',
  },
  {
    slug: 'livro',
    name: 'Livro de Colorir',
    title: ['Livro de', 'Colorir'],
    category: 'lembrancinhas',
    cover: img('LIVRO DE COLORIR.jpg'),
    description: [
      'Os livros de colorir personalizados são uma opção divertida, criativa e perfeita para entreter as crianças na festa.',
      'Produzimos em diversos temas infantis, deixando tudo personalizado com o personagem favorito.',
      'Uma lembrancinha encantadora que transforma diversão em uma recordação especial da comemoração.',
    ],
    featuresTitle: 'Sobre o Produto',
    featuresSubtitle: 'Conheça mais detalhes sobre os livros personalizados',
    features: [
      { title: 'Diversão Garantida', text: 'Uma atividade divertida para entreter as crianças durante a festa e também depois dela.' },
      { title: 'Personalização', text: 'Produzimos com diversos temas, personagens, cores e estilos personalizados para cada evento.' },
      { title: 'Lembrancinha', text: 'Além de divertido, o livro de colorir se torna uma lembrança especial e diferente para os convidados.' },
    ],
    gallerySubtitle: 'Alguns modelos para inspiração',
    gallery: [img('lc1.jpg'), img('lc2.jpg'), img('l3.webp')],
    cta: { title: 'Faça seu orçamento', text: 'Clique abaixo e personalize seu livro de colorir', button: 'Chamar no WhatsApp' },
    interestMessage: 'Olá! Tenho interesse no Livro de Colorir',
    quoteMessage: 'Olá! Quero um Livro de Colorir Personalizado',
  },
  {
    slug: 'chaveiro',
    name: 'Chaveiro',
    title: ['Chaveiros', 'Personalizados'],
    category: 'lembrancinhas',
    cover: img('CHAVEIRO.jpg'),
    description: [
      'Os chaveiros personalizados são lembrancinhas delicadas, úteis e cheias de carinho para presentear seus convidados.',
      'Perfeitos para aniversários, chá revelação, mesversários, maternidade e festas especiais.',
      'Produzimos em diversos temas, cores e estilos, deixando cada peça única para sua comemoração.',
    ],
    featuresTitle: 'Sobre os Chaveiros',
    featuresSubtitle: 'Conheça mais detalhes sobre esse produto',
    features: [
      { title: 'Lembrancinha útil', text: 'Além de lindos, os chaveiros são lembranças práticas que os convidados podem usar no dia a dia.' },
      { title: 'Temas variados', text: 'Criamos chaveiros personalizados em diversos temas, personagens e estilos para combinar com sua festa.' },
      { title: 'Feitos com carinho', text: 'Cada detalhe é produzido com cuidado e acabamento especial, tornando sua comemoração ainda mais inesquecível.' },
    ],
    gallerySubtitle: 'Alguns modelos para inspirar',
    gallery: [img('ch1.jpg'), img('ch2.jpg'), img('ch3.jpg')],
    cta: { title: 'Faça seu orçamento', text: 'Clique no botão abaixo e fale diretamente no WhatsApp', button: 'Chamar no WhatsApp' },
    interestMessage: 'Olá! Tenho interesse nos Chaveiros Personalizados',
    quoteMessage: 'Olá! Quero um orçamento de Chaveiros',
  },
  {
    slug: 'kit-manicure',
    name: 'Kit Manicure',
    title: ['Kit', 'Manicure'],
    category: 'lembrancinhas',
    cover: img('KIT MANICURE.jpg'),
    description: [
      'O Kit Manicure é uma lembrancinha delicada, útil e perfeita para surpreender seus convidados.',
      'O kit acompanha esmalte, palito e lixa, tudo organizado de forma personalizada e encantadora.',
      'Ideal para aniversários, chá de beleza, eventos femininos, mesversários e comemorações especiais.',
    ],
    featuresTitle: 'Sobre o Kit',
    featuresSubtitle: 'Conheça mais detalhes sobre esse produto',
    features: [
      { title: 'O que acompanha?', text: 'O kit acompanha esmalte, palito e lixa, criando uma lembrancinha útil e especial.' },
      { title: 'Personalização', text: 'Produzimos em diversos temas, cores e estilos, deixando cada detalhe único para sua festa.' },
      { title: 'Ideal para eventos', text: 'Perfeito para aniversários, eventos femininos, chá de beleza e lembrancinhas sofisticadas.' },
    ],
    gallerySubtitle: 'Alguns modelos para inspirar',
    gallery: [img('mn1.jpg'), img('mn2.jpg'), img('mn3.jpg')],
    cta: { title: 'Faça seu orçamento', text: 'Clique no botão abaixo e fale diretamente no WhatsApp', button: 'Chamar no WhatsApp' },
    interestMessage: 'Olá! Tenho interesse no Kit Manicure',
    quoteMessage: 'Olá! Quero um orçamento de Kit Manicure',
  },
  {
    slug: 'kit-mes2',
    name: 'Kit Mesversário 2',
    title: ['Kit Mesversário', 'Modelo 2'],
    category: 'kits',
    cover: img('KIT 2.jpg'),
    description: [
      'Um kit delicado e personalizado para deixar o mesversário ainda mais especial e encantador.',
      'Ideal para comemorações intimistas, ensaios fotográficos e festas temáticas.',
      'Produzido com muito carinho, atenção aos detalhes e acabamento impecável.',
    ],
    featuresTitle: 'O que acompanha?',
    featuresSubtitle: 'Itens inclusos no Kit Mesversário 2',
    features: [],
    includes: {
      subtitle: 'Itens inclusos no Kit Mesversário 2',
      items: [
        '8 bandeirinhas',
        '3 posters',
        '4 caixinhas milk',
        '4 caixinhas pirâmide',
        '10 toppers para docinhos',
        '2 displays de mesa',
        '1 topo de bolo',
      ],
      personalization: ['Temas variados', 'Cores personalizadas', 'Nome da criança', 'Personagens favoritos', 'Produção artesanal'],
    },
    gallerySubtitle: 'Alguns modelos para inspirar',
    gallery: [img('kt1.webp'), img('k2.jpg'), img('kt3.webp')],
    cta: { title: 'Faça seu orçamento', text: 'Clique no botão abaixo e fale diretamente no WhatsApp', button: 'Chamar no WhatsApp' },
    interestMessage: 'Olá! Tenho interesse no Kit Mesversário 2',
    quoteMessage: 'Olá! Quero um orçamento do Kit Mesversário 2',
  },
  {
    slug: 'kit-mes3',
    name: 'Kit Mesversário 3',
    title: ['Kit Mesversário', 'Modelo 3'],
    category: 'kits',
    cover: img('KIT 3.jpg'),
    description: [
      'Um kit ainda mais completo para transformar o mesversário em uma comemoração inesquecível.',
      'Ideal para quem deseja uma decoração mais rica, cheia de detalhes personalizados e elementos decorativos.',
      'Tudo produzido artesanalmente com muito carinho, qualidade e acabamento impecável.',
    ],
    featuresTitle: 'O que acompanha?',
    featuresSubtitle: 'Itens inclusos no Kit Mesversário 3',
    features: [],
    includes: {
      subtitle: 'Itens inclusos no Kit Mesversário 3',
      items: [
        '8 bandeirinhas',
        '3 posters',
        '6 caixinhas milk',
        '6 caixinhas pirâmide',
        '10 toppers para docinhos',
        '10 caixas bis',
        '2 displays de mesa',
        '1 topo de bolo',
        '10 sacolinhas',
      ],
      personalization: [
        'Temas personalizados',
        'Cores da sua escolha',
        'Nome da criança',
        'Personagens favoritos',
        'Produção artesanal',
        'Acabamento delicado',
      ],
    },
    gallerySubtitle: 'Alguns modelos para inspirar',
    gallery: [img('kt90.jpg'), img('k91.jpg'), img('kt92.jpg')],
    cta: { title: 'Faça seu orçamento', text: 'Clique no botão abaixo e fale diretamente no WhatsApp', button: 'Chamar no WhatsApp' },
    interestMessage: 'Olá! Tenho interesse no Kit Mesversário 3',
    quoteMessage: 'Olá! Quero um orçamento do Kit Mesversário 3',
  },
]

export const getProduct = (slug: string) => products.find((p) => p.slug === slug)

/** Kits Festa Personalizados (página kits.html original) */
export type PartyKit = { name: string; items: string[]; message: string; badge?: string }

export const partyKits = {
  title: 'Kits Festa Personalizados',
  cardBadge: 'Mais pedidos',
  cover: img('BACKGROUND LILI DECORADO.jpg'),
  button: 'Realizar orçamento via WhatsApp',
  kits: [
    {
      name: 'Kit Festa 1',
      items: ['5 sacolinhas', '5 tubetes', '5 caixinhas milk', '2 displays de mesa', '3 posters'],
      message: 'Quero o Kit 1 🎀',
    },
    {
      name: 'Kit Festa 2',
      items: ['10 Sacolinhas', '10 Caixinha milk', '5 Caixinha Pirâmide', '10 Tubetes', '1 Topo De Bolo', '2 Display De Mesa', '3 Posters'],
      message: 'Quero o Kit 2 🎀',
    },
    {
      name: 'Kit Festa 3',
      badge: 'Mais vendido',
      items: [
        '20 sacolinhas',
        '10 caixinhas milk',
        '5 caixas pirâmide',
        '10 tubetes',
        '10 caixas acrílicas',
        '4 displays de mesa',
        '1 topo de bolo',
        '10 bandeirinhas',
        '3 posters',
      ],
      message: 'Quero o Kit 3 🎀',
    },
  ] as PartyKit[],
  illustrationsTitle: 'Outras Ilustrações de Kits',
  illustrations: [
    img('kit (2).png'),
    img('KIT ASTRONAUTA.jpeg'),
    img('KIT LOLLI.webp'),
    img('KIT LUNA.jpeg'),
    img('KIT MICKEY.jpeg'),
    img('PANDINHA.jpg'),
    img('POCOYO.jpg'),
    img('kit.webp'),
  ],
}

/** Imagens do acervo usadas em vitrines decorativas (marquee/hero). */
export const showcase = [
  img('KIT 1 MESVERSARIO.jpg'),
  img('ACRILICO MICKEY.png'),
  img('TOPO DE BOLO 01.png'),
  img('MCQUEEN.png'),
  img('MILK SIMPLES.jpg'),
  img('PIRAMIDE.png'),
  img('TOPO DE BOLO 02.png'),
  img('LATINHA.png'),
  img('EXEMPLO DE FUNDO.jpg'),
  img('KIT ASTRONAUTA.jpeg'),
  img('POCOYO.jpg'),
  img('KIT LUNA.jpeg'),
]
