import mediaGroups from './project-media.json';

export function assetUrl(path: string) {
  const basePath = process.env.NEXT_PUBLIC_BASE_PATH || '';
  // Codifica espaços e acentos sem alterar as barras que separam as pastas.
  const encodedPath = path.split('/').map(encodeURIComponent).join('/');

  return `${basePath}${encodedPath}`;
}

type ProjectDetails = {
  // false esconde o projeto do portfólio (grade, filtros e contagens).
  visible: boolean;
  id: string; title: string; category: string; platform: 'mobile' | 'pc' | 'both';
  engine: string; dimension: string; description: string; number: string;
  cover: string; introImage: string; about: string;
  featured: { src: string; type: 'image' | 'video'; label: string; poster?: string };
  links?: { download?: string; github?: string };
};
const projectDetails: ProjectDetails[] = [
  {
    visible: true,
    id: 'duckhunt',
    about: 'Atravesse uma floresta cheia de obstáculos, colete itens e encontre uma rota segura enquanto os patos tentam se vingar. Cada partida tem um terreno gerado proceduralmente, com busca de caminhos que garante ao menos uma passagem possível. Pensado para dispositivos móveis, o jogo também permite acionar a caça por comandos de voz.',
featured: { src: '/assets/projects/duckhunt/DuckHuntCrossyRoadMainImage.webp', type: 'image', label: 'Duck Hunt Crossy Road em destaque' },
    title: 'Duck Hunt Crossy Road',
    category: 'ARCADE',
    platform: 'mobile',
    engine: 'Unity',
    dimension: '2D',
    description: 'O cão de Duck Hunt agora precisa escapar dos patos. Um arcade mobile de inspiração retrô, com obstáculos, coleta de itens e comandos de voz.',
    number: '01',
    cover: '/assets/projects/duckhunt/DuckHuntCrossyRoadMainImage.webp',
    introImage: '/assets/projects/duckhunt/DuckHuntCrossyRoadSecondImage.webp',
  },
  {
    visible: true,
    id: 'boitata',
    about: 'Durante o dia, explore a floresta, colete recursos, recrute animais aliados e melhore o totem principal. À noite, use habilidades táticas para defender o território dos lenhadores. Desenvolvido em colaboração com a Blueberry Turtle durante a GameJam+, Boitatá combina folclore brasileiro, gestão de recursos e tower defense, com inspiração na série Kingdom.',
featured: { src: '/assets/projects/boitata/BoitataMainfirstimage.webp', type: 'image', label: 'Boitatá em destaque' },
links: { download: 'https://boitatawr.itch.io/boitata' },
    title: 'Boitatá',
    platform: 'pc',
    engine: 'Unity',
    dimension: '2D',
    category: 'AÇÃO / TOWER DEFENSE',
    description: 'Proteja a floresta dos lenhadores em uma aventura inspirada no folclore brasileiro e na série Kingdom. Reúna recursos de dia e organize a defesa à noite.',
    number: '02',
    cover: '/assets/projects/boitata/BoitataMainfirstimage.webp',
    introImage: '/assets/projects/boitata/BoitataMainfirstimage.webp',
  },
  {
    visible: true,
    id: 'tiete',
    about: 'Colete recursos e amplie seu exército para destruir a base adversária. As unidades usam o NavMesh da Unity para navegar pelo cenário. A câmera oferece controles por clique e teclado, zoom suave e rotação de 360 graus para acompanhar a batalha e planejar os movimentos.',
featured: { src: '/assets/projects/tiete/TiETeGame.mp4', type: 'video', label: 'Gameplay de Ti & Tê', poster: '/assets/projects/tiete/GameplayPoster.webp' },
    title: 'Ti & Tê',
    platform: 'pc',
    engine: 'Unity',
    dimension: '3D',
    category: 'ESTRATÉGIA EM TEMPO REAL',
    description: 'Colete recursos, forme um exército de peixes com aparência felina e avance contra a base inimiga. Em Ti & Tê, cada decisão muda o rumo da batalha.',
    number: '03',
    cover: '/assets/projects/tiete/Capa.webp',
    introImage: '/assets/projects/tiete/TiETeMain.webp',
  },
];

