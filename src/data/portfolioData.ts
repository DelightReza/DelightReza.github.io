import bgImage from '../assets/images/bg.jpg';
import type {
  ProfileConfig,
  ProfileFact,
  SkillArea,
  SocialLinkItem,
  WorkItem,
} from '../types/portfolio';

export const PROFILE: ProfileConfig = {
  brand: 'MD Raza',
  fullName: 'Mohammad Raza',
  handle: 'DelightReza',
  heroSubtitle: 'Medical Student / Human',
  skillsMotto: 'i do everything ;)',
  skillsIntro:
    'From clinical medicine to compiling custom Android recoveries, I enjoy learning how systems work and building things that help people.',
  githubPagesUrl: 'https://github.com/DelightReza/DelightReza.github.io',
  backdropImage: bgImage,
};

export const ABOUT_PARAGRAPHS: string[] = [
  "I'm Mohammad Raza (MD Raza) from Kopaganj, Uttar Pradesh, India. I completed my MBBS at Osh State University as part of the 2021–2026 batch and cleared the October 2026 FMGE in my very first attempt.",
  'Medicine is my core calling, and I still consider myself a student every day—continuing to sharpen my clinical foundation while staying hands-on with open-source Android development and community digital media.',
];

export const PROFILE_FACTS: ProfileFact[] = [
  {
    label: 'Hometown',
    value: 'Kopaganj, Uttar Pradesh, India',
  },
  {
    label: 'Education',
    value: 'MBBS, Osh State University (2021–2026 Batch)',
  },
  {
    label: 'Milestone',
    value: 'Oct 2026 FMGE Cleared in First Attempt',
  },
];

export const SKILL_HIGHLIGHTS: SkillArea[] = [
  {
    area: 'Medicine & Clinical Practice',
    detail:
      'MBBS clinical foundations, diagnostic reasoning, and disciplined first-attempt FMGE exam strategy.',
  },
  {
    area: 'Android & Open Source',
    detail:
      'Custom ROM bring-ups, device trees, kernel configuration, and PitchBlack Recovery Project (PBRP).',
  },
  {
    area: 'Web & GitHub Publishing',
    detail:
      'Clean, lightweight, project pages, and open documentation hosted on GitHub Pages.',
  },
  {
    area: 'Digital Media & Broadcasting',
    detail:
      'Recording, live coverage, and digital archiving of community gatherings and cultural heritage for Azadari Kopaganj.',
  },
];

export const WORKS: WorkItem[] = [
  {
    id: 'student',
    index: '01',
    title: 'Medicine & Lifelong Study',
    subtitle: 'Still studying — every day in medicine is a new lesson.',
    meta: 'MBBS · Osh State University (2021–2026) · Oct 2026 FMGE Cleared (1st Attempt)',
    description:
      'Trained through the 2021–2026 MBBS batch at Osh State University and cleared the October 2026 Foreign Medical Graduate Examination (FMGE) on the first attempt. Dedicated to deepening clinical judgement, bedside care, and sharing practical guidance with fellow medical students.',
  },
  {
    id: 'razadroid-project',
    index: '02',
    title: 'RazaDroid Project',
    subtitle: 'Open-source Android custom ROMs, device trees, and recovery builds.',
    meta: 'Open Source · GitHub',
    description:
      'An independent Android development project focused on custom ROM bring-ups, device trees, and PitchBlack Recovery Project (PBRP) builds—giving devices cleaner performance and longer community-backed life.',
    href: 'https://github.com/RazaDroidProject',
    ctaLabel: 'RazaDroid on GitHub',
  },
  {
    id: 'azadari-kopaganj',
    index: '03',
    title: 'Azadari Kopaganj',
    subtitle: 'Preserving and broadcasting local cultural heritage from Kopaganj.',
    meta: 'Community Media · Kopaganj, Mau, Uttar Pradesh',
    description:
      'A community-led digital media channel documenting and streaming majalis, Muharram commemorations, processions, and Azadari traditions from Kopaganj so residents and families around the world stay connected to home.',
    href: 'https://youtube.com/@AzadariKopaganj',
    ctaLabel: 'Watch on YouTube',
  },
];

export const SOCIAL_LINKS: SocialLinkItem[] = [
  {
    id: 'instagram',
    platform: 'Instagram',
    handle: 'DelightReza',
    href: 'https://instagram.com/DelightReza',
  },
  {
    id: 'twitter',
    platform: 'Twitter',
    handle: 'DelightReza',
    href: 'https://twitter.com/DelightReza',
  },
  {
    id: 'github',
    platform: 'GitHub',
    handle: 'DelightReza',
    href: 'https://github.com/DelightReza',
  },
  {
    id: 'telegram',
    platform: 'Telegram',
    handle: 'RazaDroid',
    href: 'https://t.me/RazaDroid',
  },
];
