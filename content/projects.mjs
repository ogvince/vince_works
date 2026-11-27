const project = (id, title, desktop, mobile, en, fr, images) => {
  const stills = images
    ? images.map(file => `/images/projects/${file}.jpg`)
    : [1, 2].map(number => `/images/project-frames/${id}-${number}.webp`);
  const video = { type: 'video', desktop: `/videos/${desktop}.mp4`, mobile: `/videos/${mobile}.mp4` };
  return {
    id, title, ...video, description: { en, fr },
    media: [
      { ...video, id: 'film', poster: stills[0] },
      ...stills.map((src, index) => ({ id: `image-${index + 1}`, type: 'image', src })),
    ],
  };
};

// Selection and order from origin/webgl:pages/projects.vue.
export const projects = [
  project('mxm', 'MXM®', 'mxm', 'mxm', '3D Chrome Experiment', 'Expérimentation 3D chromée'),
  project('clearwave', 'ClearWave™', 'clearwave', 'clearwave', '3D Glass Experiment', 'Expérimentation 3D autour du verre'),
  project('2000-plus', '2000+®', '2000', '2000m', 'Type & Logo Design', 'Typographie et création de logo'),
  project('bleu-mercure', 'Bleu Mercure®', 'bm', 'bm', 'Various clothing designs', 'Créations textiles'),
  project('obsidian-factory', 'Obsidian Factory', 'nokia', 'nokia', 'Pixel art logo design', 'Création de logo en pixel art'),
  project('cphr-01', 'CPHR®', 'cphr', 'cphrm', 'Logo design & 3D render', 'Création de logo et rendu 3D',
    ['cypher_01', 'cypher_02', 'cypher_03', 'cypher_04']),
  project('cphr-02', 'CPHR®', 'cphr2', 'cphr2m', 'Logo design & 3D render', 'Création de logo et rendu 3D'),
  project('dzt', 'DZT', 'dztm', 'dztm', 'Various Type Beat Artworks', 'Créations visuelles pour type beats'),
  project('neueweb', 'Neueweb®', 'neueweb', 'neuewebm', 'Branding', 'Identité visuelle', ['neuweb-01', 'neuweb-02']),
  project('advena', 'Advena', 'advena', 'advenam', 'Golden ratio logo design', 'Logo construit avec le nombre d’or',
    ['advena_01', 'advena_02']),
  project('shapes', 'Shapes', 'shapes', 'shapesm', 'Digital shape exploration', 'Exploration de formes numériques'),
  project('wecg', 'WECG', 'wecg', 'wecgm', 'Logo design', 'Création de logo', ['wecg_01']),
];

export const projectInfoPlaceholder = 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Praesent vitae nibh sit amet neque facilisis posuere, ac finibus tellus elementum. Integer ut justo sed neque malesuada dignissim.';

export const projectCopy = {
  en: {
    heading: 'Selected work', navigation: 'Project navigation', unavailable: 'Media unavailable',
    open: 'View project', back: 'Back to projects', mediaNavigation: 'Project media',
    previous: 'Previous media', next: 'Next media', film: 'Film', image: 'Image',
    previousProject: 'Previous project', nextProject: 'Next project',
    info: 'Project info',
    description: 'A selection of design, branding and 3D work by vince.works.',
  },
  fr: {
    heading: 'Projets sélectionnés', navigation: 'Navigation des projets', unavailable: 'Média indisponible',
    open: 'Voir le projet', back: 'Retour aux projets', mediaNavigation: 'Médias du projet',
    previous: 'Média précédent', next: 'Média suivant', film: 'Film', image: 'Image',
    previousProject: 'Projet précédent', nextProject: 'Projet suivant',
    info: 'Infos projet',
    description: 'Une sélection de projets de design, d’identité visuelle et de 3D par vince.works.',
  },
};
