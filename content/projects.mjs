const lockedVideo = (id, title, en, fr, hasMobile = false) => ({
  id, title, type: 'video', description: { en, fr }, locked: true,
  desktop: `/book/projects/${id}/00-cover.mp4`,
  mobile: hasMobile ? `/book/projects/${id}/00-cover-mobile.mp4` : undefined,
});

const cphr = '/book/projects/cphr';
const fulgurances = '/book/projects/fulgurances-electroniques';

const cphrCover = {
  type: 'video',
  desktop: `${cphr}/00-cover.mp4`,
  poster: `${cphr}/00-poster.jpg`,
  mobileMatte: '#f3ff0c',
};

const fulgurancesCover = {
  type: 'image',
  src: `${fulgurances}/00-cover.jpg`,
  mobile: `${fulgurances}/00-cover-mobile.webp`,
};

export const projects = [
  {
    id: 'rhadamanthe',
    title: 'RHADAMANTHE',
    titleFr: 'RHADAMANTHE®',
    type: 'image',
    src: '/book/projects/rhadamanthe/00-cover.webp',
    mobile: '/book/projects/rhadamanthe/00-cover-mobile.webp',
    mobileMatte: '#131313',
    description: {
      en: 'Art direction in collaboration with Rose Lormelle',
      fr: 'Design graphique avec @_roselormelle_',
    },
    wrapDescription: true,
    locked: true,
  },
  {
    ...fulgurancesCover,
    id: 'fulgurances-electroniques',
    title: 'Fulgurances Électroniques',
    titleFr: 'Fulgurances Électroniques®',
    description: { en: 'Design, VJ & content creation', fr: 'Design, VJ & création de contenu' },
    info: {
      en: 'Fulgurances Électroniques brings together graphic design, VJing and content creation. Its visual language carries through from still graphics to projected visuals and moving images.',
      fr: 'Design graphique d’un festival de musique électronique réunissant VJing et création de contenu. Son univers visuel se décline des supports graphiques aux projections, entre images fixes et animées.',
    },
    media: [
      { ...fulgurancesCover, id: 'image-01' },
      { id: 'clip-01', type: 'video', desktop: `${fulgurances}/01.mp4`, mobileMatte: '#000' },
      { id: 'image-02', type: 'image', src: `${fulgurances}/02.webp`, mobileMatte: '#040809' },
      { id: 'clip-03', type: 'video', desktop: `${fulgurances}/03.mp4`, mobileMatte: '#000' },
      { id: 'image-04', type: 'image', src: `${fulgurances}/04.webp`, mobileMatte: '#0d1215' },
      { id: 'image-05', type: 'image', src: `${fulgurances}/05.webp`, mobile: `${fulgurances}/05-mobile.webp` },
    ],
  },
  {
    ...cphrCover,
    id: 'cphr-01',
    title: 'CPHR®',
    description: { en: 'Art direction', fr: 'Direction artistique' },
    info: {
      en: 'I developed the art direction for CPHR®, a personal project built around a private shop for limited-edition clothing.',
      fr: 'Direction artistique de CPHR®, mon projet de boutique privée de vêtements en édition limitée.',
    },
    media: [
      { ...cphrCover, id: 'film' },
      { id: 'clip-01', type: 'video', desktop: `${cphr}/01.mp4`, mobile: `${cphr}/01-mobile.mp4`, mobileMatte: '#000' },
      { id: 'clip-02', type: 'video', desktop: `${cphr}/02.mp4`, mobileMatte: '#f3ff0c' },
      { id: 'clip-03', type: 'video', desktop: `${cphr}/03.mp4`, mobile: `${cphr}/03-mobile.mp4`, mobileMatte: '#000' },
    ],
  },
  {
    ...lockedVideo('bleu-mercure', 'Bleu Mercure®', 'Various clothing designs', 'Direction artistique'),
    fit: 'contain',
  },
  {
    id: 'la-fille-d-ipanema',
    title: 'La fille d’Ipanema',
    titleFr: 'La fille d’Ipanema®',
    type: 'image',
    src: '/book/projects/la-fille-d-ipanema/00-cover.webp',
    mobile: '/book/projects/la-fille-d-ipanema/00-cover-mobile.webp',
    mobileMatte: '#dc2a5c',
    description: { en: 'Graphic design', fr: 'Design graphique et vitrophanie' },
    locked: true,
  },
  {
    ...lockedVideo('advena', 'Advena', 'Golden ratio logo design', 'Golden ratio logo', true),
    titleFr: 'Advena®',
    mobileMatte: '#000',
  },
  {
    ...lockedVideo('2000-plus', '2000+®', 'Type & Logo Design', 'Typographie et création de logo', true),
    mobileMatte: '#c2c2c2',
  },
  {
    ...lockedVideo('dzt', 'DZT', 'Various Type Beat Artworks', 'Créations visuelles pour type beats'),
    titleFr: 'DZT®',
    fit: 'contain',
  },
  lockedVideo('neueweb', 'Neueweb®', 'Branding', 'Identité visuelle & direction artistique', true),
  {
    ...lockedVideo('shapes', 'Shapes', 'Digital shape exploration', 'Exploration de formes numériques', true),
    titleFr: 'Shapes®',
    mobileMatte: '#fff',
  },
  {
    ...lockedVideo('wecg', 'WECG', 'Logo design', 'Branding à vendre', true),
    titleFr: 'WECG®',
    mobileMatte: '#000',
  },
];

export const projectInfoPlaceholder = 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Praesent vitae nibh sit amet neque facilisis posuere, ac finibus tellus elementum. Integer ut justo sed neque malesuada dignissim.';

export const projectCopy = {
  en: {
    heading: 'Selected work', navigation: 'Project navigation', unavailable: 'Media unavailable',
    open: 'View project', back: 'Back to projects', mediaNavigation: 'Project media',
    previous: 'Previous media', next: 'Next media', film: 'Film', image: 'Image',
    previousProject: 'Previous project', nextProject: 'Next project',
    info: 'Project info', hideInfo: 'Hide project info',
    locked: 'Description coming soon',
    cursorScroll: 'Scroll to explore', cursorDiscover: 'Click to discover project', cursorOpenInfo: 'Open project info',
    description: 'A selection of design, branding and 3D work by vince.works.',
  },
  fr: {
    heading: 'Projets sélectionnés', navigation: 'Navigation des projets', unavailable: 'Média indisponible',
    open: 'Voir le projet', back: 'Retour aux projets', mediaNavigation: 'Médias du projet',
    previous: 'Média précédent', next: 'Média suivant', film: 'Film', image: 'Image',
    previousProject: 'Projet précédent', nextProject: 'Projet suivant',
    info: 'Infos projet', hideInfo: 'Masquer les infos',
    locked: 'Description à venir',
    cursorScroll: 'Défiler pour explorer', cursorDiscover: 'Cliquer pour découvrir le projet', cursorOpenInfo: 'Ouvrir les infos projet',
    description: 'Une sélection de projets de design, d’identité visuelle et de 3D par vince.works.',
  },
};
