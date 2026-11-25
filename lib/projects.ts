import mediaGroups from './project-media.json';

export function assetUrl(path: string) {
  const basePath = process.env.NEXT_PUBLIC_BASE_PATH || '';
  // Codifica espaços e acentos sem alterar as barras que separam as pastas.
  const encodedPath = path.split('/').map(encodeURIComponent).join('/');

  return `${basePath}${encodedPath}`;
}

const projectDetails = [
  {
    id: 'duckhunt',
    title: 'Duck Hunt Cross Road',
    category: 'GAME',
    platform: 'mobile',
    engine: 'Unity',
    dimension: '2D',
    description: 'Um jogo 2D para mobile. Conheça o universo de Duck Hunt Cross Road.',
    number: '01',
    cover: '/assets/projects/duckhunt/DuckHuntCrrosRoadCapa.png',
  },
  {
    id: 'tiete',
    title: 'Ti & Tê',
    platform: 'pc',
    engine: 'Unity',
    dimension: '3D',
    category: 'GAME',
    description: 'Um jogo 3D para PC. Explore os cenários, personagens e animações de Ti & Tê.',
    number: '02',
    cover: '/assets/projects/tiete/TiETeCapa.png',
  },
];

// Associa os dados de cada projeto aos arquivos de mídia cadastrados no JSON.
export const projects = projectDetails.map((project) => ({
  ...project,
  media: mediaGroups.find((group) => group.id === project.id)?.media || [],
}));

export type Project = (typeof projects)[number];
export type ProjectMedia = Project['media'][number];

// As seções aceitam várias mídias e alternam de lado automaticamente.
export function getProjectSections(project: Project) {
  if (project.id === 'duckhunt') {
    return [{ title: 'Identidade visual', description: 'A arte de apresentação de Duck Hunt Cross Road reúne a identidade visual do projeto mobile.', media: project.media }];
  }
  const groups = [
    { title: 'O jogo em movimento', description: 'Veja o gameplay de Ti & Tê e imagens do jogo em execução.', matches: /\/(TiETeGame\.mp4|game\.png|img[12]\.png)$/ },
    { title: 'Cenários e composição', description: 'O mapa e as capturas de tela apresentam os ambientes e a composição visual do jogo.', matches: /\/(map\.png|Captura de tela .*)$/ },
    { title: 'Personagens e variações', description: 'Explore as artes dos personagens e suas versões de inimigos, lado a lado.', matches: /\/(came.*\.png|catfish.*\.png|stincat.*\.png)$/ },
    { title: 'Animações e efeitos', description: 'Os vídeos e as artes mostram o tentáculo e a animação de explosão de Cameowrao.', matches: /\/(tentacle.*\.png|TiETeTentacle\.mp4|TiETeCameowraoExplosion\.mp4)$/ },
    { title: 'Tartaruga e altar', description: 'As variações da tartaruga, os estados do altar e o vídeo de movimento mostram mais detalhes do projeto.', matches: /\/(turtle.*\.png|TiETeTurtleMovement\.mp4)$/ },
  ];
  return groups.map(({ matches, ...section }) => ({
    ...section,
    media: project.media.filter((item) => matches.test(item.src)),
  })).filter((section) => section.media.length > 0);
}
