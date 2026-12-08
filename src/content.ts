// All copy and data for the page. Edit text here; both languages live side by side.
export type Lang = 'en' | 'pt';

export function getContent(lang: Lang) {
  const en = lang === 'en';
  const T = en ? {
    nWork: 'Work', nEdu: 'Education', nAbout: 'About', nProjects: 'Projects', nPhotos: 'Photos', nBooks: 'What I’ve been reading', nWriting: 'Writing',
    since: 'Since 2013', motto: 'Notes on markets, code and books', leadH: 'Former tech support analyst now writes research software for investors', deck: 'He reads more than he writes, and writes about markets when he has something to say.', leadP: 'Rafael Rossi started answering support calls at an internet provider in 2013. Since then he has worked on infrastructure and machine learning at Ambev Tech, data at ASA Investments and quant research at Nu Asset. Today he builds AI tools for equity research at JMR Investing.', find1: 'He is on', and: 'and', cap: 'The author, cut and pasted.', inside: 'Inside', latest: 'Latest on Underfit', nBooksShort: 'Reading',
    title: 'I write code for investment research, read a lot, and sometimes write about markets. I started out in tech support in 2013 and have been learning on the job since.',
    eduCS: 'B.Sc. in Computer Science', eduDS: 'Specialization in Data Science',
    coruj: 'An AI English speaking coach for Brazilians. You talk, it talks back, and every mistake comes back explained in Portuguese.',
    photosIntro: 'Trips, cars and whatever else ends up on my camera roll.', 
    underfit: 'BUILDING A LONG-SHORT EQUITY PORTFOLIO IN PUBLIC', personalName: 'Personal', personal: 'ESSAYS AND OPINIONS', allSubstack: 'All on Substack',
    footHead: 'Ideas and only ideas can light the darkness.', fElsewhere: 'Elsewhere', orLinkedin: 'or message me on',
    nConsult: 'Let’s talk', helpLabel: 'What I can help with', consultTitle: 'One-hour session', consultText: 'If you’re stuck on something in investing, data or AI, we can spend an hour on it together. I’ll share what I’ve learned so far and send you a short written summary afterwards. Payment is made when you book.', consultTag1: '60 min', consultTag2: 'Video call', consultTag3: 'English or Portuguese', introTitle: 'Intro call', introText: 'Tell me what you’re working on and we’ll see whether I’m the right person to help. No commitment.', free: 'Free', introCta: 'Book intro call', consultCta: 'Book a session', consultAlt: 'or open the booking page',
  } : {
    nWork: 'Trajetória', nEdu: 'Formação', nAbout: 'Sobre', nProjects: 'Projetos', nPhotos: 'Fotos', nBooks: 'O que tenho lido', nWriting: 'Escrita',
    since: 'Desde 2013', motto: 'Notas sobre mercado, código e livros', leadH: 'Ex-analista de suporte técnico agora desenvolve software de pesquisa para investidores', deck: 'Lê mais do que escreve, e escreve sobre mercado quando tem algo a dizer.', leadP: 'Rafael Rossi começou atendendo ligações de suporte num provedor de internet em 2013. Depois passou por infraestrutura e machine learning na Ambev Tech, dados na ASA Investments e pesquisa quantitativa na Nu Asset. Hoje constrói ferramentas de IA para pesquisa de ações na JMR Investing.', find1: 'Ele está no', and: 'e no', cap: 'O autor, recortado e colado.', inside: 'Nesta edição', latest: 'Último texto na Underfit', nBooksShort: 'Leituras',
    title: 'Escrevo código para pesquisa de investimentos, leio bastante e, de vez em quando, escrevo sobre mercado. Comecei no suporte técnico em 2013 e venho aprendendo no caminho desde então.',
    eduCS: 'Bacharelado em Ciência da Computação', eduDS: 'Especialização em Ciência de Dados',
    coruj: 'Um app para praticar inglês conversando por áudio com IA, feito para brasileiros. Você manda um áudio, recebe a resposta também em áudio, e cada erro vem corrigido com a explicação em português.',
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
    { name: en ? 'Ferrari museum' : 'Museu da Ferrari', cap: en ? 'ITALY, 2025' : 'ITÁLIA, 2025', img: '/img/photos/ferrari.jpg', alt: en ? 'A red Ferrari F40 on display at the Ferrari museum' : 'Uma Ferrari F40 vermelha em exposição no museu da Ferrari' },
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
    { title: 'Construção de portfólios', text: 'Otimização com restrições reais, fatores, rebalanceamento.' },
    { title: 'Investimentos sistemáticos', text: 'Da ideia a regras testadas: sinais, backtests robustos, monitoramento.' },
    { title: 'IA para research', text: 'Agentes que leem filings e teleconferências, ferramentas com seus dados.' }
  ];
  const underfit = [
    { title: 'Back to the drawing board', date: 'Nov 2026', url: 'https://underfit.substack.com/p/back-to-the-drawing-board' },
    { title: 'Portfolio Update #1', date: 'Sep 2026', url: 'https://underfit.substack.com/p/portfolio-update-1-august-2026' },
    { title: 'I Know What You Did Last Quarter', date: 'Aug 2026', url: 'https://underfit.substack.com/p/i-know-what-you-did-last-quarter' },
    { title: 'Diving into messy markets', date: 'Aug 2026', url: 'https://underfit.substack.com/p/diving-into-messy-markets' }
  ];
  // Newest first. audio marks books Rafael listened to as audiobooks.
  const books: { title: string; author: string; img: string; year: number; audio?: boolean }[] = [
    { title: 'The Humble Investor', author: 'Daniel Rasmussen', img: '/img/books/humble-investor.jpg', year: 2026 },
    { title: 'A arte de gastar dinheiro', author: 'Morgan Housel', img: '/img/books/arte-gastar.jpg', year: 2025 },
    { title: 'Psicologia Financeira', author: 'Morgan Housel', img: '/img/books/psicologia-financeira.jpg', year: 2025 },
    { title: 'Epaminondas, o gato explicador', author: 'Clóvis de Barros Filho', img: '/img/books/epaminondas.jpg', year: 2024 },
    { title: 'O cão dos Baskerville', author: 'Arthur Conan Doyle', img: '/img/books/baskerville.jpg', year: 2023 },
    { title: 'Contra um mundo melhor', author: 'Luiz Felipe Pondé', img: '/img/books/contra-mundo.jpg', year: 2023 },
    { title: 'Originais', author: 'Adam Grant', img: '/img/books/originais.jpg', year: 2023 },
    { title: '12 Regras para a vida', author: 'Jordan Peterson', img: '/img/books/12-regras.jpg', year: 2021 },
    { title: 'Bora Vender', author: 'Alfredo Soares', img: '/img/books/bora-vender.jpg', year: 2021 },
    { title: 'O velho e o mar', author: 'Ernest Hemingway', img: '/img/books/velho-mar.jpg', year: 2020 },
    { title: 'Ninguém é fodido por acaso', author: 'Ricardo Bellino', img: '/img/books/ninguem-fodido.jpg', year: 2020 },
    { title: 'O que se vê e o que não se vê', author: 'Frédéric Bastiat', img: '/img/books/o-que-se-ve.jpg', year: 2020 },
    { title: 'Buracos Negros', author: 'Stephen Hawking', img: '/img/books/buracos-negros.jpg', year: 2020 },
    { title: 'Como mentir com estatística', author: 'Darrell Huff', img: '/img/books/mentir-estatistica.jpg', year: 2020 },
    { title: 'Pense Simples', author: 'Gustavo Caetano', img: '/img/books/pense-simples.jpg', year: 2020 },
    { title: 'As Seis Lições', author: 'Ludwig von Mises', img: '/img/books/seis-licoes.jpg', year: 2020 },
    { title: 'Arrume a sua cama', author: 'William H. McRaven', img: '/img/books/arrume-cama.jpg', year: 2020 },
    { title: 'Como convencer alguém em 90 segundos', author: 'Nicholas Boothman', img: '/img/books/convencer-90s.jpg', year: 2020 },
    { title: 'Trading in the Zone', author: 'Mark Douglas', img: '/img/books/trading-zone.jpg', year: 2019, audio: true },
    { title: 'Ponto de Inflexão', author: 'Flávio Augusto da Silva', img: '/img/books/ponto-inflexao.jpg', year: 2019 },
    { title: 'Fahrenheit 451', author: 'Ray Bradbury', img: '/img/books/fahrenheit-451.jpg', year: 2019 },
    { title: 'Mais rápido e melhor', author: 'Charles Duhigg', img: '/img/books/mais-rapido.jpg', year: 2018 },
    { title: 'Fora de série', author: 'Malcolm Gladwell', img: '/img/books/fora-de-serie.jpg', year: 2018 },
    { title: 'Pai rico, pai pobre', author: 'Robert Kiyosaki', img: '/img/books/pai-rico.jpg', year: 2018, audio: true },
    { title: 'O Poder do Hábito', author: 'Charles Duhigg', img: '/img/books/poder-do-habito.jpg', year: 2017 },
    { title: 'As armas da persuasão', author: 'Robert B. Cialdini', img: '/img/books/armas-persuasao.jpg', year: 2016 },
    { title: 'Os mitos do dinheiro', author: 'Gabriel Torres', img: '/img/books/mitos-dinheiro.jpg', year: 2016 },
    { title: 'Geração de Valor 3', author: 'Flávio Augusto da Silva', img: '/img/books/geracao-valor-3.jpg', year: 2016 },
    { title: 'Sonho Grande', author: 'Cristiane Correa', img: '/img/books/sonho-grande.jpg', year: 2016 },
    { title: 'Aforismos', author: 'Oscar Wilde', img: '/img/books/aforismos.jpg', year: 2015 },
    { title: 'A Revolução dos Bichos', author: 'George Orwell', img: '/img/books/revolucao-bichos.jpg', year: 2015 },
    { title: 'Os segredos dos casais inteligentes', author: 'Gustavo Cerbasi', img: '/img/books/casais.jpg', year: 2015 },
    { title: 'Mentes Milionárias', author: 'Hausner, Aubele, Freeman', img: '/img/books/mentes-milionarias.jpg', year: 2015 },
    { title: 'A menina do vale 2', author: 'Bel Pesce', img: '/img/books/menina-vale-2.jpg', year: 2015 },
    { title: 'A menina do vale', author: 'Bel Pesce', img: '/img/books/menina-vale.jpg', year: 2015 },
    { title: 'Geração de Valor 2', author: 'Flávio Augusto da Silva', img: '/img/books/geracao-valor-2.jpg', year: 2015 },
    { title: 'Geração de Valor', author: 'Flávio Augusto da Silva', img: '/img/books/geracao-valor.jpg', year: 2014 },
    { title: 'Bitcoin, a moeda na era digital', author: 'Fernando Ulrich', img: '/img/books/bitcoin.jpg', year: 2014 }
  ];
  return {
    t: T, bio, edu, photos, helps, underfit,
    work: work.map((j: any) => ({ ...j, single: !j.steps, multi: !!j.steps, steps: j.steps || [] })),
    books: books.map((b) => ({ ...b, when: b.audio ? `${b.year} · ${en ? 'audiobook' : 'audiolivro'}` : String(b.year) })),
  };
}
