// =============================================================================
// MANISH YADAV — PORTFOLIO CONFIGURATION
// Complete 1:1 editorial structure with Manish Yadav's projects, media & story.
// =============================================================================

const BASE_URL = import.meta.env.BASE_URL;

export interface NavItem {
  id: 'work' | 'about' | 'skills' | 'journey' | 'philosophy' | 'contact';
  label: string;
}

export interface SkillItem {
  id: string;
  name: string;
  category: 'Languages & Web' | 'Backend & Data' | 'Infrastructure & Mobile';
  description: string;
  usedIn: string;
  iconId:
    | 'python'
    | 'javascript'
    | 'nodejs'
    | 'react'
    | 'htmlcss'
    | 'mongodb'
    | 'mysql'
    | 'docker'
    | 'linux'
    | 'git'
    | 'android'
    | 'discordpy'
    | 'pterodactyl';
}

export interface SkillDeckCard {
  id: string;
  eyebrow: string;
  title: string;
  summary: string;
  headerBg: string;
  accentColor: string;
  tags: string[];
}

export interface ProjectConfig {
  id: 'ender-bot' | 'arixbyte' | 'aegra';
  number: string;
  year: string;
  name: string;
  category: string;
  metricValue: string;
  metricLabel: string;
  tagline: string;
  description: string;
  highlights: string[];
  stack: string[];
  websiteUrl: string | null;
  websiteLabel?: string;
  repoUrl: string | null;
  bannerBg: string;
  bannerDark?: boolean;
  logoUrl?: string;
  accentColor: string;
}

export interface AchievementItem {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  frame: 'challenge' | 'goal' | 'task';
  period: string;
  icon: 'crown' | 'bot' | 'users' | 'server' | 'code';
}

