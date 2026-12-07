// All copy and data for the page. Edit text here; both languages live side by side.
export type Lang = 'en' | 'pt';

export function getContent(lang: Lang) {
  const en = lang === 'en';
  const T = en ? {
    nWork: 'Work', nEdu: 'Education', nAbout: 'About', nProjects: 'Projects', nPhotos: 'Photos', nBooks: 'What I’ve been reading', nWriting: 'Writing',
    title: 'I build AI and quant systems for investing, currently at JMR Investing.',
    eduCS: 'B.Sc. in Computer Science', eduDS: 'Specialization in Data Science',
    coruj: 'An AI English speaking coach for Brazilians. You talk, it talks back, and every mistake comes back explained in Portuguese.',
    photosIntro: 'Trips, cars and whatever else ends up on my camera roll.', 
    underfit: 'BUILDING A LONG-SHORT EQUITY PORTFOLIO IN PUBLIC', personalName: 'Personal', personal: 'ESSAYS AND OPINIONS', allSubstack: 'All on Substack',
    footHead: 'Ideas and only ideas can light the darkness.', fElsewhere: 'Elsewhere', orLinkedin: 'or message me on',
    nConsult: 'Let’s talk', helpLabel: 'What I can help with', consultTitle: 'One-hour session', consultText: 'If you’re stuck on something in investing, data or AI, we can spend an hour on it together. I’ll share what I’ve learned so far and send you a short written summary afterwards. Payment is made when you book.', consultTag1: '60 min', consultTag2: 'Video call', consultTag3: 'English or Portuguese', introTitle: 'Intro call', introText: 'Tell me what you’re working on and we’ll see whether I’m the right person to help. No commitment.', free: 'Free', introCta: 'Book intro call', consultCta: 'Book a session', consultAlt: 'or open the booking page',
  } : {
    nWork: 'Trajetória', nEdu: 'Formação', nAbout: 'Sobre', nProjects: 'Projetos', nPhotos: 'Fotos', nBooks: 'O que tenho lido', nWriting: 'Escrita',
    title: 'Construo sistemas de IA e quant para investimentos, hoje na JMR Investing.',
    eduCS: 'Bacharelado em Ciência da Computação', eduDS: 'Especialização em Ciência de Dados',
    coruj: 'Um coach de conversação em inglês com IA, feito para brasileiros. Você fala, ele responde, e cada erro volta explicado em português.',
    photosIntro: 'Viagens, carros e o que mais for parar no rolo da câmera.', 
    underfit: 'MONTANDO UMA CARTEIRA LONG-SHORT DE AÇÕES EM PÚBLICO', personalName: 'Pessoal', personal: 'ENSAIOS E OPINIÕES', allSubstack: 'Tudo no Substack',
    footHead: 'Ideias e somente ideias podem iluminar a escuridão.', fElsewhere: 'Por aí', orLinkedin: 'ou me chame no',
    nConsult: 'Vamos conversar', helpLabel: 'Como posso ajudar', consultTitle: 'Sessão de uma hora', consultText: 'Se você está travado em algo de investimentos, dados ou IA, podemos passar uma hora juntos nisso. Compartilho o que aprendi até aqui e depois te mando um resumo curto por escrito. O pagamento é feito no agendamento.', consultTag1: '60 min', consultTag2: 'Videochamada', consultTag3: 'Inglês ou português', introTitle: 'Conversa inicial', introText: 'Me conte no que você está trabalhando e vemos juntos se sou a pessoa certa para ajudar. Sem compromisso.', free: 'Grátis', introCta: 'Agendar conversa', consultCta: 'Agendar', consultAlt: 'ou abra a página de agendamento',
  };
  const bio = en ? [
    'I grew up in Timbó, a small town in Santa Catarina, and started working in 2013 answering support calls at Unifique, the state’s largest internet provider. A year and a half later I was coordinating the 27-person support team, training analysts to solve the hard problems.',
    'While studying Computer Science at FURB, I moved to Ambev Tech: first infrastructure, then DevOps on Azure, then machine learning for logistics, with more than 100 models in production. A specialization in Data Science followed.',
    'In 2021 I went to ASA Investments in Rio and found the problem I wanted to keep working on: markets. Then nearly three years at Nu Asset in São Paulo as a quant researcher, building ETFs, asset allocation models and the backtest engine behind them.',
    'Today I’m back in Timbó, working remotely on the research and data systems behind a long-short equity book at JMR Investing. On Underfit, I’m building a long-short equity portfolio in public. The rest is side projects, books, the gym, video games, movies, cooking and barbecue.'
  ] : [
    'Cresci em Timbó, uma cidade pequena de Santa Catarina, e comecei a trabalhar em 2013 atendendo suporte na Unifique, a maior provedora de internet do estado. Um ano e meio depois coordenava o time de 27 pessoas, treinando analistas para resolver os problemas difíceis.',
    'Enquanto cursava Ciência da Computação na FURB, fui para a Ambev Tech: infraestrutura, depois DevOps na Azure, depois machine learning para logística, com mais de 100 modelos em produção. Veio uma especialização em Ciência de Dados.',
    'Em 2021 fui para a ASA Investments, no Rio, e encontrei o problema em que queria continuar: mercados. Depois quase três anos na Nu Asset, em São Paulo, como pesquisador quantitativo, criando ETFs, modelos de alocação e o motor de backtest por trás deles.',
    'Hoje estou de volta a Timbó, trabalhando remoto nos sistemas de pesquisa e dados de um book long-short de ações na JMR Investing. Na Underfit, monto uma carteira long-short de ações em público. O resto é projetos paralelos, livros, academia, video game, filmes, cozinha e churrasco.'
  ];
  const work = [
    { logo: '/img/logos/jmr.jpg', role: 'AI Equity Research Engineer', org: 'JMR Investing', when: en ? 'MAY 2026 – NOW' : 'MAI 2026 – HOJE', place: en ? 'REMOTE' : 'REMOTO',
      desc: en ? ['Building an AI-first equity research tool from scratch: proprietary factor scores, sell-side research and external data in one place.', 'Running the data framework end to end, from raw sources to what the model sees.', 'Covering names directly: filings, earnings and sell-side, read through to a written view.']
               : ['Construindo do zero uma ferramenta de pesquisa de ações com IA: fatores proprietários, research sell-side e dados externos num só lugar.', 'Toco o framework de dados de ponta a ponta, da fonte bruta ao que o modelo enxerga.', 'Cubro empresas diretamente: filings, resultados e sell-side, até uma tese escrita.'],
      stack: ['Python', 'Azure', 'FastAPI', 'PostgreSQL', 'Claude Code'] },
    { logo: '/img/logos/nu.jpg', role: 'Quantitative Researcher', org: 'Nu Asset Management', when: en ? 'AUG 2023 – MAY 2026' : 'AGO 2023 – MAI 2026', place: 'SÃO PAULO',
      desc: en ? ['Researched and developed the Nu Ibov Smart High Beta and Low Volatility ETFs (HIGH11, LVOL11).', 'Maintained the Nu Seleção asset allocation models, inspired by Black-Litterman and Markowitz.', 'Designed and ran the backtest engine for the proprietary ETFs.']
               : ['Pesquisei e desenvolvi os ETFs Nu Ibov Smart High Beta e Low Volatility (HIGH11, LVOL11).', 'Mantive os modelos de alocação da Nu Seleção, inspirados em Black-Litterman e Markowitz.', 'Desenhei e mantive o motor de backtest dos ETFs proprietários.'],
      stack: ['Python', 'Pandas', 'Scikit-learn', 'Databricks', 'Plotly', 'Streamlit', 'Agentic AI'] },
    { logo: '/img/logos/asa.png', role: 'Data Analyst', org: 'ASA Investments', when: en ? 'MAY 2021 – FEB 2023' : 'MAI 2021 – FEV 2023', place: 'RIO DE JANEIRO',
      desc: en ? ['Built and ran the firm’s dashboard for the equity team.', 'Designed a backtest framework for long-short and momentum strategies.', 'Gathered alternative data through scraping, APIs and government datasets.']
               : ['Construí e mantive o dashboard da gestora para o time de ações.', 'Desenhei um framework de backtest para estratégias long-short e momentum.', 'Coletei dados alternativos via scraping, APIs e bases do governo.'],
      stack: ['Bloomberg Terminal', 'Python', 'Django', 'PostgreSQL', 'Azure', 'Plotly'] },
    { logo: '/img/logos/ambev.jpg', role: en ? 'Data Analyst, DevOps and Infrastructure' : 'Analista de Dados, DevOps e Infraestrutura', org: 'Ambev Tech', when: en ? 'NOV 2018 – MAY 2021' : 'NOV 2018 – MAI 2021', place: 'BLUMENAU',
      steps: [{ role: en ? 'Data Analyst' : 'Analista de Dados', when: en ? 'OCT 2020 – MAY 2021' : 'OUT 2020 – MAI 2021' }, { role: en ? 'DevOps Engineer' : 'Engenheiro DevOps', when: en ? 'NOV 2019 – OCT 2020' : 'NOV 2019 – OUT 2020' }, { role: en ? 'Infrastructure Analyst' : 'Analista de Infraestrutura', when: 'NOV 2018 – NOV 2019' }],
      desc: en ? ['Built ML models (XGBoost, LightGBM) for logistics and warehouse operations; ran a platform deploying 100+ models.', 'Architected Azure solutions and CI/CD with GitHub Actions and Azure DevOps.', 'Started on infrastructure monitoring and automation for AB InBev.']
               : ['Modelos de ML (XGBoost, LightGBM) para logística e armazéns; plataforma com mais de 100 modelos em produção.', 'Arquitetura na Azure e CI/CD com GitHub Actions e Azure DevOps.', 'Comecei em monitoramento e automação de infraestrutura da AB InBev.'],
      stack: ['Python', 'Scikit-learn', 'SQL Server', 'Azure', 'Kubernetes', 'Datadog'] },
    { logo: '/img/logos/unifique.png', role: en ? 'Technical Support Coordinator' : 'Coordenador de Suporte Técnico', org: 'Unifique', when: en ? 'MAR 2013 – APR 2018' : 'MAR 2013 – ABR 2018', place: 'TIMBÓ',
      steps: [{ role: en ? 'Technical Support Coordinator' : 'Coordenador de Suporte Técnico', when: en ? 'SEP 2014 – APR 2018' : 'SET 2014 – ABR 2018' }, { role: en ? 'Technical Support Analyst' : 'Analista de Suporte Técnico', when: en ? 'MAR 2013 – SEP 2014' : 'MAR 2013 – SET 2014' }],
      desc: en ? ['Led a 27-person support team at Santa Catarina’s largest internet provider.', 'Trained new analysts to solve high-complexity problems, and hired them.', 'Started as an analyst on the ISP backbone: VLAN, MPLS, fiber and radio links.']
               : ['Liderei um time de 27 pessoas no suporte da maior provedora de Santa Catarina.', 'Treinei e contratei analistas para resolver problemas de alta complexidade.', 'Comecei como analista no backbone do provedor: VLAN, MPLS, fibra e rádio.'],
      stack: ['Networking', 'Zabbix', 'Nagios', 'Linux'] }
  ];
  // Square 640px crops with a light warm grade; alt describes what is in the frame.
  const photos = [
    { name: 'Jungfraujoch', cap: en ? 'SWITZERLAND, 2025' : 'SUÍÇA, 2025', img: '/img/photos/jungfraujoch.jpg', alt: en ? 'Rafael and his wife on the Jungfraujoch viewing deck, glacier behind them' : 'Rafael e a esposa no mirante do Jungfraujoch, com a geleira ao fundo' },
    { name: en ? 'Lauterbrunnen Valley' : 'Vale de Lauterbrunnen', cap: en ? 'SWITZERLAND, 2025' : 'SUÍÇA, 2025', img: '/img/photos/lauterbrunnen.jpg', alt: en ? 'Snow-capped peaks above the Lauterbrunnen valley' : 'Picos nevados sobre o vale de Lauterbrunnen' },
    { name: 'Interlaken', cap: en ? 'SWITZERLAND, 2025' : 'SUÍÇA, 2025', img: '/img/photos/interlaken.jpg', alt: en ? 'Rafael walking past a pollarded tree, Alps in the background' : 'Rafael caminhando ao lado de uma árvore podada, com os Alpes ao fundo' },
    { name: en ? 'Pagani museum' : 'Museu da Pagani', cap: en ? 'ITALY, 2025' : 'ITÁLIA, 2025', img: '/img/photos/pagani.jpg', alt: en ? 'A red Pagani with its doors open at the Pagani museum' : 'Um Pagani vermelho de portas abertas no museu da Pagani' },
    { name: 'Santiago', cap: 'CHILE, 2024', img: '/img/photos/santiago.jpg', alt: en ? 'Rafael looking over Santiago and the Andes from a tower window' : 'Rafael olhando Santiago e os Andes da janela de uma torre' },
    { name: 'Embalse El Yeso', cap: 'CHILE, 2024', img: '/img/photos/chile.jpg', alt: en ? 'Rafael smiling at the El Yeso reservoir, snowy mountains behind' : 'Rafael sorrindo no Embalse El Yeso, com montanhas nevadas ao fundo' },
    { name: 'Rio de Janeiro', cap: 'RIO DE JANEIRO, 2021', img: '/img/photos/rio.jpg', alt: en ? 'Selfie of Rafael and his wife with Sugarloaf Mountain behind' : 'Selfie de Rafael e a esposa com o Pão de Açúcar ao fundo' },
    { name: 'BMW 328i F30', cap: en ? 'MY OLD CAR' : 'MEU ANTIGO CARRO', img: '/img/photos/bmw.jpg', alt: en ? 'A black BMW 328i parked in an old brick warehouse' : 'Uma BMW 328i preta parada num galpão antigo de tijolos' },
    { name: 'Audi A3 8L', cap: en ? 'MY CAR' : 'MEU CARRO', img: '/img/photos/audi.jpg', alt: en ? 'A dark blue Audi A3 on a dirt road above a green valley' : 'Um Audi A3 azul-escuro numa estrada de terra sobre um vale verde' },
    { name: 'Buenos Aires', cap: 'ARGENTINA, 2017', img: '/img/photos/buenos-aires.jpg', alt: en ? 'The Floralis Genérica steel flower sculpture' : 'A escultura de aço Floralis Genérica' },
    { name: 'Marina Bay', cap: en ? 'SINGAPORE, 2017' : 'SINGAPURA, 2017', img: '/img/photos/singapore.jpg', alt: en ? 'Singapore skyline on a rainy day, seen from Marina Bay' : 'O skyline de Singapura num dia de chuva, visto de Marina Bay' },
    { name: 'Phi Phi', cap: en ? 'THAILAND, 2017' : 'TAILÂNDIA, 2017', img: '/img/photos/phi-phi.jpg', alt: en ? 'The flower-covered bow of a longtail boat in a turquoise lagoon' : 'A proa enfeitada de flores de um barco long-tail numa lagoa turquesa' },
    { name: 'Ko Rang Nok', cap: en ? 'THAILAND, 2017' : 'TAILÂNDIA, 2017', img: '/img/photos/thailand.jpg', alt: en ? 'Selfie of Rafael in a life jacket between the limestone cliffs of Ko Rang Nok' : 'Selfie de Rafael de colete salva-vidas entre os paredões de calcário de Ko Rang Nok' }
  ];
  const edu = [
    { title: T.eduDS, logo: '/img/logos/furb.png', when: 'FURB, BLUMENAU, 2019 – 2022' },
    { title: T.eduCS, logo: '/img/logos/furb.png', when: 'FURB, BLUMENAU, 2014 – 2019' }
  ];
  const helps = en ? [
    { title: 'Asset allocation', text: 'Strategic and tactical models, Black-Litterman views, risk budgets.' },
    { title: 'Portfolio construction', text: 'Optimization with real constraints, factor exposures, rebalancing.' },
    { title: 'Systematic investing', text: 'From idea to tested rules: signals, robust backtests, monitoring.' },
    { title: 'AI for investment research', text: 'Agents that read filings and earnings calls, tools on your own data.' }
  ] : [
    { title: 'Alocação de ativos', text: 'Modelos estratégicos e táticos, views Black-Litterman, orçamento de risco.' },
    { title: 'Construção de carteiras', text: 'Otimização com restrições reais, fatores, rebalanceamento.' },
    { title: 'Investimentos sistemáticos', text: 'Da ideia a regras testadas: sinais, backtests robustos, monitoramento.' },
    { title: 'IA para research', text: 'Agentes que leem filings e teleconferências, ferramentas com seus dados.' }
  ];
  const underfit = [
    { title: 'Back to the drawing board', date: 'Nov 2026', url: 'https://underfit.substack.com/p/back-to-the-drawing-board' },
    { title: 'Portfolio Update #1', date: 'Sep 2026', url: 'https://underfit.substack.com/p/portfolio-update-1-august-2026' },
    { title: 'I Know What You Did Last Quarter', date: 'Aug 2026', url: 'https://underfit.substack.com/p/i-know-what-you-did-last-quarter' },
    { title: 'Diving into messy markets', date: 'Aug 2026', url: 'https://underfit.substack.com/p/diving-into-messy-markets' }
  ];
  const B = [
    ['The Humble Investor','Daniel Rasmussen','/img/books/humble-investor.jpg'],['A arte de gastar dinheiro','Morgan Housel','/img/books/arte-gastar.jpg'],['Psicologia Financeira','Morgan Housel','/img/books/psicologia-financeira.jpg'],
    ['Epaminondas, o gato explicador','Clóvis de Barros Filho','/img/books/epaminondas.jpg'],['O cão dos Baskerville','Arthur Conan Doyle','/img/books/baskerville.jpg'],['Contra um mundo melhor','Luiz Felipe Pondé','/img/books/contra-mundo.jpg'],
    ['Originais','Adam Grant','/img/books/originais.jpg'],['12 Regras para a vida','Jordan Peterson','/img/books/12-regras.jpg'],['Bora Vender','Alfredo Soares','/img/books/bora-vender.jpg'],
    ['O velho e o mar','Ernest Hemingway','/img/books/velho-mar.jpg'],['Ninguém é fodido por acaso','Ricardo Bellino','/img/books/ninguem-fodido.jpg'],['O que se vê e o que não se vê','Frédéric Bastiat','/img/books/o-que-se-ve.jpg'],
    ['Buracos Negros','Stephen Hawking','/img/books/buracos-negros.jpg'],['Como mentir com estatística','Darrell Huff','/img/books/mentir-estatistica.jpg'],['Pense Simples','Gustavo Caetano','/img/books/pense-simples.jpg'],
    ['As Seis Lições','Ludwig von Mises','/img/books/seis-licoes.jpg'],['Arrume a sua cama','William H. McRaven','/img/books/arrume-cama.jpg'],['Como convencer alguém em 90 segundos','Nicholas Boothman','/img/books/convencer-90s.jpg'],
    ['Trading in the Zone','Mark Douglas','/img/books/trading-zone.jpg'],['Ponto de Inflexão','Flávio Augusto da Silva','/img/books/ponto-inflexao.jpg'],['Fahrenheit 451','Ray Bradbury','/img/books/fahrenheit-451.jpg'],
    ['Mais rápido e melhor','Charles Duhigg','/img/books/mais-rapido.jpg'],['Fora de série','Malcolm Gladwell','/img/books/fora-de-serie.jpg'],['Pai rico, pai pobre','Robert Kiyosaki','/img/books/pai-rico.jpg'],
    ['O Poder do Hábito','Charles Duhigg','/img/books/poder-do-habito.jpg'],['As armas da persuasão','Robert B. Cialdini','/img/books/armas-persuasao.jpg'],['Os mitos do dinheiro','Gabriel Torres','/img/books/mitos-dinheiro.jpg'],
    ['Geração de Valor 3','Flávio Augusto da Silva','/img/books/geracao-valor-3.jpg'],['Sonho Grande','Cristiane Correa','/img/books/sonho-grande.jpg'],['Aforismos','Oscar Wilde','/img/books/aforismos.jpg'],
    ['A Revolução dos Bichos','George Orwell','/img/books/revolucao-bichos.jpg'],['Os segredos dos casais inteligentes','Gustavo Cerbasi','/img/books/casais.jpg'],['Mentes Milionárias','Hausner, Aubele, Freeman','/img/books/mentes-milionarias.jpg'],
    ['A menina do vale 2','Bel Pesce','/img/books/menina-vale-2.jpg'],['A menina do vale','Bel Pesce','/img/books/menina-vale.jpg'],['Geração de Valor 2','Flávio Augusto da Silva','/img/books/geracao-valor-2.jpg'],
    ['Geração de Valor','Flávio Augusto da Silva','/img/books/geracao-valor.jpg'],['Bitcoin, a moeda na era digital','Fernando Ulrich','/img/books/bitcoin.jpg']
  ];
  const B2 = B as [string, string, string][];
  return {
    t: T, bio, edu, photos, helps, underfit,
    work: work.map((j: any) => ({ ...j, single: !j.steps, multi: !!j.steps, steps: j.steps || [] })),
    books: B2.map(([title, author, img]) => ({ title, author, img: img! })),
  };
}
