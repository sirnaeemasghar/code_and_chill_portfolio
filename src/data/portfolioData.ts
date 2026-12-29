import theCursorImg from '../assets/the_cursor.png';
import naeemStreamImg from '../assets/naeem_stream.png';
import bootharborImg from '../assets/bootharbor.png';
import naeemDownloaderImg from '../assets/naeem_downloader.png';

export interface NavItem {
  label: string;
  href: string;
  id: string;
}

export const NAV_ITEMS: NavItem[] = [
  { label: 'HOME', href: '#home', id: 'home' },
  { label: 'ABOUT', href: '#about', id: 'about' },
  { label: 'SERVICE', href: '#service', id: 'service' },
  { label: 'PROJECT', href: '#project', id: 'project' },
  { label: 'COMPONENTS', href: '#components', id: 'components' },
  { label: 'CONTACT', href: '#contact', id: 'contact' },
];

export const ABOUT_TEXT =
  "Hey, I'm Naeem — an MBBS student at Army Medical College, Rawalpindi, and a self-driven builder exploring AI, coding, and cybersecurity. When I'm not studying medicine, I ship software across platforms: native macOS apps in Swift like BootHarbor, The Cursor, and Finder Address Bar; on-device Android tools in Kotlin with Jetpack Compose, yt-dlp, and FFmpeg; Python automation like Naeem Downloader; and interactive study portals. Always learning, building, and figuring things out.";

export const ABOUT_HIGHLIGHTS = new Set([
  'Naeem',
  'MBBS',
  'Army',
  'Medical',
  'College,',
  'Rawalpindi,',
  'AI,',
  'coding,',
  'cybersecurity.',
  'Swift',
  'BootHarbor,',
  'Kotlin',
  'Jetpack',
  'Compose,',
  'Python',
  'interactive',
  'study',
  'portals.',
]);

export interface StackRow {
  duration: string;
  direction: 'normal' | 'reverse';
  items: string[];
}

export const STACK_ROWS: StackRow[] = [
  {
    duration: '54s',
    direction: 'normal',
    items: [
      'Swift',
      'macOS',
      'iOS',
      'Kotlin',
      'Jetpack Compose',
      'Android',
      'Python',
      'TypeScript',
      'JavaScript',
      'HTML & CSS',
    ],
  },
  {
    duration: '46s',
    direction: 'reverse',
    items: [
      'React.js',
      'Vite',
      'Tailwind CSS',
      'GSAP',
      'AI & LLMs',
      'Cybersecurity',
      'yt-dlp',
      'FFmpeg',
      'Google Colab',
    ],
  },
  {
    duration: '60s',
    direction: 'normal',
    items: [
      'BootHarbor',
      'The Cursor',
      'Finder Address Bar',
      'Naeem Stream',
      'Naeem Downloader',
      'Interactive Study Portal',
      'Contribution Art',
      'UI Engineering',
    ],
  },
  {
    duration: '50s',
    direction: 'reverse',
    items: [
      'Git',
      'GitHub',
      'GitHub Pages',
      'Google Drive API',
      'Encrypted Wi-Fi',
      'Automation',
      'Medical EdTech',
      'Problem Solving',
    ],
  },
];

export interface ServiceItem {
  num: string;
  title: string;
  bullets: string[];
  summary: string;
  showProjectsBtn?: boolean;
}

export const SERVICES: ServiceItem[] = [
  {
    num: '01',
    title: 'REACT NATIVE APP DEVELOPMENT',
    bullets: [
      'Build cross-platform apps with React Native & Expo',
      'Design fluid interfaces with Reanimated & Gesture Handler',
      'Wire up Firebase / Supabase backends and real-time sync',
      'Implement Google Sign-In, push notifications and in-app purchases',
      'Ship to the Play Store with EAS Build and Play Console',
    ],
    summary:
      'I build and ship production cross-platform mobile apps end to end — from the first screen to a live Play Store listing. Four apps published so far, covering finance, productivity and education.',
    showProjectsBtn: true,
  },
  {
    num: '02',
    title: 'MOBILE UI & ANIMATION',
    bullets: [
      'Reanimated',
      'Gesture Handler',
      'Expo Router',
      'React Navigation',
      'Offline-first / AsyncStorage',
      'Responsive Layouts',
    ],
    summary:
      'I build interfaces that feel native — 60fps gestures, purposeful motion, and offline-first behaviour so the app stays responsive with no connection.',
  },
  {
    num: '03',
    title: 'APP SERVICES & BACKEND',
    bullets: [
      'Firebase & Firestore',
      'Supabase (PostgreSQL)',
      'Google Sign-In / OAuth',
      'RESTful APIs',
      'Push Notifications',
      'RevenueCat & react-native-iap',
    ],
    summary:
      'I connect apps to real backends — authentication, cloud sync, secure data rules and the paid tier that turns an app into a product.',
  },
  {
    num: '04',
    title: 'QA AUTOMATION & CI/CD',
    bullets: [
      'Playwright (web & mobile)',
      'GitHub Actions',
      'CI/CD Pipelines',
      'Release & Rollback Plans',
      'Test Framework Architecture',
      'Docker',
    ],
    summary:
      'Eighteen months as an automation engineer on financial software. I build test suites and release pipelines that catch problems before users do — one framework cut flakiness by over 95% and execution time from three hours to under thirty minutes.',
  },
  {
    num: '05',
    title: 'WEB DEVELOPMENT',
    bullets: [
      'React.js',
      'TypeScript',
      'Tailwind CSS',
      'Node.js & Express',
      'Python & Django',
      'PostgreSQL',
    ],
    summary:
      'I build fast, accessible web frontends and the APIs behind them — marketing sites, storefronts and internal tools, from static HTML through to full-stack React.',
  },
  {
    num: '06',
    title: 'RELEASE & PLAY STORE PUBLISHING',
    bullets: [
      'EAS Build',
      'Google Play Console',
      'App Signing & Versioning',
      'Store Listing & ASO',
      'Staged Rollouts',
      'Privacy & Data Safety',
    ],
    summary:
      'I take an app the last mile — signing, versioning, store listing, policy compliance and staged rollout — so a finished build actually reaches users.',
  },
];

