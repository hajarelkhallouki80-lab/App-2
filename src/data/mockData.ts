/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { User, Company, Job, Candidate, Application, Notification, Activity } from '../types.ts';

export const INITIAL_COMPANIES: Company[] = [
  {
    id: 'co-1',
    name: 'Optima Tech',
    logo: '⚡',
    sector: 'Technologie & Logiciels',
    location: 'Paris, France',
    description: 'Leader européen de la transition numérique, concevant des solutions SaaS SaaS et Cloud Haute Performance pour les entreprises du CAC 40.',
    website: 'https://optimatech.io'
  },
  {
    id: 'co-2',
    name: 'EcoSphere Solutions',
    logo: '🌿',
    sector: 'Environnement & RSE',
    location: 'Bordeaux, France',
    description: 'Cabinet de conseil et éditeur d\'applications d\'impact carbone visant à réduire l\'empreinte écologique globale des chaînes industrielles.',
    website: 'https://ecosphere.org'
  },
  {
    id: 'co-3',
    name: 'Agence Karma',
    logo: '🎨',
    sector: 'Design & Marketing',
    location: 'Nantes, France',
    description: 'Agence de communication créative spécialisée dans le branding de marque, l\'identité de marque et le design d\'interfaces d\'exception.',
    website: 'https://karma.design'
  },
  {
    id: 'co-4',
    name: 'InnovAuto',
    logo: '🚗',
    sector: 'Automobile & R&D',
    location: 'Lyon, France',
    description: 'Laboratoire d\'innovation aérodynamique et énergétique travaillant sur la prochaine génération de véhicules électriques et autonomes.',
    website: 'https://innovauto.prd'
  }
];

export const INITIAL_USERS: User[] = [
  // Candidates
  {
    id: 'user-cand-1',
    email: 'sophian.alami@gmail.com',
    name: 'Sophian Alami',
    role: 'candidate',
    createdAt: '2026-05-10T14:30:00Z'
  },
  {
    id: 'user-cand-2',
    email: 'clara.dubois@wanadoo.fr',
    name: 'Clara Dubois',
    role: 'candidate',
    createdAt: '2026-05-15T09:15:00Z'
  },
  {
    id: 'user-cand-3',
    email: 'lucas.bernard@outlook.com',
    name: 'Lucas Bernard',
    role: 'candidate',
    createdAt: '2026-05-20T11:00:00Z'
  },
  // Recruiter
  {
    id: 'user-rec-1',
    email: 'recruteur@optimatech.io',
    name: 'Marc Durand',
    role: 'recruiter',
    createdAt: '2026-04-01T08:00:00Z'
  }
];

export const INITIAL_CANDIDATES: Candidate[] = [
  {
    userId: 'user-cand-1',
    title: 'Développeur Frontend React / TypeScript',
    bio: 'Passionné de design d\'interaction et d\'architectures web scalables. Spécialisé sur React 19 et Tailwind CSS depuis plus de 4 ans.',
    skills: ['React', 'TypeScript', 'Tailwind CSS', 'Vite', 'Node.js', 'PostgreSQL', 'Git'],
    location: 'Paris & Télétravail',
    experiences: [
      {
        company: 'Vortex Studio',
        role: 'Développeur Frontend',
        duration: '2 ans (2024 - Présent)',
        description: 'Refonte complète de l\'architecture produit en micro-frontends et migration de CSS-in-JS vers Tailwind CSS.'
      },
      {
        company: 'TechFlow SAS',
        role: 'Développeur Intégrateur',
        duration: '1 an (2023 - 2024)',
        description: 'Intégration d\'interfaces responsives haut de gamme sur des projets clients stratégiques.'
      }
    ],
    education: [
      {
        school: 'École Européenne du Multimédia',
        degree: 'Mastère Ingénierie du Web',
        year: '2023'
      },
      {
        school: 'IUT de Paris',
        degree: 'DUT Informatique',
        year: '2021'
      }
    ],
    cvName: 'CV_Sophian_Alami.pdf',
    cvDataUrl: 'simulated_cv_file_sophian_alami'
  },
  {
    userId: 'user-cand-2',
    title: 'Responsable d\'Impact RSE & Environnement',
    bio: 'Accompagnement des entreprises à la transition écologique. Experte en calculs d\'impact GES et mise en conformité réglementaire de la chaîne logistique.',
    skills: ['Bilan Carbone', 'Normes ISO 14001', 'Rapports RSE', 'Audit Industriel', 'Animation d\'ateliers'],
    location: 'Bordeaux (Hybride)',
    experiences: [
      {
        company: 'Consulting Vert',
        role: 'Consultante Environnement Junior',
        duration: '2 ans (2024 - Présent)',
        description: 'Réalisation de 15 bilans carbone réglementaires pour des PME de l\'agroalimentaire.'
      }
    ],
    education: [
      {
        school: 'Sciences Po Bordeaux',
        degree: 'Master Affaires Publiques et Transition Écologique',
        year: '2024'
      }
    ],
    cvName: 'CV_Clara_Dubois_RSE.pdf',
    cvDataUrl: 'simulated_cv_file_clara_dubois'
  },
  {
    userId: 'user-cand-3',
    title: 'UX / UI Designer Confirmé',
    bio: 'Création de parcours utilisateurs instinctifs et d\'identités graphiques percutantes pour applications mobiles et SaaS de productivité.',
    skills: ['Figma', 'Prototypage', 'Design System', 'User Research', 'Adobe Suite', 'CSS/HTML'],
    location: 'Nantes, France',
    experiences: [
      {
        company: 'Pixel Corp',
        role: 'Designer d\'interfaces',
        duration: '3 ans (2023 - Présent)',
        description: 'Amélioration de 35% du taux de conversion sur l\'onboarding mobile de l\'application phare.'
      }
    ],
    education: [
      {
        school: 'L\'École de Design Nantes Atlantique',
        degree: 'Mastère UI/UX Design',
        year: '2022'
      }
    ],
    cvName: 'Portfolio_UX_Lucas_Bernard.pdf',
    cvDataUrl: 'simulated_cv_file_lucas_bernard'
  }
];

