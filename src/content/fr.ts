import type { Content } from './types'

/** French typography: a non-breaking space before : ; ! ? » and after «. */
function frenchSpacing<T>(value: T): T {
  if (typeof value === 'string') {
    return value.replace(/ ([:;!?»])/g, ' $1').replace(/« /g, '« ') as T
  }
  if (Array.isArray(value)) return value.map(frenchSpacing) as T
  if (value && typeof value === 'object') {
    return Object.fromEntries(Object.entries(value).map(([k, v]) => [k, frenchSpacing(v)])) as T
  }
  return value
}

export const fr: Content = frenchSpacing<Content>({
  meta: {
    title: 'Gaston Pascal Tonguino · Ingénieur logiciel à Conakry, Guinée',
    description:
      'Gaston Pascal Tonguino, ingénieur logiciel à Conakry, en Guinée. Plateformes full-stack, mobiles et cloud pour la santé, les finances publiques et la fintech. Spring Boot, React, agents IA.',
  },
  seo: {
    jobTitle: 'Ingénieur logiciel',
    ogLocale: 'fr_FR',
    ogImageAlt: 'Gaston Pascal Tonguino, ingénieur logiciel à Conakry, en Guinée',
    skipLink: 'Aller au contenu',
  },
  topbar: { issue: 'Portfolio · Numéro 26', edition: 'Conakry · Hiver 2026', switchTo: 'Read in English' },
  nav: { stories: 'Récits', dispatches: 'Dépêches', index: 'Index', letters: 'Courrier' },
  menu: { open: 'Ouvrir le menu', close: 'Fermer le menu', hint: 'Quatre sections en orbite · touchez-en une pour y aller' },
  hero: {
    kicker: 'Le numéro ingénieur logiciel',
    firstNames: 'Gaston Pascal',
    lastName: 'Tonguino',
    deck: 'Des systèmes full-stack, mobiles et cloud pour les cliniques, les mairies et les poches de toute la Guinée, écrits par un ingénieur désormais tourné vers les agents IA et les produits propulsés par les LLM.',
    ctaEmail: 'M’écrire',
    ctaWhatsapp: 'WhatsApp',
  },
  letter: {
    label: 'Lettre de l’éditeur',
    page: 'p. 02',
    body: 'Je conçois des plateformes qui doivent fonctionner du premier coup : le dossier patient d’un ministère, les quittances fiscales d’une ville, la tontine d’une famille. Spring et React par métier, sécurité et offline-first par habitude, et depuis peu, beaucoup de réflexion sur la façon dont les agents IA écriront et feront tourner les logiciels de demain.',
  },
  chapters: [
    {
      numeral: 'I',
      title: 'Systèmes publics',
      stories: [
        {
          kicker: 'Ministère de la Santé · 2026',
          title: 'Santeya',
          body: 'La plateforme nationale de santé numérique de la Guinée : dossiers patients avec accès par consentement et bris de glace audité, ordonnances électroniques vérifiables par QR code, laboratoires, pharmacie, prise en charge par l’assurance maladie, déclarations de naissance et de décès, ainsi que les tableaux de bord du Ministère du niveau national au district, FHIR R4 et DHIS2.',
          stack: 'Spring Modulith · Keycloak · HAPI FHIR · Next.js · Expo',
        },
        {
          kicker: '5+ communes · Lead dev',
          title: 'Kollect',
          body: 'Une plateforme publique certifiée qui modernise la collecte des taxes locales : Mobile Money, espèces et reçus bancaires, tableaux de bord des recettes en temps réel, avis d’imposition automatisés, interface pour les agents de terrain, RBAC et traçabilité de bout en bout.',
          stack: 'React · DDD · MySQL · Docker',
        },
      ],
    },
    {
      numeral: 'II',
      title: 'L’argent en mouvement',
      stories: [
        {
          kicker: 'B-Hitech · New York',
          title: 'Susu',
          body: 'La tontine, réinventée en application : créer ou rejoindre des cercles d’épargne, inviter des membres, un groupe WhatsApp par cercle, demander un versement et recevoir les fonds directement sur son compte bancaire. Audio et vidéo en temps réel, abonnements.',
          stack: 'Flutter · Spring Boot · Agora · Stripe · Cloud Run',
        },
        {
          kicker: 'Projet personnel',
          title: 'Makobiri',
          body: 'Un suivi de finances conçu en Guinée pour tout le monde : le GNF et 11 autres devises, budgets, objectifs d’épargne, tableaux de bord de trésorerie, profils Personnel et Pro. Offline-first, chiffrement AES-256 au repos, sans publicité ni revente de données.',
          stack: 'Next.js · Neon · Djomy',
        },
      ],
    },
    {
      numeral: 'III',
      title: 'Mobilité et marchés',
      stories: [
        {
          kicker: 'VTC · 2026',
          title: 'Tictac console',
          body: 'La salle de contrôle d’une plateforme de VTC et de livraison : supervision en temps réel des services, tâches planifiées, SMS et paiements, et une matrice de permissions modifiable sans code.',
          stack: 'Next.js · TanStack Query · Redux Toolkit',
        },
        {
          kicker: 'Freelance · 2025 à 2026',
          title: 'CamerCar',
          body: 'Une plateforme de location de voitures construite de bout en bout pour un client : annonces, réservations, paiements Stripe et CinetPay, déployée avec Docker sur Cloud Run et une CI/CD.',
          stack: 'Next.js · Docker · Cloud Run · GitHub Actions',
        },
        {
          kicker: 'Place de marché',
          title: 'FreeJobGN',
          body: 'Met en relation des clients africains et des freelances, avec paiements sous séquestre via MTN MoMo, Orange Money et PayCard.',
          stack: 'React · Django · Djomi',
        },
        {
          kicker: 'Xplicity · Londres',
          title: 'Flow builder',
          body: 'Automatisation visuelle de workflows dans l’esprit de Zapier et Make, et tables de données personnalisées pour un constructeur de sites no-code.',
          stack: 'React · ReactFlow · Hasura · Python',
        },
      ],
    },
  ],
  pullQuote: '« Offline-first, parce que le réseau n’est jamais acquis. »',
  dispatches: {
    title: 'Dépêches',
    intro: 'Six postes dans cinq pays, la plupart tenus à distance depuis un bureau à Conakry.',
    label: 'Dépêche nº',
    items: [
      {
        number: 6,
        dates: 'Sept. 2026 à aujourd’hui',
        company: 'ASIFOM Global Investment',
        role: 'Développeur confirmé',
        dateline: 'Conakry, à distance.',
        body: 'Je développe Santeya, la plateforme nationale de santé numérique de la Guinée pour le Ministère de la Santé, côté serveur, portail web et application mobile. J’ai aussi conçu son administration, sa console de supervision et son journal d’audit inaltérable, et je travaille sur la console d’exploitation de Tictac Drive.',
      },
      {
        number: 5,
        dates: 'Mars 2026 à aujourd’hui',
        company: 'Global Itec',
        role: 'Développeur principal',
        dateline: 'Conakry.',
        body: 'Je dirige le développement de Kollect, utilisé par plus de cinq communes et agences financières régionales. J’ai construit et je maintiens tout son frontend, et je pilote le Jira de l’équipe : backlog, planification des sprints et rythme de livraison.',
      },
      {
        number: 4,
        dates: 'Oct. 2025 à mars 2026',
        company: 'B-Hitech',
        role: 'Ingénieur logiciel',
        dateline: 'New York, à distance.',
        body: 'J’ai développé Susu, une application de tontine avec versements bancaires, un groupe WhatsApp par cercle, audio et vidéo en temps réel, et abonnements. J’ai aussi stabilisé la plateforme Spider-Space par des revues de code et contribué au projet open source MineLogX AI.',
      },
      {
        number: 3,
        dates: 'Juil. à sept. 2025',
        company: 'Byne Media',
        role: 'Développeur full stack',
        dateline: 'Dakar, à distance.',
        body: 'J’ai construit une plateforme de publicité numérique pour gérer des campagnes en temps réel, avec des paiements sécurisés, des tableaux de bord analytiques et un backend optimisé pour une forte concurrence.',
      },
      {
        number: 2,
        dates: 'Juil. 2024 à juin 2025',
        company: 'Xplicity',
        role: 'Ingénieur logiciel stagiaire',
        dateline: 'Londres, à distance.',
        body: 'Sur un constructeur de sites no-code, j’ai conçu un système d’automatisation visuelle de workflows dans l’esprit de Zapier et Make, et développé une fonctionnalité de tables de données personnalisées.',
      },
      {
        number: 1,
        dates: 'Mars à juil. 2024',
        company: 'SUPMTI',
        role: 'Développeur mobile stagiaire',
        dateline: 'Maroc.',
        body: 'J’ai développé une application mobile de gestion de parking, adossée à des services Spring Boot et PostgreSQL sécurisés.',
      },
    ],
    education:
      'Formé à SupMTI : Master en génie logiciel, Rabat (2024 à 2026), et Licence en ingénierie des systèmes informatiques, Meknès (2021 à 2023).',
  },
  index: {
    title: 'Index',
    groups: [
      { label: 'IA et LLM', items: ['API OpenAI et Claude', 'Systèmes RAG', 'Agents IA et tool calling', 'Agents de code', 'LangChain · HuggingFace'] },
      { label: 'Backend', items: ['Java · Python', 'Spring Boot · Spring Modulith', 'REST / OpenAPI · Hasura', 'Flyway · Firebase Functions'] },
      { label: 'Sécurité', items: ['Keycloak · OAuth 2.0 / OIDC', '2FA TOTP · RBAC', 'OpenBao · AES-256-GCM', 'Webhooks HMAC · pistes d’audit'] },
      { label: 'Frontend et mobile', items: ['TypeScript · React · Next.js', 'TanStack Query · Redux Toolkit', 'Tailwind · shadcn/ui', 'React Native (Expo) · Flutter'] },
      { label: 'Cloud et DevOps', items: ['GCP · AWS · DigitalOcean', 'Docker · Terraform · ArgoCD', 'GitHub Actions · Caddy'] },
      { label: 'Santé', items: ['FHIR R4 (HAPI) · DHIS2', 'DICOM (Orthanc)'] },
      { label: 'Données', items: ['PostgreSQL · MySQL', 'Firestore · BigQuery'] },
      { label: 'Tests', items: ['JUnit 5 · Testcontainers', 'Vitest · Jest · Playwright'] },
    ],
  },
  letters: {
    heading: 'Contact',
    label: 'Courrier des lecteurs',
    call: 'Appeler',
    whatsapp: 'WhatsApp',
    cv: 'Télécharger le CV ↓',
    copyright: '© 2026 Gaston Pascal Tonguino',
    printed: 'Imprimé à Conakry',
  },
})
