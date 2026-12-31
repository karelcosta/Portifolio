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
  // Vídeos extras exibidos entre "Sobre o jogo" e a galeria, cada um com uma descrição curta.
  videos?: { src: string; title: string; description: string; poster?: string }[];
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
videos: [
  { src: '/assets/projects/tiete/TiETeTurtleMovement.mp4', title: 'Movimento da tartaruga', description: 'A tartaruga percorre a ilha usando o NavMesh, contornando rochas e obstáculos entre as duas bases.', poster: '/assets/projects/tiete/TiETeTurtleMovementPoster.webp' },
  { src: '/assets/projects/tiete/TiETeTentacle.mp4', title: 'Tentáculo', description: 'Animação do tentáculo emergindo da areia durante a batalha.', poster: '/assets/projects/tiete/TiETeTentaclePoster.webp' },
  { src: '/assets/projects/tiete/TiETeCameowraoExplosion.mp4', title: 'Explosão de Cameowrao', description: 'Efeito de explosão disparado quando Cameowrao ataca.', poster: '/assets/projects/tiete/TiETeCameowraoExplosionPoster.webp' },
],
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
  {
    visible: true,
    id: 'helixrush',
    about: 'Gire a torre e guie a bola pelas aberturas entre as plataformas, evitando as áreas mortais. A torre é gerada proceduralmente e pode ser jogada em 100 fases com dificuldade crescente, em um desafio diário ou no modo ilimitado. Portais levam a novos mundos, como fortaleza medieval, realidade virtual, cyberpunk, laboratório químico e steampunk, cada um com visual e mecânicas próprias. Ao atravessar três plataformas seguidas, o jogador ativa o Rush e quebra tudo pelo caminho. Feito em Three.js, roda no navegador e também como aplicativo Android offline.',
featured: { src: '/assets/projects/helixrush/HelixRushGameplay.mp4', type: 'video', label: 'Gameplay de Helix Rush passando por todos os mundos', poster: '/assets/projects/helixrush/HelixRushMenu.webp' },
    title: 'Helix Rush',
    platform: 'both',
    engine: 'Three.js',
    dimension: '3D',
    category: 'ARCADE / HIPERCASUAL',
    description: 'Gire a torre e deixe a bola cair por uma espiral infinita. Cada fase abre um portal para um mundo diferente, e três quedas seguidas ativam o Rush.',
    number: '04',
    cover: '/assets/projects/helixrush/HelixRushCyber.webp',
    introImage: '/assets/projects/helixrush/HelixRushMenu.webp',
  },
  {
    visible: true,
    id: 'gaia',
    about: 'Após o fim de um relacionamento, o protagonista mergulha na própria mente e revive memórias fragmentadas para alimentar Gaia, uma entidade em forma de árvore que promete recriar os sentimentos que ele perdeu. Para avançar, o jogador usa a luz para projetar pedras e plataformas, abrindo caminho por ruínas, bosques e cachoeiras. Concebido em três atos, o jogo mistura cenários 3D com arte 2D e texturas pintadas à mão, e discute a dependência emocional da inteligência artificial generativa. Projeto de TCC em Design de Games do Estúdio Catfeinados, com inspirações como GRIS, Moonleap e Planet of Lana. Participei do projeto como programador.',
featured: { src: '/assets/projects/gaia/GaiaPuzzlesDeLuz.mp4', type: 'video', label: 'Gameplay dos puzzles de luz de GAIA', poster: '/assets/projects/gaia/GaiaDuasLuzes.webp' },
videos: [
  { src: '/assets/projects/gaia/GaiaMenuCapela.mp4', title: 'Menu e capela', description: 'Da tela inicial à capela, espaço que representa a mente do protagonista, e às ruínas escuras.', poster: '/assets/projects/gaia/GaiaCapela.webp' },
  { src: '/assets/projects/gaia/GaiaCutsceneFloresta.mp4', title: 'Cutscene e floresta', description: 'Uma lembrança do casal, contada em quadros ilustrados, leva à exploração do bosque.', poster: '/assets/projects/gaia/GaiaCutsceneFlorestaPoster.webp' },
  { src: '/assets/projects/gaia/GaiaPlataformas.mp4', title: 'Plataformas e cutscene', description: 'Subida pelas plataformas projetadas até o lago no topo, onde uma nova memória é revelada.', poster: '/assets/projects/gaia/GaiaTopoCeuRosa.webp' },
  { src: '/assets/projects/gaia/GaiaRetornoMemoria.mp4', title: 'Retorno com a memória', description: 'O protagonista atravessa o bosque de volta e entrega a memória às raízes na clareira.', poster: '/assets/projects/gaia/GaiaMemoria.webp' },
],
    title: 'GAIA',
    platform: 'pc',
    engine: 'Unity',
    dimension: '3D',
    category: 'PUZZLE / AVENTURA NARRATIVA',
    description: 'Explore memórias de um amor que terminou e use a luz para abrir caminho. Um puzzle narrativo sobre perda, apego e a tentativa de substituir alguém por uma IA.',
    number: '05',
    cover: '/assets/projects/gaia/GaiaMenu.webp',
    introImage: '/assets/projects/gaia/GaiaMenu.webp',
  },
  {
    visible: true,
    id: 'skystack',
    about: 'O guindaste balança cada andar e o jogador escolhe o momento certo de soltá-lo. Encaixes perfeitos em sequência aumentam a pontuação e estabilizam a torre; pousos tortos deslocam o centro de massa até o prédio desabar. A cada dez andares, a arquitetura, a cidade ao fundo e o céu mudam entre cinco estilos: clássico, moderno, steampunk, quimiopunk e cyberpunk. A dificuldade cresce com a altura, com pêndulo mais rápido e balanço do vento. Feito em Three.js, roda no navegador e também como aplicativo Android offline.',
featured: { src: '/assets/projects/skystack/SkyStackEstilos.mp4', type: 'video', label: 'Gameplay de Sky Stack passando pelos cinco estilos', poster: '/assets/projects/skystack/SkyStackCyberpunk.webp' },
videos: [
  { src: '/assets/projects/skystack/SkyStackInicio.mp4', title: 'Primeiros andares', description: 'Do menu à sequência de encaixes perfeitos, até a chegada ao segundo estilo.', poster: '/assets/projects/skystack/SkyStackCombo.webp' },
  { src: '/assets/projects/skystack/SkyStackDesabamento.mp4', title: 'Desabamento', description: 'Pousos tortos seguidos tiram a torre do equilíbrio até ela cair.', poster: '/assets/projects/skystack/SkyStackDesabamento.webp' },
],
    title: 'Sky Stack',
    platform: 'both',
    engine: 'Three.js',
    dimension: '3D',
    category: 'ARCADE / HIPERCASUAL',
    description: 'Solte cada andar no momento certo e erga a torre mais alta da cidade. A cada dez andares, um novo estilo; a cada erro, o risco de tudo desabar.',
    number: '06',
    cover: '/assets/projects/skystack/SkyStackSteampunk.webp',
    introImage: '/assets/projects/skystack/SkyStackMenu.webp',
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
