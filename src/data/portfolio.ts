export type Project = {
  id: string;
  number: string;
  title: string;
  tagline: string;
  description: string;
  technologies: string[];
  contribution: string;
  image: string; // path under /public or a URL; use placeholder if not available
  githubUrl: string; // use '#' as placeholder until provided
  liveUrl: string; // use '#' as placeholder until provided
  status: 'completed' | 'in-progress' | 'concept';
};

export type Skill = {
  name: string;
  description: string;
};

export type SkillGroup = {
  id: string;
  label: string;
  icon: 'code' | 'web' | 'data' | 'tools';
  skills: Skill[];
};

export type Certification = {
  id: string;
  title: string;
  issuer: string;
  platform: string;
  description: string;
  credentialUrl: string; // '#' placeholder if none
  image: string; // placeholder path
};

export type JourneyItem = {
  id: string;
  stage: string;
  title: string;
  description: string;
};

export const personal = {
  name: 'Mohamad Seliya',
  firstName: 'Mohamad',
  lastName: 'Seliya',
  tagline: 'Engineering ideas into experiences.',
  subtitle: 'CSE | Data Science',
  role: 'Creative Technologist | Computer Science Student | Future Data Scientist',
  education: 'BTech Computer Science and Data Science',
  college: 'DJ Sanghvi College of Engineering, Mumbai',
  location: 'Mumbai, India',
  email: 'mohamadseliya29@gmail.com',
  linkedin: 'https://www.linkedin.com/in/mohamad-seliya-25aa9a406',
  // TODO: Replace with your actual GitHub profile URL
  github: 'https://github.com/',
  // Place your resume PDF at /public/resume.pdf to enable the download button
  resumeUrl: '/resume.pdf',
  bio: [
    "I'm a first-year Computer Science and Data Science student at DJ Sanghvi College of Engineering, Mumbai. I'm drawn to the space where logic meets creativity — where clean code can become something people actually feel.",
    "My interests span programming, software development, artificial intelligence, and data science. I'm at the beginning of my journey, building real projects, learning deeply, and shaping the kind of technologist I want to become.",
  ],
  interests: [
    'Programming',
    'Software Development',
    'Artificial Intelligence',
    'Data Science',
    'Creative Web Development',
  ],
};

export const skillGroups: SkillGroup[] = [
  {
    id: 'programming',
    label: 'Programming',
    icon: 'code',
    skills: [
      {
        name: 'C',
        description:
          'Learning the fundamentals of programming through C — memory, logic, and the building blocks that make everything else make sense.',
      },
    ],
  },
  {
    id: 'web',
    label: 'Web Development',
    icon: 'web',
    skills: [
      {
        name: 'HTML',
        description:
          'Structuring the web with semantic, accessible markup that gives every page a solid foundation.',
      },
      {
        name: 'CSS',
        description:
          'Bringing interfaces to life with layout, typography, color, and responsive design.',
      },
      {
        name: 'JavaScript',
        description:
          'Adding interactivity and logic to the web — turning static pages into living experiences.',
      },
    ],
  },
  {
    id: 'data',
    label: 'Data Science & AI',
    icon: 'data',
    skills: [
      {
        name: 'Data Science Fundamentals',
        description:
          'Exploring how data can be collected, understood, and used to drive meaningful decisions.',
      },
      {
        name: 'AI Fundamentals',
        description:
          'Building a foundational understanding of how artificial intelligence works and where it can be applied.',
      },
    ],
  },
  {
    id: 'tools',
    label: 'Tools',
    icon: 'tools',
    skills: [
      {
        name: 'VS Code',
        description: 'My primary editor for writing, debugging, and shaping code every day.',
      },
      {
        name: 'Git',
        description: 'Version control for tracking changes and building with confidence.',
      },
      {
        name: 'GitHub',
        description: 'Where I host projects, learn from others, and share what I build.',
      },
    ],
  },
];

export const projects: Project[] = [
  {
    id: 'todo-app',
    number: '01',
    title: 'To-Do Application',
    tagline: 'A clean, focused task manager built for everyday clarity.',
    description:
      'A to-do application designed to make task management simple and satisfying. Built as a hands-on project to practice core web development concepts — from structuring the interface to handling user interactions.',
    technologies: ['HTML', 'CSS', 'JavaScript'],
    contribution:
      'Designed and built the application end-to-end, focusing on a clear interface and smooth user interactions.',
    // TODO: Replace with a real screenshot (e.g. '/projects/todo.png')
    image: '/projects/placeholder-todo.svg',
    githubUrl: '#', // TODO: Add GitHub repository URL
    liveUrl: '#', // TODO: Add live demo URL
    status: 'completed',
  },
  {
    id: 'pizza-website',
    number: '02',
    title: 'Pizza Website',
    tagline: 'A deliciously bold landing page for a pizza brand.',
    description:
      'A visually engaging pizza website built to explore layout, styling, and brand-driven web design. The project focused on creating an appetizing, user-friendly experience with strong visual hierarchy.',
    technologies: ['HTML', 'CSS', 'JavaScript'],
    contribution:
      'Designed and developed the website, crafting the layout, visual style, and interactive elements.',
    // TODO: Replace with a real screenshot (e.g. '/projects/pizza.png')
    image: '/projects/placeholder-pizza.svg',
    githubUrl: '#', // TODO: Add GitHub repository URL
    liveUrl: '#', // TODO: Add live demo URL
    status: 'completed',
  },
  {
    id: 'future-ai-ds',
    number: '03',
    title: 'AI / Data Science Projects',
    tagline: 'The next chapter — where curiosity meets data.',
    description:
      'Upcoming projects exploring artificial intelligence and data science. This space is reserved for future work as I continue learning and building in the AI/DS domain.',
    technologies: ['Python', 'AI', 'Data Science'],
    contribution: 'Currently exploring ideas and building foundational skills.',
    image: '/projects/placeholder-future.svg',
    githubUrl: '#',
    liveUrl: '#',
    status: 'concept',
  },
];

export const certifications: Certification[] = [
  {
    id: 'ibm-ai-foundations',
    title: 'AI Foundations: How Artificial Intelligence Works',
    issuer: 'IBM',
    platform: 'Coursera',
    description:
      'An introductory certification covering the foundations of artificial intelligence — how AI works, its key concepts, and its real-world applications.',
    credentialUrl: '#', // TODO: Add credential URL if available
    image: '/projects/placeholder-cert.svg',
  },
];

export const journey: JourneyItem[] = [
  {
    id: 'beginning',
    stage: '01',
    title: 'The Beginning',
    description:
      'Started my computer science journey at DJ Sanghvi College of Engineering, stepping into a world of logic, systems, and endless possibility.',
  },
  {
    id: 'learning',
    stage: '02',
    title: 'Learning the Craft',
    description:
      'Exploring programming and web development — learning how ideas become code, and how code becomes something real.',
  },
  {
    id: 'building',
    stage: '03',
    title: 'Building Real Things',
    description:
      'Creating personal projects like a to-do application and a pizza website, turning lessons into hands-on experience.',
  },
  {
    id: 'exploring',
    stage: '04',
    title: 'Exploring AI & Data Science',
    description:
      'Diving into artificial intelligence and data science, building a foundation for the future I want to create.',
  },
  {
    id: 'future',
    stage: '05',
    title: 'What Comes Next',
    description:
      'Aiming to build meaningful digital products — at the intersection of creativity, engineering, and intelligence.',
  },
];

export const navLinks = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Journey', href: '#journey' },
  { label: 'Contact', href: '#contact' },
];
