import { Imovel, Testimonial } from "./types";

export const PROPERTIES: Imovel[] = [
  {
    id: 1,
    title: "Oportunidade Única! 10,7 Alqueires de Terra em Edeia-GO",
    price: "R$ 2.300.000 à vista",
    priceNumeric: 2300000,
    location: "Edeia - GO (Apenas 5 km da cidade)",
    area: "10,7 Alqueires (51,7 Hectares)",
    description: "Somente a terra, sem benfeitorias. Tem 1 represa. Ideal para plantio ou arrendar. 7 alqueires plantáveis + pode abrir mais 1,5 (90% produtiva). Acesso facilitado. Documentação pronta para transferência. Preço baixado para vender rápido! Aceita proposta. Pode pagar parte com imóvel ou veículo.",
    details: [
      "7 alqueires já prontos para plantio",
      "Possibilidade de abertura de mais 1,5 alqueire (atingindo 90% de área produtiva)",
      "Excelente recurso hídrico: duas represas grandes na propriedade",
      "Apenas 5 km da cidade de Edeia-GO com acesso facilitado",
      "Documentação 100% em dia, escriturada e pronta para transferência imediata",
      "Excelente opção para arrendamento de grãos ou início de cultivo próprio",
      "Aceita proposta: possibilidade de permuta parcial com imóveis urbanos ou veículos"
    ],
    tags: ["Lavoura", "Sem Benfeitorias", "Represa", "Permuta"],
    images: [
      "https://i.ibb.co/xK98gdmP/749651641-2485413245315343-5937617463549364004-n.jpg",
      "https://i.ibb.co/BH4556Fr/750974940-2221126278454799-423282015287203336-n.jpg",
      "https://i.ibb.co/zVRZ0z4V/751293390-1661641528244372-8563130023747154677-n.jpg",
      "https://i.ibb.co/W4px2kYn/753163923-1082011817687252-2204707286324068547-n.jpg",
      "https://i.ibb.co/Y4fBYgVz/753237003-1775701550513313-3326297401403327538-n.jpg"
    ],
    highlights: [
      { label: "Área Total", value: "10,7 Alq." },
      { label: "Área Plantável", value: "Até 8,5 Alq." },
      { label: "Distância da Cidade", value: "5 km" },
      { label: "Represas", value: "2 Grandes" }
    ]
  },
  {
    id: 2,
    title: "Fazenda 11 Alqueiros com Lavoura em Produção - Próximo a Morrinhos",
    price: "R$ 2.850.000 à vista",
    priceNumeric: 2850000,
    location: "Morrinhos - GO (Região Almas, próximo ao povoado de Marcelânia)",
    area: "11 Alqueires (53,2 Hectares)",
    description: "Terra semi-plana com lavoura estabelecida há 5 anos. Possui 8 alqueiros de plantio e o restante destinado para gado. Propriedade toda cercada. Casa completa com 4 quartos, 3 banheiros, 2 salas, cozinha e amplas áreas de convivência. Rica em água: conta com 2 represas, 3 tanques de peixes e bica d'água com queda livre.",
    details: [
      "Terra semi-plana de alta fertilidade cultivando soja/milho há 5 anos consecutivos",
      "8 alqueires dedicados à lavoura e 3 alqueires em pastagem formada de primeira linha",
      "Estrutura completa: casa sede de 4 quartos, 3 banheiros, 2 salas de estar e cozinha espaçosa",
      "Excelente infraestrutura de lazer e produção: 2 represas de porte e 3 tanques prontos com peixes (tambaqui, pial e caranha)",
      "Recurso hídrico incomparável: bica d'água abundante com queda livre direto na sede",
      "Toda cercada com arame liso e divisões de pastos ideais",
      "Facilidade comercial incrível: aceita permuta de até 50% do valor em outros bens"
    ],
    tags: ["Sede Completa", "Lavoura 5 Anos", "Tanques de Peixe", "Permuta 50%"],
    images: [
      "https://i.ibb.co/x8tnw621/749608944-1801264284203521-449947473107352862-n.jpg",
      "https://i.ibb.co/DD9rTq20/749608950-2129675964276675-3068786000830180677-n.jpg",
      "https://i.ibb.co/SwjrFD4c/749651641-2485413245315343-5937617463549364004-n.jpg",
      "https://i.ibb.co/pB0dsb3G/750229429-2143171356243036-5562617151634454247-n.jpg",
      "https://i.ibb.co/xSwZw3DG/751001063-1013158118303305-7154837536060093780-n.jpg",
      "https://i.ibb.co/fzFj68zH/751914509-969621206112324-522633008713357209-n.jpg",
      "https://i.ibb.co/kVCbs7gL/752346898-1025018876934745-309577361875592598-n.jpg",
      "https://i.ibb.co/X6N25xv/752497315-1501007951353103-6777938683485296754-n.jpg",
      "https://i.ibb.co/mFYxSZdz/752674207-1370502731695911-6626593592104481596-n.jpg",
      "https://i.ibb.co/jk59ytMf/753356408-1865118614449481-2914831334631031724-n.jpg",
      "https://i.ibb.co/zTmKSdGK/753715716-1988543158443531-978616337562401316-n.jpg"
    ],
    highlights: [
      { label: "Área Total", value: "11 Alq." },
      { label: "Sede", value: "4 Quartos" },
      { label: "Peixes", value: "3 Tanques" },
      { label: "Lavoura", value: "Há 5 anos" }
    ]
  },
  {
    id: 3,
    title: "Fazenda 14 Alqueiros 100% Produtiva em Pontalina - Próximo à Cidade",
    price: "R$ 340.000 / Alqueiro",
    priceNumeric: 4760000,
    location: "Pontalina - GO (Apenas 13 km da cidade, asfalto e acesso perfeito)",
    area: "14 Alqueires (67,7 Hectares)",
    description: "Excelente oportunidade em Pontalina! Terra 100% aproveitável para agricultura, plantando há 14 anos consecutivos com ótimos índices de safra e safrinha. Localização nobre, cercada por grandes produtores rurais da região. Contém estrutura funcional com casa simples, curral, tanque de peixe e rego d'água constante.",
    details: [
      "Aproveitamento agrícola absoluto de 100% da área útil",
      "Histórico de produtividade imbatível: planta soja e milho há 14 anos (safra e safrinha)",
      "Região consolidada cercada por grandes produtores de alta tecnologia agrícola",
      "Sede com casa simples de apoio, curral funcional para manejo rápido",
      "Abastecida por tanque de peixe e rego d'água encanada de queda natural",
      "Apenas 13 km do centro urbano de Pontalina-GO com vias de escoamento impecáveis",
      "Condições facilitadas: aceita permuta de imóvel urbano sob análise e prazos flexíveis"
    ],
    tags: ["100% Plantável", "14 Anos Lavoura", "Pontalina", "Rego D'água"],
    images: [
      "https://i.ibb.co/6RT9y65M/749491326-1013140111328801-5323313296796826030-n.jpg",
      "https://i.ibb.co/Pzgj70R4/750892949-1541536210788207-4295856963185019163-n.jpg",
      "https://i.ibb.co/Mkp2577z/751111077-1946496599354689-6248586855620716821-n.jpg",
      "https://i.ibb.co/8gJ1xT50/751181010-1047891907657687-4304800317436032673-n.jpg",
      "https://i.ibb.co/Q3mqwh8h/751437425-1049164997554267-5576587746120458654-n.jpg",
      "https://i.ibb.co/VnmmXj1/751855452-1524076148725277-1059764659839256838-n.jpg",
      "https://i.ibb.co/G4PDGp6w/752936753-3123508844504807-3791092877921140031-n.jpg",
      "https://i.ibb.co/DP9c7wfj/753306083-1708997790345218-2206846836140761407-n.jpg",
      "https://i.ibb.co/FkmTk1Y4/753522113-2177439863192725-4676932922305377438-n.jpg",
      "https://i.ibb.co/zVCLm6YK/753715716-1988543158443531-978616337562401316-n.jpg",
      "https://i.ibb.co/Cpbd1HRj/753826774-27758679433771628-9194343976115429416-n.jpg",
      "https://i.ibb.co/jPbQHD2N/754201739-3181352792060026-3401778808206077023-n.jpg"
    ],
    highlights: [
      { label: "Área Total", value: "14 Alq." },
      { label: "Uso Agrícola", value: "100% Útil" },
      { label: "Tempo Lavoura", value: "14 anos" },
      { label: "Distância", value: "13 km" }
    ]
  },
  {
    id: 4,
    title: "Fazenda 7,5 Alqueiros com Lago e Casa - 9 km de Mairipotaba-GO",
    price: "R$ 3.800.000",
    priceNumeric: 3800000,
    location: "Mairipotaba - GO (Apenas 9 km da cidade, estrada excelente)",
    area: "7,5 Alqueires (36,3 Hectares)",
    description: "Riquíssima em recursos hídricos e de beleza cênica estonteante! Possui casa sede de primeira qualidade, galpão de armazenamento e um magnífico lago de grande porte bem na porta. O lago está povoado com várias espécies nobres de peixes, incluindo caranha, tambaqui e o lendário pirarucu. Um verdadeiro paraíso pronto para morar com paz, segurança ou lucrar com plantio integral.",
    details: [
      "Riquíssima em água, ideal para irrigação ou piscicultura profissional",
      "Casa sede super aconchegante com varandas, acabamento de bom gosto e conforto rural",
      "Galpão para abrigo de tratores, ferramentas, implementos rurais ou ração",
      "Grande lago natural privativo na porta de casa com pier e águas límpidas",
      "Piscicultura ativa: recheado de peixes grandes como caranha, tambaqui e pirarucu",
      "Totalmente aproveitável: topografia excelente que permite plantar em toda a área útil",
      "Lugar paradisíaco, unindo lazer sofisticado com rentabilidade agrícola garantida"
    ],
    tags: ["Lago Privativo", "Sede + Galpão", "Pirarucu", "Rica em Água"],
    images: [
      "https://i.ibb.co/KjTvYv2g/748938573-1446122524238830-3835698915369196840-n-1.jpg",
      "https://i.ibb.co/Z6J5SSdZ/748938573-1446122524238830-3835698915369196840-n.jpg",
      "https://i.ibb.co/Rp9qtNK0/749223082-814722825033140-5406225192001841532-n.jpg",
      "https://i.ibb.co/pvrxqfLy/749314933-1734082034458064-8214290803170408921-n.jpg",
      "https://i.ibb.co/JR9mPCrj/749514175-1348547237448672-1305368262012328919-n.jpg",
      "https://i.ibb.co/4w1WLkWm/749608944-1761125815325148-2383372198659854308-n.jpg",
      "https://i.ibb.co/h1m38hR1/749713812-28450081974578247-4097704915656078218-n.jpg",
      "https://i.ibb.co/LDTh01p1/749981256-2013238129298288-5642456502166146119-n.jpg",
      "https://i.ibb.co/yFsp0sjh/751070948-972861079136982-1131167929191738496-n.jpg",
      "https://i.ibb.co/84XdpJNf/751832917-1055135963572738-1253695396953992882-n.jpg",
      "https://i.ibb.co/WWSQncBS/751855420-3049898235215179-925538935656983116-n.jpg",
      "https://i.ibb.co/G33PvsjL/751882797-3119165284956208-749056104433318910-n.jpg",
      "https://i.ibb.co/whz0wn47/751882808-2226080691562490-8545840298121845105-n.jpg",
      "https://i.ibb.co/9k68wSwK/751938273-1587366002993411-654879196311971123-n-1.jpg",
      "https://i.ibb.co/9k68wSwK/751938273-1587366002993411-654879196311971123-n-1.jpg",
      "https://i.ibb.co/ksccRNk5/752189111-1372009051691205-2806424115154525044-n.jpg",
      "https://i.ibb.co/93nV5sK8/752807199-1357301176354763-9119993599096173628-n-1.jpg",
      "https://i.ibb.co/93nV5sK8/752807199-1357301176354763-9119993599096173628-n-1.jpg",
      "https://i.ibb.co/JjD1hqn2/752993004-1589772109477546-7270201832669745578-n.jpg",
      "https://i.ibb.co/v4N7YQZ0/753686106-2212217156235305-3443850134513520852-n.jpg",
      "https://i.ibb.co/67Z16dpm/754587271-1533345205138716-3741540182613421742-n.jpg"
    ],
    highlights: [
      { label: "Área Total", value: "7,5 Alq." },
      { label: "Sede", value: "Completa" },
      { label: "Lago", value: "Com Pirarucu" },
      { label: "Distância", value: "9 km" }
    ]
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 1,
    name: "Afonso Rodrigues Silveira",
    role: "Produtor de Grãos",
    location: "Pontalina - GO",
    text: "Comprei a fazenda de 14 alqueires com a intermediação do Cleiton. Negócio transparente, rápido e sem enrolação. Ele conhece cada palmo de terra dessa região e me ajudou a conseguir as melhores condições. Recomendo de olhos fechados!",
    rating: 5,
    avatarUrl: "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=150&h=150"
  },
  {
    id: 2,
    name: "Dr. Roberto Mendes Santos",
    role: "Médico Veterinário e Investidor",
    location: "Morrinhos - GO",
    text: "O Cleiton Moura é um profissional fora da curva. Apresentou-me oportunidades que não estavam no mercado comum e intermediou com maestria. A assessoria documental dele foi impecável. Já estamos planejando o próximo investimento rural.",
    rating: 5,
    avatarUrl: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=150&h=150"
  },
  {
    id: 3,
    name: "Luciana Maria de Souza",
    role: "Pecuarista",
    location: "Mairipotaba - GO",
    text: "Minha família procurava uma terra com fartura de água e boa sede. O Cleiton encontrou exatamente o que sonhávamos perto de Mairipotaba. Um atendimento humano, dedicado e com a autoridade que o CRECI dele garante. Nota 10!",
    rating: 5,
    avatarUrl: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=150&h=150"
  },
  {
    id: 4,
    name: "Geraldo Magela de Oliveira",
    role: "Agricultor Familiar",
    location: "Edeia - GO",
    text: "Honestidade é a palavra que define o Cleiton Moura. Fechamos negócio em uma terra excelente e ele deu todo o suporte do começo ao fim. Se você quer comprar ou vender imóvel rural em Goiás, fale com ele.",
    rating: 5,
    avatarUrl: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=150&h=150"
  }
];