export const INITIAL_JOBS: Job[] = [
  {
    id: 'job-1',
    title: 'Développeur Full Stack React / Node.js',
    companyId: 'co-1',
    companyName: 'Optima Tech',
    companyLogo: '⚡',
    location: 'Paris, France (Hybride)',
    contractType: 'CDI',
    sector: 'Technologie & Logiciels',
    salary: '48k - 58k € / an',
    description: 'En tant que développeur clé de notre core team, vous prendrez en charge l\'évolution architecturale de nos modules SaaS métier. Vous collaborerez avec l\'équipe UX/UI et optimiserez la vélocité système.',
    requirements: [
      'Maîtrise approfondie de React, TypeScript et Tailwind CSS',
      'Expérience confirmée sur Node.js et les bases de données SQL / PostgreSQL',
      'Sensibilité à la qualité logicielle, couverture de tests et revues de code rigoureuses',
      'Capacité à communiquer, documenter et travailler en sprint agile'
    ],
    createdAt: '2026-05-28T10:00:00Z',
    isActive: true
  },
  {
    id: 'job-2',
    title: 'Consultant Senior Conseil RSE Impact',
    companyId: 'co-2',
    companyName: 'EcoSphere Solutions',
    companyLogo: '🌿',
    location: 'Bordeaux, France',
    contractType: 'CDI',
    sector: 'Environnement & RSE',
    salary: '42k - 50k € / an',
    description: 'EcoSphere cherche sa nouvelle pépite pour orchestrer les stratégies de décarbonation de nos clients d\'envergure. Vous animerez les comités exécutifs et construirez des feuilles de route opérationnelles.',
    requirements: [
      'Minimum 3 ans d\'expérience en cabinet d\'audit ou conseil environnemental',
      'Certification Bilan Carbone officielle appréciée',
      'Excellent relationnel, posture de conseil et rigueur analytique absolue',
      'Esprit de collaboration transversale'
    ],
    createdAt: '2026-06-01T15:20:00Z',
    isActive: true
  },
  {
    id: 'job-3',
    title: 'Lead UX / UI Designer',
    companyId: 'co-3',
    companyName: 'Agence Karma',
    companyLogo: '🎨',
    location: 'Nantes, France (Hybride)',
    contractType: 'CDD',
    sector: 'Design & Marketing',
    salary: '38k - 45k € / an',
    description: 'Sous la direction de création, vous piloterez le prototypage complexe de l\'un de nos plus gros comptes e-commerce européen. Mission d\'excellence de 9 mois.',
    requirements: [
      'Portfolio incontestable démontrant des designs interactifs de classe mondiale',
      'Maîtrise totale de Figma (auto-layouts variables, prototypage avancé)',
      'Aptitude à présenter et défendre ses partis-pris devant les décideurs clients',
      'Compréhension forte des problématiques de développement front'
    ],
    createdAt: '2026-06-03T09:00:00Z',
    isActive: true
  },
  {
    id: 'job-4',
    title: 'Stagiaire Ingénieur Aérodynamique & IoT',
    companyId: 'co-4',
    companyName: 'InnovAuto',
    companyLogo: '🚗',
    location: 'Lyon, France',
    contractType: 'Stage',
    sector: 'Automobile & R&D',
    salary: '1 200 € / mois',
    description: 'Rejoignez notre pôle aérodynamique pour développer les bancs d\'essai virtuels et physiques. Vous connecterez des capteurs IoT à notre interface de télémétrie temps réel.',
    requirements: [
      'Étudiant en école d\'ingénieur (dernière année ou césure)',
      'Bases solides en dynamique des fluides ou microélectronique IoT',
      'Première expérience de programmation (Python, C++ ou JS)'
    ],
    createdAt: '2026-06-05T11:45:00Z',
    isActive: true
  }
];

