// -----------------------------------------------------------------------
// Central content file. Edit the values here to personalize the site —
// nothing else in the codebase needs to change.
// -----------------------------------------------------------------------

export const profile = {
  name: 'Benson Subash',
  roles: [
    'Full Stack Developer',
    'React Developer',
    'AI Enthusiast',
    'UI/UX Designer',
    'Software Engineer',
  ],
  tagline:
    'I build fast, thoughtful products at the intersection of engineering and design — from idea to production.',
  location: 'Ernakulam, Kerala, India',
  email: 'bensonsubash@gmail.com',
  phone: '+91 7025088315',
  resumeUrl: '/resume.pdf',
  social: {
    github: 'https://github.com/beesaar',
    linkedin: 'https://linkedin.com/in/beesaar',
    instagram: 'https://instagram.com/bees.aar',
  },
};

export const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Experience', href: '#experience' },
  { label: 'Resume', href: '#resume' },
  { label: 'Contact', href: '#contact' },
];

export const stats = [
  { label: 'Projects Shipped', value: 24 },
  { label: 'Technologies', value: 18 },
  { label: 'Years Experience', value: 3 },
  { label: 'Certifications', value: 9 },
];

export const about = {
  intro:
    "I'm a full stack developer who enjoys turning ambiguous problems into clean, usable software. I care as much about how an interface feels as how the system underneath performs.",
  education:
    'BCA — building a strong foundation in data structures, systems design, and frontend development.',
  internship:
    'Contributed to production React and Node codebases, shipping features end-to-end and collaborating closely with design.',
  passion:
    'I have a passion for creating intuitive user experiences and solving complex problems with elegant solutions.',
  objective:
    'Looking to join a team that ships thoughtful, high-craft products — and to keep getting better at both engineering and design along the way.',
};

export const skills = [
  {
    category: 'Frontend',
    items: [
      { name: 'React', level: 92 },
      { name: 'Tailwind CSS', level: 90 },
      { name: 'Next.js', level: 80 },
      { name: 'Framer Motion', level: 78 },
    ],
  },
  {
    category: 'Backend',
    items: [
      { name: 'Node.js', level: 85 },
      { name: 'Express', level: 72 },
      { name: 'REST APIs', level: 60 },
      { name: 'GraphQL', level: 30 },
    ],
  },
  {
    category: 'Database',
    items: [
      { name: 'MongoDB', level: 64 },
      { name: 'PostgreSQL', level: 56 },
      { name: 'Redis', level: 30 },
    ],
  },
  {
    category: 'Languages',
    items: [
      { name: 'JavaScript', level: 90 },
      { name: 'TypeScript', level: 50 },
      { name: 'Python', level: 74 },
      { name: 'C++', level: 65 },
    ],
  },
  {
    category: 'AI / ML',
    items: [
      { name: 'LLM Integration', level: 40 },
      { name: 'Prompt Engineering', level: 30 },
      { name: 'scikit-learn', level: 10 },
    ],
  },
  {
    category: 'Tools',
    items: [
      { name: 'Git & GitHub', level: 90 },
      { name: 'Docker', level: 68 },
      { name: 'Figma', level: 75 },
      { name: 'Vite', level: 85 },
    ],
  },
];

export const projects = [
  {
    title: 'Hostel Administration System',
    description:
      'A full lifecycle platform for managing hostel allotments, fee tracking, and complaint resolution for students and wardens.',
    tech: ['React', 'Node.js', 'MongoDB', 'Tailwind'],
    image: null,
    github: 'https://github.com/yourname/hostel-admin',
    demo: 'https://hostel-admin.demo.dev',
  },
  {
    title: 'AI Mock API Generator',
    description:
      'Generates realistic mock REST APIs from a plain-language schema description, powered by an LLM backend.',
    tech: ['React', 'Express', 'OpenAI API', 'Zod'],
    image: null,
    github: 'https://github.com/yourname/ai-mock-api',
    demo: 'https://ai-mock-api.demo.dev',
  },
  {
    title: 'Travel Community Platform',
    description:
      'A social platform for travelers to plan trips together, share itineraries, and discover community-vetted stays.',
    tech: ['Next.js', 'PostgreSQL', 'Prisma', 'Framer Motion'],
    image: null,
    github: 'https://github.com/yourname/travel-community',
    demo: 'https://travel-community.demo.dev',
  },
  {
    title: 'Portfolio Website',
    description:
      'This site — a cinematic, motion-forward portfolio built with React, Tailwind, and Framer Motion.',
    tech: ['React', 'Vite', 'Tailwind', 'Framer Motion'],
    image: null,
    github: 'https://github.com/yourname/portfolio',
    demo: 'https://yourname.dev',
  },
];

export const experience = [
  {
    type: 'Education',
    title: 'BCA',
    org: 'Mahatma Gandhi University',
    period: '2022 — 2025',
    description: 'Coursework in data structures, systems design, databases, and machine learning.',
  },
  {
    type: 'Internship',
    title: 'Software Engineering Intern',
    org: 'Kerala Vision',
    period: 'Summer 2026',
    description: 'Built and shipped React features for a production dashboard.',
  },
  {
    type: 'Freelance',
    title: 'Freelance Full Stack Developer',
    org: 'Self-employed',
    period: '2026 — Present',
    description: 'Delivered full stack web apps for small businesses, from design through deployment.',
  },
];

export const certifications = [
];