// Associa os dados de cada projeto aos arquivos de mídia cadastrados no JSON.
export const projects = projectDetails.filter((project) => project.visible).map((project) => ({
  ...project,
  media: mediaGroups.find((group) => group.id === project.id)?.media || [],
}));

export type Project = (typeof projects)[number];
export type ProjectMedia = Project['media'][number];

// As seções aceitam várias mídias e alternam de lado automaticamente.
export function getProjectSections(project: Project) {
  if (project.id === 'duckhunt') {
    return [
      { title: 'Uma nova rota a cada partida', description: 'Desvie de obstáculos e colete itens enquanto procura uma passagem segura pela floresta. O terreno é gerado proceduralmente, com um algoritmo de busca de caminhos que garante ao menos uma rota possível.', media: project.media.filter((item) => /SecondImage/.test(item.src)) },
      { title: 'A caça atende à sua voz', description: 'Os patos estão em busca de vingança. Além de atravessar a floresta, o jogador pode usar comandos de voz para acionar a caça quando eles passam, em uma experiência pensada para dispositivos móveis.', media: project.media.filter((item) => /ThirdImage/.test(item.src)) },
    ];
  }
  if (project.id === 'boitata') {
    return [
      { title: 'Preparação durante o dia', description: 'Explore a floresta, reúna recursos, recrute animais aliados e melhore o totem principal. A preparação sustenta a defesa do território quando a noite chega.', media: project.media.filter((item) => /SecondImage/.test(item.src)) },
      { title: 'Defesa ao anoitecer', description: 'Use habilidades táticas para enfrentar os lenhadores e proteger a floresta. Desenvolvido em colaboração com a Blueberry Turtle durante a GameJam+, o projeto combina folclore brasileiro, gestão de recursos e tower defense.', media: project.media.filter((item) => /ThirdImage/.test(item.src)) },
    ];
  }
  const groups = [
    { title: 'Recursos, tropas e estratégia', description: 'Os recursos coletados permitem criar novas tropas e ampliar o exército. A navegação das unidades utiliza o NavMesh da Unity para conduzir os peixes pelo campo de batalha até a base adversária.', matches: /\/(GameplayPoster\.webp|TiETeGame\.mp4)$/ },
    { title: 'O campo de batalha sob seu controle', description: 'A câmera oferece navegação por clique e teclado, zoom suave e rotação de 360 graus para acompanhar as unidades e planejar os próximos movimentos.', matches: /\/(map\.png|TiETeMain\.webp)$/ },
    { title: 'Efeito de bolhas', description: 'O shader de bolhas acrescenta uma camada de efeitos visuais à apresentação do jogo. Esta imagem destaca o efeito dentro do universo de Ti & Tê.', matches: /\/BubbleShaderPoster\.webp$/ },
    { title: 'Personagens e variações', description: 'Explore as artes dos personagens e suas versões de inimigos, lado a lado.', matches: /\/(came.*\.png|catfish.*\.png|stincat.*\.png)$/ },
    { title: 'Animações e efeitos', description: 'Os vídeos e as artes mostram o tentáculo e a animação de explosão de Cameowrao.', matches: /\/(tentacle.*\.png|TiETeTentacle\.mp4|TiETeCameowraoExplosion\.mp4)$/ },
    { title: 'Tartaruga e altar', description: 'As variações da tartaruga, os estados do altar e o vídeo de movimento mostram mais detalhes do projeto.', matches: /\/(turtle.*\.png|TiETeTurtleMovement\.mp4)$/ },
  ];
  return groups.map(({ matches, ...section }) => ({
    ...section,
    media: project.media.filter((item) => matches.test(item.src)),
  })).filter((section) => section.media.length > 0);
}