export const INITIAL_APPLICATIONS: Application[] = [
  {
    id: 'app-1',
    jobId: 'job-1',
    jobTitle: 'Développeur Full Stack React / Node.js',
    companyName: 'Optima Tech',
    candidateId: 'user-cand-1',
    candidateName: 'Sophian Alami',
    candidateEmail: 'sophian.alami@gmail.com',
    candidateTitle: 'Développeur Frontend React / TypeScript',
    coverLetter: 'Bonjour, Votre offre résonne particulièrement avec mon parcours. J\'ai passé ces deux dernières années à optimiser des composants d\'interfaces et à monter des architectures performantes sur React. C\'est avec enthousiasme que je postule chez Optima Tech pour élever votre suite logicielle SaaS.',
    status: 'Interview',
    appliedAt: '2026-05-29T16:40:00Z',
    cvName: 'CV_Sophian_Alami.pdf'
  },
  {
    id: 'app-2',
    jobId: 'job-2',
    jobTitle: 'Consultant Senior Conseil RSE Impact',
    companyName: 'EcoSphere Solutions',
    candidateId: 'user-cand-2',
    candidateName: 'Clara Dubois',
    candidateEmail: 'clara.dubois@wanadoo.fr',
    candidateTitle: 'Responsable d\'Impact RSE & Environnement',
    coverLetter: 'Mesdames, Messieurs, Après avoir accompagné plusieurs structures PME dans la mise en œuvre de bilans carbones rigoureux, j\'identifie EcoSphere Solutions comme la référence vers laquelle je souhaite diriger mon dévouement professionnel. Ce CDD de conseil senior serait une formidable synergie d\'objectifs.',
    status: 'InReview',
    appliedAt: '2026-06-02T10:10:00Z',
    cvName: 'CV_Clara_Dubois_RSE.pdf'
  },
  {
    id: 'app-3',
    jobId: 'job-3',
    jobTitle: 'Lead UX / UI Designer',
    companyName: 'Agence Karma',
    candidateId: 'user-cand-3',
    candidateName: 'Lucas Bernard',
    candidateEmail: 'lucas.bernard@outlook.com',
    candidateTitle: 'UX / UI Designer Confirmé',
    coverLetter: 'Cher Directeur Artistique, Créateur passionné, adepte des interfaces au pixel-près, je cherche un défi relevé à Nantes. Le descriptif de votre grand projet e-commerce s\'aligne précisément sur mes capacités clés sous Figma.',
    status: 'Received',
    appliedAt: '2026-06-04T13:00:00Z',
    cvName: 'Portfolio_UX_Lucas_Bernard.pdf'
  }
];

export const INITIAL_NOTIFICATIONS: Notification[] = [
  {
    id: 'notif-1',
    userId: 'user-cand-1',
    title: 'Entretien à planifier',
    message: 'Votre candidature chez Optima Tech a retenu l\'attention du recruteur Marc Durand. Il souhaite d\'ores et déjà planifier un premier échange visio technique !',
    isRead: false,
    createdAt: '2026-06-01T17:15:00Z'
  },
  {
    id: 'notif-2',
    userId: 'user-cand-2',
    title: 'Candidature reçue',
    message: 'Votre candidature pour l\'offre "Consultant Senior Conseil RSE Impact" a bien été transmise à EcoSphere Solutions.',
    isRead: true,
    createdAt: '2026-06-02T10:11:00Z'
  },
  {
    id: 'notif-3',
    userId: 'user-rec-1',
    title: 'Nouvelle Candidature !',
    message: 'Lucas Bernard a postulé à l\'offre "Lead UX / UI Designer" publiée par Agence Karma.',
    isRead: false,
    createdAt: '2026-06-04T13:00:00Z'
  }
];

export const INITIAL_ACTIVITIES: Activity[] = [
  {
    id: 'act-1',
    type: 'apply',
    message: 'Lucas Bernard a postulé à l\'offre "Lead UX / UI Designer" d\'Agence Karma',
    createdAt: 'Il y a 4 heures'
  },
  {
    id: 'act-2',
    type: 'status_change',
    message: 'Candidature de Sophian Alami modifiée pour : "Entretien" chez Optima Tech',
    createdAt: 'Il y a 1 jour'
  },
  {
    id: 'act-3',
    type: 'new_job',
    message: 'Nouvelle offre publiée : "Stagiaire Ingénieur Aérodynamique & IoT" chez InnovAuto',
    createdAt: 'Il y a 3 jours'
  }
];
