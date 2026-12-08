import type { Content } from './types'

export const en: Content = {
  meta: {
    title: 'Gaston Pascal Tonguino · Software Engineer in Conakry, Guinea',
    description:
      'Gaston Pascal Tonguino, software engineer in Conakry, Guinea. Full-stack, mobile and cloud platforms for health, public finance and fintech. Spring Boot, React, AI agents.',
  },
  seo: {
    jobTitle: 'Software Engineer',
    ogLocale: 'en_US',
    ogImageAlt: 'Gaston Pascal Tonguino, Software Engineer in Conakry, Guinea',
    skipLink: 'Skip to content',
  },
  topbar: { issue: 'Portfolio · Issue Nº 26', edition: 'Conakry · Winter 2026', switchTo: 'Lire en français' },
  nav: { stories: 'Stories', dispatches: 'Dispatches', index: 'Index', letters: 'Letters' },
  menu: { open: 'Open menu', close: 'Close menu', hint: 'Four sections in orbit · tap one to land' },
  hero: {
    kicker: 'The software engineer issue',
    firstNames: 'Gaston Pascal',
    lastName: 'Tonguino',
    deck: 'Full-stack, mobile and cloud systems for clinics, town halls and pockets across Guinea, written by an engineer now chasing AI agents and LLM-powered products.',
    ctaEmail: 'Write to me',
    ctaWhatsapp: 'WhatsApp',
  },
  letter: {
    label: 'Editor’s letter',
    page: 'p. 02',
    body: 'I build platforms that have to work on the first try: a ministry’s patient records, a city’s tax receipts, a family’s savings circle. Spring and React by trade, security and offline-first by habit, and lately, a lot of thinking about how AI agents will write and run the software that comes next.',
  },
  chapters: [
    {
      numeral: 'I',
      title: 'Public systems',
      stories: [
        {
          kicker: 'Ministry of Health · 2026',
          title: 'Santeya',
          body: 'Guinea’s national digital health platform: consent-based patient records with audited break-glass, e-prescriptions verifiable by QR code, labs, pharmacy, insurance claims, birth and death declarations, plus Ministry dashboards from national to district level, FHIR R4 and DHIS2.',
          stack: 'Spring Modulith · Keycloak · HAPI FHIR · Next.js · Expo',
        },
        {
          kicker: '5+ municipalities · Lead dev',
          title: 'Kollect',
          body: 'A certified public-sector platform modernising local tax collection: Mobile Money, cash and bank receipts, real-time revenue dashboards, automated tax notices, a field-agent interface, RBAC and end-to-end traceability.',
          stack: 'React · DDD · MySQL · Docker',
        },
      ],
    },
    {
      numeral: 'II',
      title: 'Money in motion',
      stories: [
        {
          kicker: 'B-Hitech · New York',
          title: 'Susu',
          body: 'The tontine, rebuilt as an app: create or join savings circles, invite members, get a WhatsApp group per circle, request payouts and receive funds straight to the bank. Real-time audio/video and subscriptions.',
          stack: 'Flutter · Spring Boot · Agora · Stripe · Cloud Run',
        },
        {
          kicker: 'Personal project',
          title: 'Makobiri',
          body: 'A finance tracker made in Guinea for everyone: GNF and 11 other currencies, budgets, savings goals, cash-flow dashboards, Personal and Pro profiles. Offline-first, AES-256 at rest, no ads, no data resale.',
          stack: 'Next.js · Neon · Djomy',
        },
      ],
    },
    {
      numeral: 'III',
      title: 'Mobility & markets',
      stories: [
        {
          kicker: 'Ride-hailing · 2026',
          title: 'Tictac console',
          body: 'The control room of a ride-hailing and delivery platform: live monitoring of services, scheduled tasks, SMS and payments, and a permission matrix editable without code.',
          stack: 'Next.js · TanStack Query · Redux Toolkit',
        },
        {
          kicker: 'Freelance · 2025 to 2026',
          title: 'CamerCar',
          body: 'A car rental platform built front to back for a client: listings, bookings, Stripe and CinetPay payments, shipped in Docker to Cloud Run with CI/CD.',
          stack: 'Next.js · Docker · Cloud Run · GitHub Actions',
        },
        {
          kicker: 'Marketplace',
          title: 'FreeJobGN',
          body: 'Connecting African clients with freelancers, with escrow payments over MTN MoMo, Orange Money and PayCard.',
          stack: 'React · Django · Djomi',
        },
        {
          kicker: 'Xplicity · London',
          title: 'Flow builder',
          body: 'Zapier-style visual workflow automation and custom data tables for a no-code website builder.',
          stack: 'React · ReactFlow · Hasura · Python',
        },
      ],
    },
  ],
  pullQuote: '“Offline-first, because the network is never a given.”',
  dispatches: {
    title: 'Dispatches',
    intro: 'Six postings in five countries, most of them filed remotely from a desk in Conakry.',
    label: 'Dispatch Nº',
    items: [
      {
        number: 6,
        dates: 'Sep 2026 to now',
        company: 'ASIFOM Global Investment',
        role: 'Confirmed Developer',
        dateline: 'Conakry, remote.',
        body: 'I build Santeya, Guinea’s national digital health platform for the Ministry of Health, across server, web portal and mobile app. I also designed its administration, monitoring console and append-only audit trail, and I work on the Tictac Drive operations console.',
      },
      {
        number: 5,
        dates: 'Mar 2026 to now',
        company: 'Global Itec',
        role: 'Lead Developer',
        dateline: 'Conakry.',
        body: 'I lead development on Kollect, used by more than five municipalities and regional financial agencies. I built and maintain its entire frontend, and I run the team’s Jira: backlog, sprint planning and delivery cadence.',
      },
      {
        number: 4,
        dates: 'Oct 2025 to Mar 2026',
        company: 'B-Hitech',
        role: 'Software Engineer',
        dateline: 'New York, remote.',
        body: 'I built Susu, a tontine app with bank payouts, a WhatsApp group per circle, real-time audio and video, and subscriptions. I also stabilised the Spider-Space platform through code reviews and contributed to the MineLogX AI open-source project.',
      },
      {
        number: 3,
        dates: 'Jul to Sep 2025',
        company: 'Byne Media',
        role: 'Full Stack Developer',
        dateline: 'Dakar, remote.',
        body: 'I built a digital advertising platform for real-time campaign management, with secure payment flows, analytics dashboards and a backend tuned for high concurrency.',
      },
      {
        number: 2,
        dates: 'Jul 2024 to Jun 2025',
        company: 'Xplicity',
        role: 'Software Engineer Intern',
        dateline: 'London, remote.',
        body: 'On a no-code website builder, I designed a visual workflow automation system in the spirit of Zapier and Make, and built a feature for creating and editing custom data tables.',
      },
      {
        number: 1,
        dates: 'Mar to Jul 2024',
        company: 'SUPMTI',
        role: 'Mobile Developer Intern',
        dateline: 'Morocco.',
        body: 'I developed a parking management mobile app, backed by secure Spring Boot and PostgreSQL services.',
      },
    ],
    education:
      'Educated at SupMTI: Master’s in Software Engineering, Rabat (2024 to 2026), and Bachelor’s in Computer System Engineering, Meknès (2021 to 2023).',
  },
  index: {
    title: 'Index',
    groups: [
      { label: 'AI & LLM', items: ['OpenAI & Claude APIs', 'RAG systems', 'AI agents & tool calling', 'Coding agents', 'LangChain · HuggingFace'] },
      { label: 'Backend', items: ['Java · Python', 'Spring Boot · Spring Modulith', 'REST / OpenAPI · Hasura', 'Flyway · Firebase Functions'] },
      { label: 'Security', items: ['Keycloak · OAuth 2.0 / OIDC', 'TOTP 2FA · RBAC', 'OpenBao · AES-256-GCM', 'HMAC webhooks · audit trails'] },
      { label: 'Frontend & mobile', items: ['TypeScript · React · Next.js', 'TanStack Query · Redux Toolkit', 'Tailwind · shadcn/ui', 'React Native (Expo) · Flutter'] },
      { label: 'Cloud & DevOps', items: ['GCP · AWS · DigitalOcean', 'Docker · Terraform · ArgoCD', 'GitHub Actions · Caddy'] },
      { label: 'Health', items: ['FHIR R4 (HAPI) · DHIS2', 'DICOM (Orthanc)'] },
      { label: 'Data', items: ['PostgreSQL · MySQL', 'Firestore · BigQuery'] },
      { label: 'Testing', items: ['JUnit 5 · Testcontainers', 'Vitest · Jest · Playwright'] },
    ],
  },
  letters: {
    heading: 'Contact',
    label: 'Letters to the editor',
    call: 'Call',
    whatsapp: 'WhatsApp',
    cv: 'Download the CV ↓',
    copyright: '© 2026 Gaston Pascal Tonguino',
    printed: 'Printed in Conakry',
  },
}