export interface ProjectItem {
  num: string;
  titleBefore: string;
  titleAccent: string;
  titleAfter: string;
  description: string;
  image: string;
  primaryLabel: string;
  primaryUrl: string;
  githubUrl: string;
}

export const PROJECTS: ProjectItem[] = [
  {
    num: '01',
    titleBefore: 'THE ',
    titleAccent: 'cursor',
    titleAfter: ' FOR MAC & IPHONE',
    description:
      'Experimental native Swift apps that let you control your unlocked iPhone directly from your Mac trackpad and keyboard, with optional encrypted Wi-Fi screen viewing.',
    image: theCursorImg,
    primaryLabel: 'View Project',
    primaryUrl: 'https://github.com/sirnaeemasghar/the-cursor',
    githubUrl: 'https://github.com/sirnaeemasghar/the-cursor',
  },
  {
    num: '02',
    titleBefore: 'NAEEM ',
    titleAccent: 'stream',
    titleAfter: ' FOR ANDROID',
    description:
      'High-performance, on-device video and audio downloader for Android (YouTube, Reels, TikTok, Facebook, X, Reddit) built with Kotlin, Jetpack Compose, yt-dlp, and FFmpeg.',
    image: naeemStreamImg,
    primaryLabel: 'View Project',
    primaryUrl: 'https://github.com/sirnaeemasghar/Naeem-Stream',
    githubUrl: 'https://github.com/sirnaeemasghar/Naeem-Stream',
  },
  {
    num: '03',
    titleBefore: 'BOOT ',
    titleAccent: 'harbor',
    titleAfter: ' FOR MACOS',
    description:
      'A native macOS utility built in Swift that creates bootable USB drives from Windows or supported Linux ISO images with a clean, reliable workflow.',
    image: bootharborImg,
    primaryLabel: 'View Project',
    primaryUrl: 'https://github.com/sirnaeemasghar/BootHarbor',
    githubUrl: 'https://github.com/sirnaeemasghar/BootHarbor',
  },
  {
    num: '04',
    titleBefore: 'NAEEM ',
    titleAccent: 'downloader',
    titleAfter: ' DESKTOP',
    description:
      'Cross-platform desktop downloader built in Python that runs download jobs on Google Colab and saves files directly to Google Drive.',
    image: naeemDownloaderImg,
    primaryLabel: 'View Project',
    primaryUrl: 'https://github.com/sirnaeemasghar/naeem_downloader',
    githubUrl: 'https://github.com/sirnaeemasghar/naeem_downloader',
  },
];

export interface ShelfComponentItem {
  slug: string;
  name: string;
  price: string;
  tagline: string;
  meta: string;
  poster: string;
  video: string;
  url: string;
}

export const SHELF_COMPONENTS: ShelfComponentItem[] = [
  {
    slug: 'meniscus',
    name: 'Meniscus',
    price: '$12',
    tagline: 'liquid bottom navigation',
    meta: '8.7 KB · 1 dep · navigation',
    poster: `${import.meta.env.BASE_URL}reels/meniscus.jpg`,
    video: `${import.meta.env.BASE_URL}reels/meniscus.mp4`,
    url: 'https://github.com/sirnaeemasghar',
  },
  {
    slug: 'lucid',
    name: 'Lucid',
    price: '$5',
    tagline: 'liquid glass segmented bar',
    meta: '8 KB · 0 deps · navigation',
    poster: `${import.meta.env.BASE_URL}reels/lucid.jpg`,
    video: `${import.meta.env.BASE_URL}reels/lucid.mp4`,
    url: 'https://github.com/sirnaeemasghar',
  },
  {
    slug: 'sigil',
    name: 'Sigil',
    price: '$10',
    tagline: 'a code field that seals itself',
    meta: '12.2 KB · 0 deps · form',
    poster: `${import.meta.env.BASE_URL}reels/sigil.jpg`,
    video: `${import.meta.env.BASE_URL}reels/sigil.mp4`,
    url: 'https://github.com/sirnaeemasghar',
  },
  {
    slug: 'quarto',
    name: 'Quarto',
    price: '$10',
    tagline: 'four boxes that fold into one',
    meta: '16.1 KB · 0 deps · form',
    poster: `${import.meta.env.BASE_URL}reels/quarto.jpg`,
    video: `${import.meta.env.BASE_URL}reels/quarto.mp4`,
    url: 'https://github.com/sirnaeemasghar',
  },
  {
    slug: 'parachute',
    name: 'Parachute',
    price: '$5',
    tagline: 'animated download button',
    meta: '9.2 KB · 0 deps · animation',
    poster: `${import.meta.env.BASE_URL}reels/parachute.jpg`,
    video: `${import.meta.env.BASE_URL}reels/parachute.mp4`,
    url: 'https://github.com/sirnaeemasghar',
  },
  {
    slug: 'quench',
    name: 'Quench',
    price: '$5',
    tagline: 'Submit Button Animation',
    meta: '11.9 KB · 0 deps · form',
    poster: `${import.meta.env.BASE_URL}reels/quench.jpg`,
    video: `${import.meta.env.BASE_URL}reels/quench.mp4`,
    url: 'https://github.com/sirnaeemasghar',
  },
];
