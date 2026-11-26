export const siteUrl = 'https://vince.works';
export const email = 'hello@vince.works';
export const signature = 'Whatever works.';
export const headline = 'Independent by design.';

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
      role: 'Independent art director & multidisciplinary designer.',
      text: 'I create identities, images and experiences across graphic design, digital media, motion and physical objects.',
      location: 'Based in France — Available worldwide.',
      expertise: 'Explore my expertise', contact: 'Get in touch',
    },
    about: {
      label: 'About', title: 'An independent practice. A multidisciplinary approach.',
      highlights: [
        { term: 'independent', image: '/images/slider/artisan.jpg' },
        { term: 'experimentation', image: '/images/expertise/motion.jpg' },
        { term: 'visual worlds', image: '/images/slider/colors.jpg' },
      ],
      paragraphs: [
        "I'm an independent art director and designer behind vince.works.",
        'After several years working in digital agencies, I chose to pursue an independent practice driven by curiosity, experimentation and meaningful collaborations.',
        'I work with brands, businesses, artists and cultural organisations to create and develop their visual worlds. My approach combines creative thinking, visual sensitivity and technical expertise without being confined to a single medium.',
      ],
    },
    expertise: {
      label: 'Expertise', title: 'From ideas to tangible outcomes.',
      intro: 'Complementary disciplines brought together or explored individually, depending on the nature and ambitions of each project.',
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
      label: 'Approach', title: 'One vision. Multiple forms of expression.',
      highlights: [
        { term: 'intention', image: '/images/slider/frames.jpg' },
        { term: 'specialists', image: '/images/slider/screen-print.jpg' },
        { term: 'quality of execution', image: '/images/expertise/graphic-design.jpg' },
      ],
      paragraphs: [
        'I approach each project as a whole. Rather than starting with a medium or a technique, I start with an intention, a context and an identity to be built.',
        'The combination of my skills allows me to maintain continuity between art direction, design and execution, while collaborating with specialists whenever a project calls for it.',
        'Every project is approached individually, with particular attention to consistency, detail and quality of execution.',
      ],
    },
    collaborations: {
      label: 'Collaborations', title: 'Collaborations at different scales.',
      intro: 'I work on individual projects as well as long-term collaborations, depending on the needs and ambitions of my clients.',
      models: [
        { title: 'Project-based collaborations', text: 'A visual identity, a website, a campaign, an event or a specific creative production.' },
        { title: 'Ongoing creative support', text: 'Ongoing art direction, development of visual identities and regular content creation.' },
        { title: 'Creative partnerships', text: 'Collaborations with agencies, studios, collectives and creative teams on selected projects.' },
      ],
    },
    contact: {
      label: 'Contact', title: "Let's make something.",
      intro: "An idea, a project or something we could create together? Let's talk.",
      availability: 'Available for independent projects and creative collaborations in France and worldwide.',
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
      role: 'Directeur artistique & designer multidisciplinaire indépendant.',
      text: 'Je conçois des identités, des images et des expériences à travers le graphisme, le numérique, le mouvement et les supports physiques.',
      location: "Basé en France — Disponible à l'international.",
      expertise: 'Découvrir mes expertises', contact: 'Me contacter',
    },
    about: {
      label: 'À propos', title: 'Une pratique indépendante. Une approche multidisciplinaire.',
      highlights: [
        { term: 'indépendant', image: '/images/slider/artisan.jpg' },
        { term: 'expérimentation', image: '/images/expertise/motion.jpg' },
        { term: 'univers visuels', image: '/images/slider/colors.jpg' },
      ],
      paragraphs: [
        "Je suis directeur artistique et designer indépendant, à l'origine de vince.works.",
        "Après plusieurs années d'expérience en agence digitale, j'ai choisi de développer une pratique indépendante, guidée par la curiosité, l'expérimentation et la volonté de construire des collaborations qui ont du sens.",
        "J'accompagne les marques, les entreprises, les artistes et les acteurs culturels dans la conception et le développement de leurs univers visuels. Mon approche associe réflexion créative, sensibilité graphique et maîtrise technique, sans me limiter à un seul médium.",
      ],
    },
    expertise: {
      label: 'Expertises', title: "De l'idée à sa matérialisation.",
      intro: 'Des expertises complémentaires, mobilisées individuellement ou conjointement selon la nature et les ambitions de chaque projet.',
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
      label: 'Approche', title: "Une vision. Plusieurs moyens d'expression.",
      highlights: [
        { term: 'intention', image: '/images/slider/frames.jpg' },
        { term: 'spécialistes', image: '/images/slider/screen-print.jpg' },
        { term: 'qualité de réalisation', image: '/images/expertise/graphic-design.jpg' },
      ],
      paragraphs: [
        "Je considère chaque projet dans sa globalité. Plutôt que de partir d'un support ou d'une technique, je pars d'une intention, d'un contexte et d'une identité à construire.",
        "La complémentarité de mes expertises me permet d'assurer une continuité entre la direction artistique, la conception et l'exécution, tout en collaborant avec des spécialistes lorsque le projet le nécessite.",
        'Chaque projet bénéficie d’une approche sur mesure, avec une attention particulière portée à la cohérence, aux détails et à la qualité de réalisation.',
      ],
    },
    collaborations: {
      label: 'Collaborations', title: 'Des collaborations à différentes échelles.',
      intro: "J'interviens aussi bien sur des projets ponctuels que dans le cadre de collaborations à long terme, en fonction des besoins et des ambitions de mes clients.",
      models: [
        { title: 'Projets sur mesure', text: 'Une identité visuelle, un site web, une campagne, un événement ou une production spécifique.' },
        { title: 'Accompagnement créatif continu', text: "Direction artistique récurrente, développement d'univers visuels et création régulière de contenus." },
        { title: 'Collaborations & renfort créatif', text: "Interventions auprès d'agences, de studios, de collectifs et d'équipes créatives sur des projets spécifiques." },
      ],
    },
    contact: {
      label: 'Contact', title: "Let's make something.",
      intro: 'Une idée, un projet ou une envie de collaborer ? Échangeons.',
      availability: "Disponible pour des projets indépendants et des collaborations créatives, en France et à l'international.",
      action: 'Me contacter',
    },
    footer: 'Pied de page',
  },
};
