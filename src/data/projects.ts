// Description strings are rendered with set:html, so they may contain inline
// markup — <a>, <strong>, <em>. Anchors pick up the global accent styling.
// They are NOT escaped, so write a literal < or & as &lt; / &amp;.

// A sub-project inside a grouped entry, e.g. one client site under "CMS Projects".
export interface ProjectItem {
  name: string;
  description: string[]; // one string per paragraph; may contain inline HTML
  tags?: string[]; // narrows the parent entry's tags for this sub-project
  demoUrl?: string; // the sub-project's own live site; makes its name a link
  repoUrl?: string; // rendered as a "Source" link beside the name
  visibility?: 'Web' | 'Desktop'; // badge beside the name; omit to inherit the parent entry's
}

// The tabs on the Projects page, in this order; the first one opens by default
export const categories = ['Corporate', 'Freelance'] as const;
export type ProjectCategory = (typeof categories)[number];

export interface Project {
  title: string;
  category: ProjectCategory;
  summary?: string; // one short paragraph for the pinned card; the Projects page still shows the full description
  description?: string[]; // one string per paragraph, may contain inline HTML; omit on grouped entries that lead with items
  items?: ProjectItem[]; // sub-projects: names only on the pinned card, full detail on the Projects page
  language: string; // shown with a colored dot, like GitHub's repo language
  tags: string[];
  demoUrl?: string;
  repoUrl?: string;
  pinned?: boolean; // pinned projects also appear on the Overview page
  visibility?: 'Web' | 'Desktop' | 'Mobile'; // repo visibility badge; defaults to Public
  icon?: string; // optional app icon beside the title, relative to /public
  image?: { src: string; alt: string }; // optional 1280x800 screen for the Projects page, relative to /public
}

// GitHub's language colors, shared by the pinned cards and the Projects page
export const languageColors: Record<string, string> = {
  TypeScript: '#3178c6',
  JavaScript: '#f1e05a',
  Python: '#3572a5',
  Astro: '#ff5a03',
  HTML: '#e34c26',
  CSS: '#663399',
  Go: '#00add8',
  Rust: '#dea584',
  // Not a GitHub language — React's own brand cyan
  React: '#61dafb',
  // .NET family — GitHub's C# green
  'C#': '#178600',
  'ASP.NET': '#178600',
  'VB.NET': '#178600',
  'F#': '#178600',
  '.NET': '#178600',
};

