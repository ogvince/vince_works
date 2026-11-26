export const siteUrl = 'https://vince.works';
export const email = 'hello@vince.works';
export const signature = 'Whatever works.';
export const headline = 'Beyond a single medium.';

// IDs stay the same across languages so deep links survive a language change.
export const expertiseIds = ['branding', 'graphic-design', 'web', 'motion', 'content'];

export const collaborationProfiles = [
  { name: '@mamafestival', url: 'https://www.instagram.com/mamamusicandconvention/' },
  { name: '@madandwomen', url: 'https://www.instagram.com/madandwomen/' },
  { name: '@nemaprod', url: 'https://www.instagram.com/nemaprod/' },
  { name: '@applecore', url: 'https://www.instagram.com/applecore/' },
  { name: '@adveris', url: 'https://www.instagram.com/adveris_paris/' },
  { name: '@neueweb', url: 'https://www.instagram.com/neueweb/' },
  { name: '@bleumercure', url: 'https://www.instagram.com/bleu.mercure/' },
  { name: '@clairobscure', url: 'https://www.instagram.com/clair0bscure_/' },
];

export const home = {
  en: {
    meta: {
      title: 'vince.works — Independent Art Director & Designer',
      description: 'Independent art director based in France. Visual identity, graphic design, web development, motion design, 3D and creative content. Available worldwide.',
    },
    ui: {
      nav: 'Main navigation', languages: 'Language', index: 'Index / About', work: 'Work',
      contact: 'Contact', skip: 'Skip to content', legal: 'Legal notice', top: 'Back to top',
      sections: 'Sections', home: 'Home',
      copyEmail: 'Copy email address', emailCopied: 'Copied', copyError: 'Copy unavailable. Select the address to copy it manually.',
      social: 'Collaborations on Instagram',
    },
    hero: {
      role: 'Art direction & multidisciplinary design.',
      text: 'A creative approach driven by visual culture, curiosity and the interplay between disciplines.',
      location: 'Based in France — Available worldwide.',
      expertise: 'Explore my expertise', contact: 'Get in touch',
    },
    about: {
      label: 'About', title: 'At the intersection of disciplines.',
      highlights: [
        { term: 'multidisciplinary', image: '/images/slider/artisan.jpg' },
        { term: 'creative practices', image: '/images/expertise/motion.jpg' },
        { term: 'alternative cultures', image: '/images/slider/colors.jpg' },
      ],
      paragraphs: [
        "I'm an art director and multidisciplinary designer working at the intersection of graphic design, technology, imagery and contemporary culture.",
        "After several years in digital agencies, I've developed a cross-disciplinary approach to design, where different creative practices complement, influence and expand one another.",
        'Drawing inspiration from music, art, design and alternative cultures, I approach each project with curiosity, creative sensitivity and a willingness to explore new directions.',
      ],
    },
    expertise: {
      label: 'Expertise', title: 'Versatility as a creative strength.',
      intro: 'My areas of expertise are not isolated disciplines. Together, they form a creative and technical toolkit that allows me to develop distinctive, relevant and tailored responses to each project.',
      categories: {
        branding: {
          title: 'Art Direction & Branding',
          description: 'I develop distinctive identities and cohesive visual systems designed to evolve and translate across different media.',
          services: ['Art direction', 'Creative concepts', 'Visual identity', 'Logotypes & visual systems', 'Brand guidelines', 'Visual campaigns', 'Event art direction'],
        },
        'graphic-design': {
          title: 'Graphic Design & Physical Media',
          description: 'I give shape to ideas through typography, imagery, editorial design and physical objects, from graphic conception to production.',
          services: ['Graphic design & typography', 'Posters, flyers & artworks', 'Editorial design', 'Apparel & merchandise', 'Signage & window graphics', 'Custom printing & personalisation', 'Production coordination'],
          note: 'Depending on the project, I handle production myself or work with specialised suppliers.',
        },
        web: {
          title: 'Web Design & Development',
          description: 'I design and develop bespoke digital experiences where identity, usability and technology come together to create functional and distinctive interfaces.',
          services: ['Web design & UI/UX', 'Business & showcase websites', 'E-commerce websites', 'Event websites', 'Custom web applications', 'Interactive experiences', 'Creative coding'],
        },
        motion: {
          title: 'Motion Design & 3D',
          description: 'I explore motion, materials and light to create still and moving images for communication, digital spaces and live environments.',
          services: ['Motion graphics', '3D modelling & rendering', 'Logo & typography animation', 'Animated identities', 'Visual loops & VJ assets', 'Stage visuals', 'Visual experimentation'],
        },
        content: {
          title: 'Content & Social Media',
          description: 'I create visual content for digital platforms, brands and events, with a focus on artistic consistency and the context in which it is shared.',
          services: ['Visual content creation', 'Social media design', 'Reels & short-form content', 'Event content creation', 'Real-time content production & publishing', 'Social media content management', 'Ongoing creative support'],
        },
      },
    },
    approach: {
      label: 'Approach', title: 'Propose. Explore. Create.',
      highlights: [
        { term: 'creative thinking', image: '/images/slider/frames.jpg' },
        { term: 'visual worlds', image: '/images/slider/screen-print.jpg' },
        { term: 'quality of execution', image: '/images/expertise/graphic-design.jpg' },
      ],
      paragraphs: [
        'Beyond execution, I place creative thinking and initiative at the heart of my work. Understanding context, questioning assumptions, exploring different directions and identifying possibilities that bring greater meaning to a project.',
        'My versatility allows me to move beyond the limitations of a single medium and build cohesive visual worlds that extend across both digital and physical spaces.',
        'From the initial intuition to the finest detail, I seek a balance between artistic intent, relevance and quality of execution.',
      ],
    },
    collaborations: {
      label: 'Collaborations', title: 'Good ideas grow through collaboration.',
      intro: 'I value collaborations built on dialogue, trust and the desire to create something distinctive. I work with brands, businesses, artists, agencies and cultural organisations on both individual projects and long-term partnerships.',
      models: [
        { title: 'Project-based collaborations', text: 'From the conception of an identity to the creation of a complete experience.' },
        { title: 'Ongoing creative support', text: 'Ongoing art direction, visual development and content creation.' },
        { title: 'Creative partnerships', text: 'Complementary expertise in pursuit of a shared vision.' },
      ],
    },
    contact: {
      label: 'Contact', title: "Let's make something.",
      intro: 'An idea to develop, a visual world to build, or simply a conversation to start?',
      availability: "Let's talk.",
      action: 'Get in touch',
    },
    footer: 'Footer',
  },
  fr: {
    meta: {
      title: 'vince.works — Directeur artistique & designer freelance',
      description: 'Directeur artistique indépendant en France. Identité visuelle, design graphique, développement web, motion design, 3D et création de contenu.',
    },
    ui: {
      nav: 'Navigation principale', languages: 'Langue', index: 'Index / À propos', work: 'Projets',
      contact: 'Contact', skip: 'Aller au contenu', legal: 'Mentions légales', top: 'Retour en haut',
      sections: 'Sections', home: 'Accueil',
      copyEmail: 'Copier l’adresse', emailCopied: 'Copié', copyError: 'Copie indisponible. Sélectionne l’adresse pour la copier.',
      social: 'Collaborations sur Instagram',
    },
    hero: {
      role: 'Direction artistique & design multidisciplinaire.',
      text: 'Une approche créative nourrie par la culture visuelle, la curiosité et la rencontre des disciplines.',
      location: "Basé en France — Disponible à l'international.",
      expertise: 'Découvrir mes expertises', contact: 'Me contacter',
    },
    about: {
      label: 'À propos', title: 'À la croisée des disciplines.',
      highlights: [
        { term: 'multidisciplinaire', image: '/images/slider/artisan.jpg' },
        { term: 'approche transversale', image: '/images/expertise/motion.jpg' },
        { term: 'cultures alternatives', image: '/images/slider/colors.jpg' },
      ],
      paragraphs: [
        "Je suis directeur artistique et designer multidisciplinaire. Mon travail se situe à la rencontre du graphisme, de la technologie, de l'image et de la culture contemporaine.",
        "Après plusieurs années en agence digitale, j'ai développé une approche transversale de la création, où les disciplines se complètent, s'influencent et ouvrent de nouvelles possibilités.",
        "Nourri par la musique, l'art, le design et les cultures alternatives, j'aborde chaque projet avec curiosité, sensibilité et une volonté constante d'explorer de nouvelles pistes.",
      ],
    },
    expertise: {
      label: 'Expertises', title: 'La polyvalence comme force créative.',
      intro: "Mes expertises ne sont pas des disciplines isolées. Elles constituent un ensemble de ressources créatives et techniques me permettant d'imaginer des réponses pertinentes, singulières et adaptées à chaque projet.",
      categories: {
        branding: {
          title: 'Direction artistique & identité visuelle',
          description: "Je conçois des identités singulières et des univers graphiques cohérents, pensés pour évoluer et s'exprimer sur différents supports.",
          services: ['Direction artistique', 'Concepts créatifs', 'Identité visuelle', 'Logotypes & systèmes graphiques', 'Chartes graphiques', 'Campagnes visuelles', 'Direction artistique événementielle'],
        },
        'graphic-design': {
          title: 'Design graphique & supports physiques',
          description: "Je donne forme aux idées à travers la typographie, l'image, l'édition et l'objet, de la conception graphique à la production physique.",
          services: ['Design graphique & typographie', 'Affiches, flyers & pochettes', 'Design éditorial', 'Textile & merchandising', 'Signalétique & vitrophanie', 'Impression & personnalisation', 'Coordination de production'],
          note: 'Selon le projet, je réalise la production moi-même ou je fais appel à des prestataires spécialisés.',
        },
        web: {
          title: 'Design & développement web',
          description: 'Je conçois et développe des expériences numériques sur mesure, où identité, ergonomie et technologie se rencontrent pour créer des interfaces fonctionnelles et distinctives.',
          services: ['Web design & UI/UX', 'Sites vitrines', 'Sites e-commerce', 'Sites événementiels', 'Applications web sur mesure', 'Expériences interactives', 'Creative coding'],
        },
        motion: {
          title: 'Motion design & 3D',
          description: "J'explore le mouvement, la matière et la lumière pour créer des images fixes et animées, destinées à la communication, aux espaces numériques et à la scène.",
          services: ['Motion design', 'Modélisation & rendu 3D', 'Animation de logos & typographies', 'Identités animées', 'Loops & visuels VJ', 'Visuels scéniques', 'Expérimentations visuelles'],
        },
        content: {
          title: 'Création de contenu & réseaux sociaux',
          description: "Je crée des contenus visuels adaptés aux plateformes numériques, aux marques et à l'événementiel, avec une attention particulière portée à leur cohérence artistique et à leur contexte de diffusion.",
          services: ['Création de contenu visuel', 'Design pour les réseaux sociaux', 'Reels & formats courts', 'Création de contenu événementiel', 'Production & publication en temps réel', 'Animation éditoriale des réseaux sociaux', 'Accompagnement créatif récurrent'],
        },
      },
    },
    approach: {
      label: 'Approche', title: 'Proposer. Explorer. Concrétiser.',
      highlights: [
        { term: 'proposition créative', image: '/images/slider/frames.jpg' },
        { term: 'univers cohérents', image: '/images/slider/screen-print.jpg' },
        { term: "qualité d'exécution", image: '/images/expertise/graphic-design.jpg' },
      ],
      paragraphs: [
        "Au-delà de la réalisation, j'accorde une place essentielle à la réflexion et à la proposition créative. Comprendre un contexte, questionner les évidences, explorer différentes directions et identifier les possibilités qui donnent davantage de sens au projet.",
        "Ma polyvalence me permet de dépasser les contraintes d'un seul support et de construire des univers cohérents, capables de se déployer aussi bien dans le numérique que dans le monde physique.",
        "De l'intuition initiale au dernier détail, je recherche un équilibre entre intention artistique, pertinence et qualité d'exécution.",
      ],
    },
    collaborations: {
      label: 'Collaborations', title: 'Des rencontres aux projets.',
      intro: "J'apprécie les collaborations fondées sur l'échange, la confiance et l'envie de construire quelque chose de singulier. J'interviens auprès de marques, d'entreprises, d'artistes, d'agences et d'acteurs culturels, aussi bien sur des projets ponctuels que dans la durée.",
      models: [
        { title: 'Projets sur mesure', text: "De la conception d'une identité à la réalisation d'une expérience complète." },
        { title: 'Accompagnement créatif', text: 'Direction artistique, développement visuel et création de contenu dans la durée.' },
        { title: 'Synergies créatives', text: "Des expertises complémentaires au service d'une vision commune." },
      ],
    },
    contact: {
      label: 'Contact', title: "Let's make something.",
      intro: 'Une idée à développer, un univers à construire ou simplement une conversation à engager ?',
      availability: 'Parlons-en.',
      action: 'Me contacter',
    },
    footer: 'Pied de page',
  },
};