export const portfolioConfig = {
  brand: {
    handle: 'Manish Yadav',
    displayName: 'Manish Yadav',
    monogram: 'MY',
    greeting: "Hi, I'm Manish Yadav",
    scriptRole: 'Developer & Builder',
    headline: 'Building ideas into technology that matters.',
    supportingText:
      'CTO at ArixByte (GladByte). I engineer backend systems, Discord automation, cloud hosting infrastructure, and focused desktop & mobile apps.',
    availability: 'Open to collaborations & new builds',
  },

  media: {
    avatarUrl: `${BASE_URL}images/manish-avatar.jpg` as string,
    heroImageUrl: `${BASE_URL}images/hero-sunset.jpg` as string,
    aboutImageUrl: `${BASE_URL}images/manish-award.jpg` as string,
    philosophyImageUrl: `${BASE_URL}images/manish-drive.jpg` as string,
  },

  navigation: [
    { id: 'work', label: 'Work' },
    { id: 'about', label: 'About' },
    { id: 'skills', label: 'Skills' },
    { id: 'journey', label: 'Journey' },
    { id: 'philosophy', label: 'Philosophy' },
    { id: 'contact', label: 'Contact' },
  ] satisfies NavItem[],

  marqueeTools: [
    'Python',
    'Node.js',
    'React',
    'Docker',
    'Linux',
    'MongoDB',
    'MySQL',
    'Pterodactyl',
    'Discord.py',
    'Android',
    'Git',
  ],

  communitiesMarquee: [
    'ArixByte Hosting',
    'Ender Bot (50+ Servers)',
    'AlbusCraft',
    'Shadow SMP',
    'Discord Automation',
    'Pterodactyl Clusters',
    'Aegra Safety',
    'Frost for Discord',
  ],

  about: {
    eyebrow: 'Get to Know Me',
    heading: 'Curious by nature. Building by passion.',
    subheading: "Hey, I'm Manish Yadav.",
    polaroidCaption: 'Manish Yadav',
    polaroidSub: 'CTO at ArixByte · Builder',
    stickerText: 'BUILD SYSTEMS THAT LAST',
    paragraphs: [
      "I'm a developer and entrepreneur focused on building practical digital products—from high-concurrency Discord automation and containerized hosting infrastructure to native mobile and desktop tools.",
      'My journey started in 2019 exploring Minecraft SMPs, becoming a developer on AlbusCraft, and launching my own Shadow SMP with friends. Those early server builds sparked a lasting obsession with backend systems and infrastructure.',
      'After three years away in hostel life, I returned in January 2026 and joined ArixByte alongside Mudit Kumar—where I now serve as CTO, leading technical architecture, node orchestration, and product engineering.',
    ],
    builderNotes: [
      'Always curious—turns rough sketches into working systems.',
      'Started as a Minecraft developer on AlbusCraft and built Shadow SMP with friends.',
      'Scaled Ender Bot to 50+ Discord servers and 10,000+ active users.',
      'Obsessed with clean infrastructure: Docker isolation, Linux hardening, zero clutter.',
    ],
  },

  skillDecks: [
    {
      id: 'backend-data',
      eyebrow: 'Core Engineering',
      title: 'Backend & Data Systems',
      summary: 'Asynchronous APIs, automation workers, and resilient database schemas.',
      headerBg: '#A7F3D0',
      accentColor: '#065f46',
      tags: ['Python', 'Node.js', 'MongoDB', 'MySQL', 'REST APIs'],
    },
    {
      id: 'discord-bots',
      eyebrow: 'Community Scale',
      title: 'Discord Bots & Automation',
      summary: 'Modular cogs, slash command engines, and real-time dashboard sync.',
      headerBg: '#DDD6FE',
      accentColor: '#5b21b6',
      tags: ['Discord.py', 'Anti-Raid', 'Webhooks', 'Guild Config', 'Asyncio'],
    },
    {
      id: 'cloud-infra',
      eyebrow: 'Systems & DevOps',
      title: 'Cloud & Hosting Infra',
      summary: 'Container isolation, bare-metal Linux hardening, and game/bot node clusters.',
      headerBg: '#93C5FD',
      accentColor: '#1e40af',
      tags: ['Docker', 'Linux', 'Pterodactyl', 'VPS Nodes', 'Git'],
    },
    {
      id: 'frontend-ui',
      eyebrow: 'Product Craft',
      title: 'Web & UI Engineering',
      summary: 'Responsive React interfaces, control panels, and interactive web experiences.',
      headerBg: '#F5A3C7',
      accentColor: '#9d174d',
      tags: ['React', 'JavaScript', 'HTML & CSS', 'Tailwind', 'Dashboards'],
    },
    {
      id: 'mobile-desktop',
      eyebrow: 'Native Utilities',
      title: 'Android & Windows Apps',
      summary: 'Reliable background services, location safety tools, and study focus software.',
      headerBg: '#FDE68A',
      accentColor: '#92400e',
      tags: ['Android Dev', 'Location SOS', 'Windows Desktop', 'Process Control'],
    },
  ] satisfies SkillDeckCard[],

  skills: [
    {
      id: 'python',
      name: 'Python',
      category: 'Languages & Web',
      description: 'Core language for automation engines, async services, and desktop tooling.',
      usedIn: 'Ender Bot, YouTube Downloader Pro',
      iconId: 'python',
    },
    {
      id: 'javascript',
      name: 'JavaScript',
      category: 'Languages & Web',
      description: 'Interactive client logic, full-stack web workflows, and dashboards.',
      usedIn: 'Web Apps, Dashboards',
      iconId: 'javascript',
    },
    {
      id: 'nodejs',
      name: 'Node.js',
      category: 'Backend & Data',
      description: 'Event-driven backend APIs, service workers, and platform integrations.',
      usedIn: 'ArixByte Tooling',
      iconId: 'nodejs',
    },
    {
      id: 'react',
      name: 'React',
      category: 'Languages & Web',
      description: 'Component-driven interfaces, control panels, and interactive web apps.',
      usedIn: 'Portfolios, Dashboards',
      iconId: 'react',
    },
    {
      id: 'html-css',
      name: 'HTML & CSS',
      category: 'Languages & Web',
      description: 'Semantic markup, responsive layouts, and tailored visual systems.',
      usedIn: 'All Web Interfaces',
      iconId: 'htmlcss',
    },
    {
      id: 'mongodb',
      name: 'MongoDB',
      category: 'Backend & Data',
      description: 'Document storage for bot configs, user records, and telemetry.',
      usedIn: 'Ender Bot, ArixByte',
      iconId: 'mongodb',
    },
    {
      id: 'mysql',
      name: 'MySQL',
      category: 'Backend & Data',
      description: 'Relational schemas for billing, panel accounts, and structured data.',
      usedIn: 'Pterodactyl, Hosting',
      iconId: 'mysql',
    },
    {
      id: 'docker',
      name: 'Docker',
      category: 'Infrastructure & Mobile',
      description: 'Containerized isolation for repeatable deployments, bots, and nodes.',
      usedIn: 'ArixByte Infrastructure',
      iconId: 'docker',
    },
    {
      id: 'linux',
      name: 'Linux',
      category: 'Infrastructure & Mobile',
      description: 'Server hardening, systemd daemons, networking, and bare-metal ops.',
      usedIn: 'Production Nodes & VPS',
      iconId: 'linux',
    },
    {
      id: 'git',
      name: 'Git',
      category: 'Infrastructure & Mobile',
      description: 'Version control, branching workflows, and release management.',
      usedIn: 'All Software Projects',
      iconId: 'git',
    },
    {
      id: 'android',
      name: 'Android Dev',
      category: 'Infrastructure & Mobile',
      description: 'Mobile engineering for background reliability and personal safety.',
      usedIn: 'Aegra',
      iconId: 'android',
    },
    {
      id: 'discordpy',
      name: 'Discord.py',
      category: 'Backend & Data',
      description: 'Async Discord API framework for slash commands and scalable cogs.',
      usedIn: 'Ender Bot',
      iconId: 'discordpy',
    },
    {
      id: 'pterodactyl',
      name: 'Pterodactyl',
      category: 'Infrastructure & Mobile',
      description: 'Game and app hosting panel orchestration with custom Wings nodes.',
      usedIn: 'ArixByte Hosting',
      iconId: 'pterodactyl',
    },
  ] satisfies SkillItem[],

  projects: [
    {
      id: 'ender-bot',
      number: '01',
      year: '2025',
      name: 'Ender Bot',
      category: 'Discord Automation & Web',
      metricValue: '50+',
      metricLabel: 'Servers · 10K+ Users',
      tagline: 'Multipurpose Discord Bot & Web Dashboard',
      description:
        'Engineered for community moderation, anti-raid pipelines, utility workflows, and real-time web dashboard configuration across 50+ servers and 10,000+ users.',
      highlights: [
        'Automated moderation & anti-raid protection pipelines',
        'Modular utility commands & customizable server workflows',
        'Web dashboard integration for guild administration',
        'Active across 50+ Discord servers (10,000+ users)',
      ],
      stack: ['Python', 'Discord.py', 'MongoDB', 'React', 'Docker'],
      websiteUrl: 'https://enderbot.arixbyte.com/',
      websiteLabel: 'Visit Website',
      repoUrl: null,
      bannerBg: '#0c0618',
      bannerDark: true,
      logoUrl: `${BASE_URL}images/enderbot-banner.jpg`,
      accentColor: '#7c3aed',
    },
    {
      id: 'arixbyte',
      number: '02',
      year: '2026',
      name: 'ArixByte',
      category: 'Cloud & Hosting Platform',
      metricValue: '24/7',
      metricLabel: 'Containerized Nodes',
      tagline: 'Bot, Web, VPS, Database & Minecraft Hosting',
      description:
        'Developer-first hosting platform delivering isolated Discord bot runtimes, managed MongoDB, VPS nodes, and Pterodactyl infrastructure.',
      highlights: [
        'Dedicated Discord bot & Python/Node runtime hosting',
        'Managed MongoDB instances & web hosting environments',
        'VPS provisioning & Pterodactyl Minecraft infrastructure',
        'Container isolation and Linux node orchestration',
      ],
      stack: ['Linux', 'Docker', 'Pterodactyl', 'MySQL', 'MongoDB', 'Node.js'],
      websiteUrl: 'https://arixbyte.com',
      websiteLabel: 'Visit Platform',
      repoUrl: null,
      bannerBg: '#000000',
      bannerDark: true,
      logoUrl: `${BASE_URL}images/arixbyte-logo.jpg`,
      accentColor: '#e0774f',
    },
    {
      id: 'aegra',
      number: '03',
      year: 'Developing',
      name: 'Aegra',
      category: 'Android Safety App · Developing',
      metricValue: 'DEV',
      metricLabel: 'In Development',
      tagline: 'Android Personal Safety Application',
      description:
        'Currently in active development—built around rapid emergency assistance, location-aware trusted contact alerting, and calm clarity under high-stress moments.',
      highlights: [
        'One-tap emergency SOS trigger workflow',
        'Location-aware safety dispatch & trusted contact alerts',
        'Designed for clarity under high-stress situations',
        'Lightweight, responsive native Android architecture',
      ],
      stack: ['Android', 'Location Services', 'Background Services', 'UI/UX'],
      websiteUrl: null,
      repoUrl: null,
      bannerBg: '#A7F3D0',
      accentColor: '#065f46',
    },
  ] satisfies ProjectConfig[],

  freeResources: {
    eyebrow: 'Free Resources',
    heading: 'Free for everyone.',
    description:
      'Open-source Pterodactyl eggs, Discord themes, and desktop utilities built and shared for developers, server owners, and creators. Need something custom? Request a free resource anytime.',
    items: [
      {
        id: 'just-pterodactyl-eggs',
        title: 'Just Pterodactyl Eggs',
        badge: 'Pterodactyl',
        description: 'Ready-to-deploy custom Pterodactyl egg configurations for game & app nodes.',
        url: 'https://github.com/justyadav/just-pterodactyl-eggs',
      },
      {
        id: 'frost-for-discord',
        title: 'Frost for Discord',
        badge: 'Discord Theme',
        description: 'Clean, modern frosted theme crafted for a sharper Discord desktop experience.',
        url: 'https://github.com/justyadav/frost-for-discord',
      },
      {
        id: 'youtube-downloader-pro',
        title: 'YouTube Downloader Pro',
        badge: 'Desktop Utility',
        description: 'Fast, streamlined YouTube video and audio downloader built for creators.',
        url: 'https://github.com/justyadav/youtube-downloader-pro',
      },
    ],
  },

  deliverablesRow1: [
    'Ender Bot Anti-Raid Engine',
    'ArixByte Wings Node Setup',
    'Dockerized Bot Runtimes',
    'Pterodactyl Panel Orchestration',
    'React Guild Dashboard',
    'Managed MongoDB Hosting',
    'Linux Server Hardening',
    'Shadow SMP Infrastructure',
  ],

  deliverablesRow2: [
    'Aegra SOS Dispatch (Dev)',
    'YouTube Downloader Pro',
    'AlbusCraft Plugin & Server Dev',
    'Frost for Discord Theme',
    'Just Pterodactyl Eggs',
    'VPS Provisioning Pipelines',
    'MySQL Billing Schemas',
    'Discord Slash Command Cogs',
  ],

  achievements: [
    {
      id: 'minecraft-2019',
      title: 'Started Playing Minecraft & SMPs',
      subtitle: 'The First Spark · Met PM_GAMER_26',
      description:
        'Started playing Minecraft around 2019, exploring servers and SMPs—where I met PM_GAMER_26 and first got curious about how servers and communities run.',
      frame: 'task',
      period: '2019',
      icon: 'code',
    },
    {
      id: 'albuscraft-transition',
      title: 'Became a Developer on AlbusCraft',
      subtitle: 'First Minecraft Dev Role · Met Mudit Kumar',
      description:
        'After PM_GAMER_26’s server closed, I joined AlbusCraft—where I became a Minecraft developer for the first time and made lifelong online friends, including Mudit Kumar (founder of ArixByte).',
      frame: 'task',
      period: 'Chapter 02',
      icon: 'users',
    },
    {
      id: 'shadow-smp',
      title: 'Created Shadow SMP',
      subtitle: 'My First Custom SMP · With Ninja & Friends',
      description:
        'Built and launched my very first Minecraft SMP, Shadow SMP, for myself and my friends including Ninja and the rest of the crew.',
      frame: 'goal',
      period: 'Chapter 03',
      icon: 'server',
    },
    {
      id: 'hostel-and-arixbyte',
      title: 'Hostel Years & Joined ArixByte',
      subtitle: '3 Years Away · Returned January 2026',
      description:
        'Returned to my hometown and spent 3 years in a hostel. When I came back in January 2026, I joined ArixByte.',
      frame: 'challenge',
      period: 'Jan 2026',
      icon: 'crown',
    },
    {
      id: 'hosting-mc-discord',
      title: 'Hostings, Minecraft & Discord Servers',
      subtitle: 'Infrastructure & Community Engineering',
      description:
        'Worked extensively across hosting platforms, Minecraft server networks, and Discord server ecosystems—building and scaling systems end to end.',
      frame: 'goal',
      period: 'Systems',
      icon: 'server',
    },
    {
      id: 'grew-ender-bot',
      title: 'Scaled Ender Bot to 50+ Servers',
      subtitle: 'Community Adoption · 10,000+ Users',
      description:
        'Built Ender Bot with its React dashboard and scaled it across 50+ Discord communities serving 10,000+ users.',
      frame: 'challenge',
      period: 'Milestone',
      icon: 'bot',
    },
  ] satisfies AchievementItem[],

  philosophy: {
    headline:
      'I started by fixing what broke, so I build in systems, and I ship in code because real users teach more than mockups.',
    paragraphs: [
      'From configuring my first Minecraft SMPs in 2019 to leading technical infrastructure as CTO at ArixByte, every project taught me to value reliability, speed, and practical design.',
      'Whether it is a Discord bot serving 10,000+ users, containerized hosting nodes, or focused desktop and mobile apps, I care about shipping tools people actually depend on.',
    ],
    orbitTraits: [
      { label: 'CTO at ArixByte', icon: 'A' },
      { label: 'Cloud & Infra Builder', icon: '☁' },
      { label: 'Prototypes in code', icon: '</>' },
      { label: 'Building since 2019', icon: '✦' },
    ],
    stats: [
      { value: '2019', label: 'building servers, bots & systems since' },
      { value: 'ArixByte', label: 'CTO leading cloud & hosting architecture', featured: true },
      { value: '50+', label: 'Discord servers powered by Ender Bot (10K+ users)' },
    ],
    focusTags: [
      'Backend Systems',
      'Discord Automation',
      'Cloud Infrastructure',
      'Docker & Linux',
      'Pterodactyl',
      'React Dashboards',
      'MongoDB & MySQL',
      'Minecraft Hosting',
      'Android Safety (Aegra)',
      'Open-Source Tools',
    ],
  },

  contact: {
    heading: 'Send me a paper plane.',
    subheading:
      'Have an idea for software, Discord automation, or hosting infrastructure? Pull back the slingshot or email me directly at',
    discordHandle: 'codebreakerx06',
    discordInviteUrl: 'https://discord.gg/62pjaFxEW6',
    githubUrl: 'https://github.com/justyadav',
    email: 'manish@arixbyte.com',
    supportEmail: 'support@enderbot.bond',
    web3formsAccessKey: '104a3afe-fcc0-42e9-a5b5-d930902292e4' as string | null,
  },
};
