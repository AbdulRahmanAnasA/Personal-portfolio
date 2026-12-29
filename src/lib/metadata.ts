import { Metadata } from 'next';

export const siteMetadata: Metadata = {
  title: {
    default: 'Abdul Rahman Anas A | Full Stack Developer',
    template: '%s | Abdul Rahman Anas A',
  },
  description:
    'Abdul Rahman Anas A is a 3D freelance web developer, full-stack engineer, AI agent developer, and AI automation specialist from Tamil Nadu, India.',
  keywords: [
    'Abdul Rahman Anas A',
    '3D Freelance Web Developer',
    'AI Agent Development',
    'AI Automation',
    'Full Stack Developer',
    'Web Developer',
    'Python',
    'Flask',
    'React',
    'MERN Stack',
    'Portfolio',
  ],
  authors: [
    {
      name: 'Abdul Rahman Anas A',
    },
  ],
  creator: 'Abdul Rahman Anas A',
  metadataBase: new URL('https://abdulrahmananasa.github.io'),
  alternates: {
    canonical: './',
  },
  openGraph: {
    title: 'Abdul Rahman Anas A | Full Stack Developer',
    description:
      'Full-stack developer and computer facilitator from Tamil Nadu, India. MERN, Python, Flask, and AI-powered web applications.',
    url: 'https://abdulrahmananasa.github.io/Portfolio/',
    siteName: 'Abdul Rahman Anas A Portfolio',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'Abdul Rahman Anas A | Full Stack Developer',
      },
    ],
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Abdul Rahman Anas A | Full Stack Developer',
    description:
      'Full-stack developer and computer facilitator from Tamil Nadu, India. MERN, Python, Flask, and AI-powered web applications.',
    images: ['/og-image.png'],
  },
  robots: {
    index: true,
    follow: true,
  },
};

