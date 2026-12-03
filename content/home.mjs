export const siteUrl = 'https://vince.works';
export const email = 'hello@vince.works';
export const signature = 'Whatever works.';
export const headline = 'Great design for great people';

// IDs stay the same across languages so deep links survive a language change.
export const expertiseIds = ['branding', 'graphic-design', 'web', 'motion', 'content'];
export const expertiseBackgrounds = {
  branding: '/book/home/expertise/identite-visuelle.jpg',
  'graphic-design': '/book/home/expertise/serigraphie.jpg',
  web: '/book/home/expertise/developpement-web.jpg',
  motion: '/book/home/expertise/motion-design.jpg',
  content: '/book/home/expertise/creation-contenu.jpg',
};

export const mobileHomeBackgrounds = {
  '/book/home/about/cultures-alternatives.jpg': '/book/home/about/cultures-alternatives-mobile.jpg',
  '/book/home/expertise/serigraphie.jpg': '/book/home/expertise/serigraphie-mobile.jpg',
  '/book/home/expertise/developpement-web.jpg': '/book/home/expertise/developpement-web-mobile.jpg',
  '/book/home/approach/proposition-creative.jpg': '/book/home/approach/proposition-creative-mobile.jpg',
};

export const collaborationLogos = [
  { name: 'Stellantis', file: 'stellantis.svg' },
  { name: 'Peugeot', file: 'peugeot.svg' },
  { name: 'applecore' },
  { name: 'Free2move', file: 'free2move.svg' },
  { name: 'EDF', file: 'edf.svg' },
  { name: 'Mad&Women' },
  { name: 'Citroën', file: 'citroen-wordmark.svg' },
  { name: 'FACEIT', file: 'faceit.png' },
  { name: 'Crédit Mutuel', file: 'credit-mutuel.svg' },
  { name: 'MaMA Music & Convention', file: 'mama.svg' },
  { name: 'Locadélice', file: 'locadelice.svg' },
];

export const collaborationProfiles = [
  { name: '@mamafestival', url: 'https://www.instagram.com/mamamusicandconvention/' },
  { name: '@madandwomen', url: 'https://www.instagram.com/madandwomen/' },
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
      previousSection: 'Previous section', nextSection: 'Next section',
      cursorScroll: 'Scroll to explore', cursorPreview: 'Preview artwork',
      copyEmail: 'Copy email address', emailCopied: 'Copied', copyError: 'Copy unavailable. Select the address to copy it manually.',
      social: 'Collaborations on Instagram',
    },
    hero: {
      role: 'Art direction & multidisciplinary design.',
      text: 'A creative approach driven by visual culture, curiosity and the interplay between disciplines.',
      work: 'Selected work',
      location: 'Based in France — Available worldwide.',
      expertise: 'Explore my expertise', contact: 'Get in touch',
    },
    about: {
      label: 'About', title: 'From one form to another',
      highlights: [
        { term: 'in motion', video: '/book/home/about/en-mouvement.mp4', mobileDefault: true },
        { term: 'early experiments', image: '/book/home/about/premiers-essais.jpg' },
        { term: 'alternative cultures', image: '/book/home/about/cultures-alternatives.jpg' },
      ],
      paragraphs: [
        'I’m an art director and designer. I create visual identities and images that take shape in print, on the web or in motion.',
        'Several years in digital agencies taught me how to carry an idea from early experiments through to production. I like moving from a typographic composition to a web prototype or a 3D form to see what an idea can become.',
        'Music, art and alternative cultures shape the way I see. I love how a record sleeve, a poster or a zine can give shape to a sound or capture the spirit of a scene.',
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
        { term: 'creative thinking', image: '/book/home/approach/proposition-creative.jpg' },
        { term: 'visual worlds', image: '/book/home/expertise/serigraphie.jpg', mobileDefault: true },
        { term: 'quality of execution', image: '/book/home/collaborations/projets-sur-mesure.jpg' },
      ],
      paragraphs: [
        'Beyond execution, I place creative thinking and initiative at the heart of my work. Understanding context, questioning assumptions, exploring different directions and identifying possibilities that bring greater meaning to a project.',
        'My versatility allows me to move beyond the limitations of a single medium and build cohesive visual worlds that extend across both digital and physical spaces.',
        'From the initial intuition to the finest detail, I seek a balance between artistic intent, relevance and quality of execution.',
      ],
    },
    collaborations: {
      label: 'Collaborations', title: 'Good ideas grow through collaboration.',
      marquee: {
        caption: 'Agency projects & independent collaborations',
        logos: 'Selected references', pause: 'Pause logo scroll', resume: 'Resume logo scroll',
      },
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
      sections: 'Sections', home: 'Intro',
      previousSection: 'Section précédente', nextSection: 'Section suivante',
      cursorScroll: 'Défiler pour explorer', cursorPreview: 'Aperçu du visuel',
      copyEmail: 'Copier l’adresse', emailCopied: 'Copié', copyError: 'Copie indisponible. Sélectionne l’adresse pour la copier.',
      social: 'Collaborations sur Instagram',
    },
    hero: {
      role: 'Direction artistique & design multidisciplinaire.',
      text: 'Une approche créative nourrie par la culture visuelle, la curiosité et la rencontre des disciplines.',
      work: 'Projets choisis',
      location: "Basé en France — Disponible à l'international.",
      expertise: 'Découvrir mes expertises', contact: 'Me contacter',
    },
    about: {
      label: 'À propos', title: 'D’une forme à l’autre',
      highlights: [
        { term: 'en mouvement', video: '/book/home/about/en-mouvement.mp4', mobileDefault: true },
        { term: 'premiers essais', image: '/book/home/about/premiers-essais.jpg' },
        { term: 'cultures alternatives', image: '/book/home/about/cultures-alternatives.jpg' },
      ],
      paragraphs: [
        'Je suis directeur artistique et designer. Je crée des identités visuelles et des images qui prennent forme sur papier, sur le web ou en mouvement.',
        'Plusieurs années en agence digitale m’ont appris à garder le fil d’une idée, des premiers essais à la production. J’aime passer d’une composition typographique à un prototype web ou à un volume 3D pour voir ce qu’une idée peut devenir.',
        'La musique, l’art et les cultures alternatives nourrissent mon regard. J’aime la façon dont une pochette, une affiche ou un fanzine peut donner une forme à un son ou raconter une scène.',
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
        { term: 'proposition créative', image: '/book/home/approach/proposition-creative.jpg' },
        { term: 'univers cohérents', image: '/book/home/expertise/serigraphie.jpg', mobileDefault: true },
        { term: "qualité d'exécution", image: '/book/home/collaborations/projets-sur-mesure.jpg' },
      ],
      paragraphs: [
        "Au-delà de la réalisation, j'accorde une place essentielle à la réflexion et à la proposition créative. Comprendre un contexte, questionner les évidences, explorer différentes directions et identifier les possibilités qui donnent davantage de sens au projet.",
        "Ma polyvalence me permet de dépasser les contraintes d'un seul support et de construire des univers cohérents, capables de se déployer aussi bien dans le numérique que dans le monde physique.",
        "De l'intuition initiale au dernier détail, je recherche un équilibre entre intention artistique, pertinence et qualité d'exécution.",
      ],
    },
    collaborations: {
      label: 'Collaborations', title: 'Des rencontres aux projets.',
      marquee: {
        caption: 'Projets en agence & collaborations indépendantes',
        logos: 'Références sélectionnées', pause: 'Mettre le défilement en pause', resume: 'Reprendre le défilement',
      },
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
