import habitflowImg from '../assets/habitflow.jpg';
import expenseImg from '../assets/expense.jpg';
import mindpixelImg from '../assets/mindpixel.jpg';
import ecommerceImg from '../assets/ecommerce.jpg';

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
  "Hey, I'm Hasibul. A React Native developer with 4 apps published on Google Play. I ship production cross-platform mobile apps end to end — UI and animation, authentication, in-app purchases, push notifications, and Play Store release — on React Native, Expo, Firebase and Supabase. Before that I spent a year and a half in QA automation, building Playwright suites and CI/CD pipelines that cut test flakiness by over 95% — so the things I build now ship stable.";

export const ABOUT_HIGHLIGHTS = new Set([
  'Hasibul.',
  '4',
  'apps',
  'React',
  'Native,',
  'Expo,',
  'Firebase',
  'Supabase.',
  'Playwright',
  'CI/CD',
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
      'Tailwind CSS',
      'React Native',
      'Expo',
      'React.js',
      'TypeScript',
      'JavaScript',
      'Expo Router',
      'React Navigation',
      'Reanimated',
      'Gesture Handler',
    ],
  },
  {
    duration: '46s',
    direction: 'reverse',
    items: [
      'PostgreSQL',
      'Node.js',
      'Express.js',
      'Python',
      'Django',
      'REST APIs',
      'Firebase',
      'Firestore',
      'Supabase',
    ],
  },
  {
    duration: '60s',
    direction: 'normal',
    items: [
      'EAS Build',
      'Play Console',
      'Google Sign-In / OAuth',
      'Push Notifications',
      'RevenueCat',
      'react-native-iap',
      'AsyncStorage',
      'expo-local-authentication',
    ],
  },
  {
    duration: '50s',
    direction: 'reverse',
    items: [
      'Git',
      'GitHub',
      'Docker',
      'Postman',
      'VS Code',
      'Playwright',
      'GitHub Actions',
      'CI/CD',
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
    titleBefore: 'HABIT ',
    titleAccent: 'flow',
    titleAfter: ' TRACKER APP',
    description:
      'A production React Native & Expo habit-tracking app published on Google Play. Features smooth Reanimated gestures, offline-first AsyncStorage sync with Firebase Firestore, push reminders, and Google Sign-In.',
    image: habitflowImg,
    primaryLabel: 'Google Play',
    primaryUrl: 'https://play.google.com/store/apps/details?id=com.hasib.habitflow',
    githubUrl: 'https://github.com/hasib41/Habit-Tracker',
  },
  {
    num: '02',
    titleBefore: 'BUDGET ',
    titleAccent: 'flow',
    titleAfter: ' EXPENSE TRACKER',
    description:
      'Personal finance mobile app built with React Native, Expo, and Firebase. Includes real-time multi-category expense tracking, monthly budget analytics, recurring bills, and Play Store release via EAS Build.',
    image: expenseImg,
    primaryLabel: 'Google Play',
    primaryUrl: 'https://play.google.com/store/apps/details?id=com.hasib.budgetflow',
    githubUrl: 'https://github.com/hasib41/Expense-Tracker-App',
  },
  {
    num: '03',
    titleBefore: 'MIND ',
    titleAccent: 'pixel',
    titleAfter: ' INNOVATION STUDIO',
    description:
      'Full-stack marketing and lead-generation platform built with React, TypeScript, Vite, Node.js/Express, and Supabase. Designed with crisp editorial motion, responsive layouts, and fast conversion flows.',
    image: mindpixelImg,
    primaryLabel: 'Live Demo',
    primaryUrl: 'https://mindpixelbd.com/',
    githubUrl: 'https://github.com/hasib41/mind-Pixel',
  },
  {
    num: '04',
    titleBefore: 'KESSLER E-COMMERCE ',
    titleAccent: '',
    titleAfter: 'STOREFRONT',
    description:
      'An 8-screen luxury e-commerce storefront crafted in vanilla HTML, CSS, and JavaScript. Features editorial lookbooks, interactive cart drawer, product filtering, and zero-dependency micro-interactions.',
    image: ecommerceImg,
    primaryLabel: 'Live Demo',
    primaryUrl: 'https://kessler-storefront.vercel.app/',
    githubUrl: 'https://github.com/hasib41/kessler-storefront',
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
    url: 'https://store.hasib.site/components/meniscus',
  },
  {
    slug: 'lucid',
    name: 'Lucid',
    price: '$5',
    tagline: 'liquid glass segmented bar',
    meta: '8 KB · 0 deps · navigation',
    poster: `${import.meta.env.BASE_URL}reels/lucid.jpg`,
    video: `${import.meta.env.BASE_URL}reels/lucid.mp4`,
    url: 'https://store.hasib.site/components/lucid',
  },
  {
    slug: 'sigil',
    name: 'Sigil',
    price: '$10',
    tagline: 'a code field that seals itself',
    meta: '12.2 KB · 0 deps · form',
    poster: `${import.meta.env.BASE_URL}reels/sigil.jpg`,
    video: `${import.meta.env.BASE_URL}reels/sigil.mp4`,
    url: 'https://store.hasib.site/components/sigil',
  },
  {
    slug: 'quarto',
    name: 'Quarto',
    price: '$10',
    tagline: 'four boxes that fold into one',
    meta: '16.1 KB · 0 deps · form',
    poster: `${import.meta.env.BASE_URL}reels/quarto.jpg`,
    video: `${import.meta.env.BASE_URL}reels/quarto.mp4`,
    url: 'https://store.hasib.site/components/quarto',
  },
  {
    slug: 'parachute',
    name: 'Parachute',
    price: '$5',
    tagline: 'animated download button',
    meta: '9.2 KB · 0 deps · animation',
    poster: `${import.meta.env.BASE_URL}reels/parachute.jpg`,
    video: `${import.meta.env.BASE_URL}reels/parachute.mp4`,
    url: 'https://store.hasib.site/components/parachute',
  },
  {
    slug: 'quench',
    name: 'Quench',
    price: '$5',
    tagline: 'Submit Button Animation',
    meta: '11.9 KB · 0 deps · form',
    poster: `${import.meta.env.BASE_URL}reels/quench.jpg`,
    video: `${import.meta.env.BASE_URL}reels/quench.mp4`,
    url: 'https://store.hasib.site/components/quench',
  },
];
