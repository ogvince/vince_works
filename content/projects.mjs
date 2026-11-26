const project = (id, title, desktop, mobile, en, fr) => ({
  id, title, desktop: `/videos/${desktop}.mp4`, mobile: `/videos/${mobile}.mp4`, description: { en, fr },
});

// Selection and order from origin/webgl:pages/projects.vue.
export const projects = [
  project('mxm', 'MXM®', 'mxm', 'mxm', '3D Chrome Experiment', 'Expérimentation 3D chromée'),
  project('clearwave', 'ClearWave™', 'clearwave', 'clearwave', '3D Glass Experiment', 'Expérimentation 3D autour du verre'),
  project('2000-plus', '2000+®', '2000', '2000m', 'Type & Logo Design', 'Typographie et création de logo'),
  project('bleu-mercure', 'Bleu Mercure®', 'bm', 'bm', 'Various clothing designs', 'Créations textiles'),
  project('obsidian-factory', 'Obsidian Factory', 'nokia', 'nokia', 'Pixel art logo design', 'Création de logo en pixel art'),
  project('cphr-01', 'CPHR®', 'cphr', 'cphrm', 'Logo design & 3D render', 'Création de logo et rendu 3D'),
  project('cphr-02', 'CPHR®', 'cphr2', 'cphr2m', 'Logo design & 3D render', 'Création de logo et rendu 3D'),
  project('dzt', 'DZT', 'dztm', 'dztm', 'Various Type Beat Artworks', 'Créations visuelles pour type beats'),
  project('neueweb', 'Neueweb®', 'neueweb', 'neuewebm', 'Branding', 'Identité visuelle'),
  project('advena', 'Advena', 'advena', 'advenam', 'Golden ratio logo design', 'Logo construit avec le nombre d’or'),
  project('shapes', 'Shapes', 'shapes', 'shapesm', 'Digital shape exploration', 'Exploration de formes numériques'),
  project('wecg', 'WECG', 'wecg', 'wecgm', 'Logo design', 'Création de logo'),
];

export const projectCopy = {
  en: {
    heading: 'Selected work', previous: 'Previous', next: 'Next', index: 'Index', navigation: 'Project navigation',
    pause: 'Pause videos', play: 'Play videos', unavailable: 'Video unavailable',
    description: 'A selection of design, branding and 3D work by vince.works.',
  },
  fr: {
    heading: 'Projets sélectionnés', previous: 'Précédent', next: 'Suivant', index: 'Index', navigation: 'Navigation des projets',
    pause: 'Mettre les vidéos en pause', play: 'Lire les vidéos', unavailable: 'Vidéo indisponible',
    description: 'Une sélection de projets de design, d’identité visuelle et de 3D par vince.works.',
  },
};