// TODO: replace with your real projects
export const projects: Project[] = [
  {
    title: 'Peddy',
    category: 'Freelance',
    visibility: 'Mobile',
    icon: 'images/projects/peddy.png',
    image: {
      src: 'images/projects/peddy-screen.webp',
      alt: 'Three Peddy screens: a hump alert 150 metres ahead, the buttons for marking a road feature, and a prompt to confirm a crossing.',
    },
    summary:
      'A road-safety app that warns motorists before pedestrian crossings, humps, potholes, railway crossings and road work, using markings that drivers add and confirm.',
    description: [
      'A road-safety app for Android that warns motorists before pedestrian crossings, humps, potholes, railway crossings and road work, with a voice prompt, a sound and a vibration.',
      'Drivers add markings and confirm each other’s; unconfirmed ones are clearly labelled. Alerts need no account and keep working with the screen off, and the map of Naga City and Calabanga in Camarines Sur works offline.',
      'I built all three parts: the React Native app, an ASP.NET Core API on PostgreSQL and PostGIS, and a React web app with the public site and the moderation tools.',
    ],
    language: 'React',
    tags: ['react native', 'expo', 'typescript', 'c#', 'asp.net core', 'postgresql', 'postgis', 'maplibre', 'sqlite', 'android', 'offline-first'],
    demoUrl: 'https://peddy-ph.web.app',
    pinned: true,
  },
  {
    title: 'Shipshape',
    category: 'Freelance',
    visibility: 'Web',
    icon: 'images/projects/shipshape.png',
    image: {
      src: 'images/projects/shipshape-screen.webp',
      alt: 'Shipshape’s home page with sample apps, showing which version is on each Google Play testing track.',
    },
    summary:
      'A web app for releasing Android apps to Google Play: send a build to a testing track, follow Google’s review, and promote it when it is ready.',
    description: [
      'A web app for releasing Android apps to Google Play. Upload a signed build or build it from GitHub, send it to a testing track, follow Google’s review, and promote it to the next track when it is ready.',
      'It also handles release notes, store listings, testers and a step-by-step road to production, for teams with owner, releaser and viewer roles. It checks each build before sending, and stops rather than disturb a review already in progress.',
      'It runs on a .NET API in Clean Architecture with a background worker, a React front end and PostgreSQL.',
    ],
    language: 'C#',
    tags: ['c#', 'asp.net core', 'clean architecture', 'ef core', 'postgresql', 'signalr', 'react', 'typescript', 'docker', 'google play api', 'github actions'],
    pinned: true,
  },
  {
    title: 'M&P Consumer Goods Trading',
    category: 'Freelance',
    visibility: 'Web',
    icon: 'images/projects/mp-consumer.png',
    image: {
      src: 'images/projects/mp-consumer-screen.webp',
      alt: 'The M&P shop page, with product categories, a search box and bags of rice.',
    },
    summary:
      'A complete system for a grocery and wholesale store: a public shop site with today’s prices, an admin for stock and expenses, and a point of sale that keeps selling offline.',
    description: [
      'A complete system for a grocery and wholesale store in Camarines Sur, Philippines, in three parts that share one API.',
      'The public shop site shows today’s prices and what is in stock. The admin covers products, prices, deliveries, stock, expenses and reports, including opening a sack to sell by the kilo.',
      'The point of sale is a Flutter app that keeps selling without internet: sales are saved on the device and sent to the server when the connection returns.',
    ],
    language: 'C#',
    tags: ['c#', 'asp.net core', 'ef core', 'postgresql', 'react', 'typescript', 'tailwind', 'flutter', 'sqlite', 'offline-first', 'cloudflare workers', 'fly.io'],
    demoUrl: 'https://mp-consumer-goods-trading.store',
    pinned: true,
  },
  {
    title: 'YTA Studio',
    category: 'Freelance',
    visibility: 'Desktop',
    icon: 'images/projects/yta-studio.png',
    image: {
      src: 'images/projects/yta-studio-screen.webp',
      alt: 'YTA Studio’s batch page, with three episodes rendering and two waiting their turn.',
    },
    summary:
      'A Mac app that takes a short cartoon video from idea to story, script, voice and finished video, using Claude for the writing and ElevenLabs for the voice.',
    description: [
      'A Mac app for making short cartoon videos for YouTube. It takes an episode from idea to story, script, voice, music and finished video, with a check by the user at each step.',
      'Claude writes the stories and scripts through the Claude Agent SDK, and ElevenLabs makes the voice. Batch mode plans several episodes together and renders up to three at once, and a Claude skill can be imported as a new video template.',
      'Built with Electron, React and SQLite, with the API key kept in the macOS Keychain.',
    ],
    language: 'TypeScript',
    tags: ['electron', 'react', 'typescript', 'sqlite', 'tailwind', 'claude agent sdk', 'mcp', 'elevenlabs', 'playwright', 'macos', 'ai'],
    pinned: true,
  },
  {
    title: 'Daloy',
    category: 'Freelance',
    visibility: 'Mobile',
    icon: 'images/projects/daloy.png',
    image: {
      src: 'images/projects/daloy-screen.webp',
      alt: 'Three Daloy screens with sample data: wallet balances, a new transaction and a duplicate reference warning.',
    },
    summary:
      'An offline cash-in / cash-out logbook for sari-sari stores, GCash and Maya outlets, and bank counters. It reads receipts on the phone and warns before a duplicate cash-out.',
    description: [
      'An offline cash-in / cash-out logbook for sari-sari stores, GCash and Maya outlets, and bank counters.',
      'Scan or share a receipt and Daloy fills in the amount, reference number, date, and wallet, reading GCash, Maya, bank, digital-bank, and remittance slips on the device. Before cash is handed over, it checks the reference number against earlier entries and warns about a likely duplicate cash-out.',
      'Records stay on the phone: no account, a PIN or fingerprint lock, per-wallet balances and daily earnings, a custom rate card, and backup and restore to a new phone. A 30-day trial, then a one-time purchase.',
      'A native iPhone version, written in Swift and SwiftUI, reads the same receipts and shares the same backup file, so records move between Android and iPhone.',
    ],
    language: 'React',
    tags: ['react native', 'expo', 'sqlite', 'ocr', 'android', 'swift', 'swiftui', 'ios', 'offline-first', 'google play', 'astro'],
    demoUrl: 'https://daloy-ph.web.app',
    pinned: true,
  },
  {
    title: 'Corpus',
    category: 'Freelance',
    visibility: 'Web',
    icon: 'images/projects/corpus.png',
    image: {
      src: 'images/projects/corpus-screen.webp',
      alt: 'The Corpus home page with sample stories.',
    },
    description: [
      'An AI news site on Umbraco 17, with a separate content engine that gathers news from free sources, groups and ranks the stories, and drafts them with Claude.',
      'Every draft keeps its sources and goes through checks for copied text, sourcing and unsupported claims before it can be published.',
    ],
    language: 'C#',
    tags: ['umbraco', 'c#', 'asp.net core', 'razor', 'tailwind', 'typescript', 'node.js', 'claude code', 'ai', 'seo'],
  },
  {
    title: 'DXP+ Control Panel',
    category: 'Corporate',
    visibility: 'Web',
    description: [
      'A SaaS-based deployment platform designed to initiate and manage the automated deployment of CMS websites and other digital products across the organization. It centralizes deployment workflows, reduces manual processes, and provides a more consistent and efficient approach to delivering digital solutions across different markets.',
      'Served as the Lead Backend Engineer, responsible for designing and implementing the platform’s backend architecture, APIs, core business logic, and deployment workflows. Collaborated with cross-functional teams to translate operational requirements into scalable and maintainable technical solutions while promoting established coding standards, design principles, peer code reviews, and software development best practices.',
    ],
    language: 'React',
    tags: ['c#', 'ms sql', 'postgresql', 'ef core', 'react', 'typescript', 'rest api', 'saas', 'docker', 'azure', 'aks'],
    demoUrl: 'https://az-weu-glo-app-dev-dpm-01.azurewebsites.net/',
  },
  {
    title: 'CMS Projects',
    category: 'Corporate',
    summary:
      'Twelve production websites for ten global automotive brands across seven markets, built on a shared, configurable Umbraco CMS template.',
    description: [
      'Twelve production websites for ten global automotive brands across seven markets in Europe, Asia-Pacific, and Australasia — Mercedes-Benz, Lexus, BYD, Xpeng, Maxus, LDV, KGM, Deepal, Foton, and IM Used Cars. All built on a shared, highly configurable Umbraco CMS template that lets development teams and content editors launch and manage branded sites independently while keeping consistency across markets.',
    ],
    demoUrl: '/projects',
    visibility: 'Web',
    items: [
      {
        name: 'CMS Global Template 2.0',
        description: [
          'Led the development and re-engineering of the project’s overall architecture and implementation, establishing a more scalable, maintainable, and reusable foundation that received strong approval from the Product Owner.',
          'Built a highly configurable Umbraco CMS template with reusable components, predefined page templates, flexible content structures, and market-specific configurations aligned with individual brand guidelines. The solution enables development teams and content editors to create and manage branded websites efficiently while maintaining consistency across different markets.',
          'Utilized the CMS framework’s built-in form capabilities to simplify form creation, field configuration, validation, and lead-data mapping. Integrated these forms with the appropriate market CRM, enabling captured leads to be processed and routed according to each market’s requirements.',
          'Deployed Projects: <a href="https://www.xpeng.com/fi" target="_blank" rel="noopener noreferrer">Xpeng Finland</a> | <a href="https://www.bydauto.be/en/" target="_blank" rel="noopener noreferrer">BYD Belgium</a> | <a href="https://www.bydauto.lu/" target="_blank" rel="noopener noreferrer">BYD Luxembourg</a>'
        ],
        demoUrl: 'https://dxp-motors-ph.dev.dxp.globalinchcapedigital.com/',
      },
      {
        name: 'Mercedes Benz Indonesia',
        description: [
          'Led delivery of the Indonesian market site and engineered a lead-notification service with customizable email templates, integrated with the company’s in-house Salesforce CRM. The implementation was adopted into CMS Global Template 1.3 as a standard platform feature, making it available to every market that followed.',
        ],
        demoUrl: 'https://www.mercedes-benz.co.id/en/',
      },
      {
        name: 'IM Used Cars HK / Lexus HK / BYD EE',
        description: [
          'Continuously enhanced and maintained these CMS websites by implementing market-requested features and improvements. Provided hypercare support by investigating and resolving production issues to maintain system reliability and a consistent user experience.',
        ],
        demoUrl: 'https://www.lexus.com.hk/en/',
      },
      {
        name: 'Deepal Australia / Foton Australia',
        description: [
          'Developed CMS websites for Deepal Australia and Foton Australia using CMS Global Template 1.3. Integrated the websites with a client-provided vehicle-pricing API to comply with government-regulated pricing requirements. Improved the user experience across both the customer-facing website and CMS back office, and integrated lead-capture workflows with the company’s in-house Salesforce CRM.',
        ],
        demoUrl: 'https://www.deepal.com.au/',
      },
      {
        name: 'Maxus Hong Kong',
        description: [
          'My first project implemented using CMS Global Template 1.3. Migrated the legacy website to the new template and adopted a reusable, component-based architecture. Improved the user experience across the front end and CMS back office while integrating lead-capture workflows with the company’s in-house Salesforce CRM.',
        ],
        demoUrl: 'https://www.maxus.com.hk/en/',
      },
      {
        name: 'LDV New Zealand',
        description: [
          'Led the development of a CMS website for LDV New Zealand. Engineered the website using a reusable, component-based architecture built with Razor views and Tailwind CSS. Integrated the platform with AutoPlay CRM to support lead capture and management.',
        ],
        demoUrl: 'https://ldv.co.nz/',
      },
      {
        name: 'KGM New Zealand',
        description: [
          'My first CMS website project, developed for KGM New Zealand using a component-based architecture, Razor views, and Tailwind CSS. Improved performance and maintainability by introducing a modern, structured implementation while resolving SEO issues and security vulnerabilities. Integrated the website with AutoPlay CRM for lead capture and management.',
        ],
        demoUrl: 'https://www.kgm.co.nz/',
      },
    ],    
    language: 'C#',
    tags: ['umbraco', 'c#', 'mvc',  'ef core', 'jquery', 'tailwind', 'vanilla.js', 'azure', 'aks', 'docker', 'css', 'html', 'javascript', 'analytics', 'seo'],
    pinned: true,
  },
  {
    title: 'MasterCare+ AU',
    category: 'Corporate',
    visibility: 'Web',
    description: [
      'A cloud-based SaaS healthcare platform that supports electronic medical records, patient management, appointments, referrals, clinical documentation, secure messaging, and regulatory reporting for healthcare organizations across Australia.',
      'Contributed as an L3 Support Engineer and Full-Stack .NET Developer by investigating complex application defects, resolving production incidents, performing root-cause analysis, and implementing reliable solutions to improve system stability and performance.',
      'Developed new features across the application stack while following the SDLC, technical design reviews, peer code reviews, testing, and controlled production releases.',
    ],
    language: 'C#',
    tags: ['c#', 'java', 'ms sql', 'nhibernate', 'redis', 'mvc',  'rest api', 'soap api', 'kendo ui', 'knockout.js', 'vue.js', 'saas', 'healthcare'],    
    demoUrl: 'https://www.master-care.com.au/plus/',
  },
  {
    title: 'UNC OES: Online Enrollment System',
    category: 'Corporate',
    visibility: 'Web',
    description: [
      'An end-to-end, web-based enrollment platform developed by modernizing the university’s legacy LAN-based enrollment system. It provides students with a self-service enrollment experience—from admission and application processing to subject enrollment, payment, and official university registration.',
      'The platform integrates with payment gateways, CRM services, and other third-party systems to automate data exchange and support the complete enrollment workflow.',
      'Its centralized architecture enables students and university personnel to access enrollment services online while improving operational efficiency, accessibility, and data consistency across departments.',
    ],
    language: 'C#',
    tags: ['c#', 'ms sql', 'web forms', 'dapper orm', 'rest api', 'salesforce', 'saas'],    
    demoUrl: 'https://oes.unc.edu.ph/OES/Enrollment/Register.aspx',
  },
  {
    title: 'GEMS: Gate Entry Monitoring System',
    category: 'Corporate',
    visibility: 'Desktop',
    description: [
      'An offline-first desktop access monitoring system integrated with RFID technology to record the entry and exit of students and employees across university gates.',
      'It validates identification records, captures time-stamped access events, and stores transactions locally, allowing gate operations to continue even when network connectivity is unavailable.',
      'The system also integrates with an SMS notification service to inform parents or guardians of student gate activity and provides reporting capabilities for monitoring campus traffic volume and access patterns.',
    ],
    language: 'C#',
    tags: ['c#', 'win forms', 'ms sql', 'sqlite', 'rfid', 'dapper orm', 'sms api'],
    demoUrl: '#',
  },
  {
    title: 'PATS 2.0: Personal Attendance Tracking System',
    category: 'Corporate',
    visibility: 'Desktop',
    description: [
      'A desktop-based attendance management system integrated with fingerprint biometric devices for employee identity verification and timestamp capture.',
      'The application processes biometric attendance logs, associates them with employee records, and stores the results in a centralized database for attendance monitoring and reporting.',
      'It automates time-record collection while improving the accuracy, consistency, and reliability of university employee attendance data.',
    ],
    language: 'C#',
    tags: ['c#', 'win forms', 'ms sql', 'dapper orm', 'biometric', 'fingerprint', 'attendance'],
    demoUrl: '#',
  },
  {
    title: 'SII: Student Individual Inventory',
    category: 'Corporate',
    visibility: 'Web',
    description: [
      'A web application integrated with the university portal that enables students to update and maintain their personal records for college guidance and student support purposes.',
      'It provides guidance offices with accurate, up-to-date information through a centralized platform.',
    ],
    language: 'ASP.NET',
    tags: ['web forms', 'vb.net', 'html', 'css', 'bootstrap', 'javascript'],
    demoUrl: 'https://my.unc.edu.ph/Login',
  },
];

// Total shown by the nav tab, the Projects page header, and the Overview
// heading. A grouped entry counts as its sub-projects, not as one container.
export const countProjects = (list: Project[]) =>
  list.reduce((total, project) => total + (project.items?.length ?? 1), 0);

export const projectCount = countProjects(projects);
