// Made by Aitezaz Sikandar - https://aitezazdev.vercel.app

export const site = {
  name: 'Abdul Rahman Anas A',
  firstName: 'Abdul Rahman',
  lastName: 'Anas A',
  handle: 'AbdulRahmanAnasA',
  brand: 'anas.dev',
  email: 'abdulrahmananas78dvl@gmail.com',
  location: 'Tamil Nadu, India',
  timeZone: 'Asia/Kolkata',
  timeZoneLabel: 'IST',
  url: 'https://abdulrahmananasa.github.io/Portfolio/',
  tagline: '3D freelance web developer, full-stack engineer, and AI automation specialist building modern web apps and intelligent agents.',
  roles: [
    '3D Freelance Web Developer',
    'AI Agent Developer',
    'AI Automation Specialist',
    'Full-Stack Developer',
    'Computer Facilitator at ILP',
  ],
} as const;

export type SocialKey = 'github' | 'linkedin' | 'instagram' | 'source';

export const socials: Record<SocialKey, { label: string; href: string }> = {
  github: { label: 'GitHub', href: 'https://github.com/AbdulRahmanAnasA' },
  linkedin: { label: 'LinkedIn', href: 'https://www.linkedin.com/in/abdulrahmananas123456/' },
  instagram: { label: 'Instagram', href: 'https://www.linkedin.com/in/abdulrahmananas123456/' },
  source: { label: 'Source Code', href: 'https://github.com/aitezazdev/Portfolio' },
};

export const socialList: Array<{ label: string; href: string }> = [
  socials.linkedin,
  socials.instagram,
  socials.github,
  socials.source,
];

export const navLinks = [
  { name: 'Home', href: '/#top', menuOnly: true },
  { name: 'About', href: '/#about' },
  { name: 'Services', href: '/#services' },
  { name: 'Work', href: '/#projects' },
  { name: 'Contact', href: '/#contact' },
] as const;
