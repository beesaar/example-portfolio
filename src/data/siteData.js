// -----------------------------------------------------------------------
// Central content file. Edit the values here to personalize the site —
// nothing else in the codebase needs to change.
// -----------------------------------------------------------------------

export const profile = {
  name: 'Benson Subash',
  roles: [
    'MCA Student',
    'Web Developer',
    'React Learner',
    'AI Enthusiast',
  ],
  tagline:
    'MCA student at RIT Kottayam building modern web applications with React, JavaScript, and clean UI design.',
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
  { label: 'Academic Projects', value: 4 },
  { label: 'Technologies', value: 12 },
  { label: 'Years of Study', value: 5 },
  { label: 'Certifications', value: 0 },
];

export const about = {
  intro:
    'I completed BCA and am now pursuing MCA at RIT Kottayam, building web applications with React, JavaScript, and responsive design.',
  education:
    'MCA — currently pursuing at RIT Kottayam with coursework in software development, algorithms, databases, and modern web technologies.',
  internship:
    'Completed a software development internship at Kerala Vision, where I worked on React and Node.js development in a production environment.',
  passion:
    'I enjoy solving problems with practical UI solutions and learning new tools that improve software quality.',
  objective:
    'Looking for opportunities to apply my classroom learning to real development work and grow as a software developer.',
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
      'A student project for managing hostel allotments, fee tracking, and student requests using React and Tailwind.',
    tech: ['React', 'Node.js', 'MongoDB', 'Tailwind'],
    image: null,
    github: 'https://github.com/beesaar/hostel-admin',
    demo: 'https://github.com/beesaar/hostel-admin',
  },
  {
    title: 'Study Progress Dashboard',
    description:
      'A practice dashboard built with React to track topics, progress, and study milestones across coursework.',
    tech: ['React', 'Tailwind CSS', 'JavaScript'],
    image: null,
    github: 'https://github.com/beesaar/study-dashboard',
    demo: 'https://github.com/beesaar/study-dashboard',
  },
  {
    title: 'Portfolio Website',
    description:
      'A personal portfolio site that showcases academic projects, skills, and web development learning.',
    tech: ['React', 'Vite', 'Tailwind', 'Framer Motion'],
    image: null,
    github: 'https://github.com/beesaar/portfolio',
    demo: 'https://github.com/beesaar/portfolio',
  },
];

export const experience = [
  {
    type: 'Education',
    title: 'Master of Computer Applications (MCA)',
    org: 'Rajagiri Institute of Technology, Kottayam',
    period: '2025 — 2027',
    description:
      'Currently pursuing MCA with coursework in software development, databases, systems, and modern web technologies.',
  },
  {
    type: 'Internship',
    title: 'Software Development Intern',
    org: 'Kerala Vision',
    period: 'Summer 2026',
    description:
      'Worked on React and Node.js development for production features, collaborating with the Kerala Vision team on real software tasks.',
  },
  {
    type: 'Education',
    title: 'Bachelor of Computer Applications (BCA)',
    org: 'Mahatma Gandhi University',
    period: '2022 — 2025',
    description:
      'Completed BCA with strong foundations in programming, web development, and system design.',
  },
];

export const certifications = [
];
