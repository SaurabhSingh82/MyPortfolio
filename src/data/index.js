export const experienceData = [
  {
    id: 1,
    title: 'Senior Full-Stack Engineer',
    company: 'TechCorp Inc.',
    location: 'San Francisco, CA',
    period: '2022 - Present',
    achievements: [
      'Led development of microservices using Node.js and React, improving system scalability by 40%.',
      'Architected real-time collaboration features matching over 100k concurrent users.',
      'Mentored junior developers and established CI/CD best practices.',
    ],
    technologies: ['React', 'Node.js', 'PostgreSQL', 'Docker', 'AWS'],
  },
  {
    id: 2,
    title: 'Frontend Engineer',
    company: 'WebSolutions LLC',
    location: 'New York, NY',
    period: '2019 - 2022',
    achievements: [
      'Spearheaded the migration of legacy Angular app to modern React architecture.',
      'Implemented design system from scratch resulting in 30% faster UI rollout.',
      'Optimized core web vitals, achieving a Lighthouse score of 98+ across all pages.',
    ],
    technologies: ['React', 'TypeScript', 'Tailwind CSS', 'Redux'],
  },
  {
    id: 3,
    title: 'Web Developer',
    company: 'Digital Creative Agency',
    location: 'Remote',
    period: '2017 - 2019',
    achievements: [
      'Developed pixel-perfect responsive websites for various high-profile clients.',
      'Integrated CMS platforms and third-party APIs seamlessy.',
      'Reduced average page load time by 2.5 seconds through asset optimization.',
    ],
    technologies: ['JavaScript', 'HTML5', 'CSS3', 'WordPress'],
  },
];

export const projectsData = [
  {
    id: 1,
    title: 'AI-Powered Task Manager',
    description: 'A modern productivity app leveraging AI to prioritize daily routines and manage complex workflows effortlessly.',
    image: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=2070&auto=format&fit=crop',
    tags: ['React', 'Node.js', 'OpenAI API'],
    liveUrl: '#',
    sourceUrl: '#',
  },
  {
    id: 2,
    title: 'E-commerce Dashboard',
    description: 'Real-time analytics dashboard for store owners to track sales, inventory, and customer behavior with interactive charts.',
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=2070&auto=format&fit=crop',
    tags: ['React', 'Tailwind CSS', 'Recharts'],
    liveUrl: '#',
    sourceUrl: '#',
  },
  {
    id: 3,
    title: 'DevChat Platform',
    description: 'Real-time messaging application for developers featuring code snippet sharing, syntax highlighting, and customizable rooms.',
    image: 'https://images.unsplash.com/photo-1618401471353-b98a5414bd74?q=80&w=2000&auto=format&fit=crop',
    tags: ['React', 'Firebase', 'Socket.io'],
    liveUrl: '#',
    sourceUrl: '#',
  },
];

export const skillsData = [
  // Languages
  { name: 'C++', category: 'Languages', iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/cplusplus/cplusplus-original.svg' },
  { name: 'Java', category: 'Languages', iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/java/java-original.svg' },
  { name: 'JavaScript', category: 'Languages', iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/javascript/javascript-original.svg' },
  { name: 'Python', category: 'Languages', iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/python/python-original.svg' },
  { name: 'PHP', category: 'Languages', iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/php/php-original.svg' },

  // Web Development
  { name: 'HTML & CSS', category: 'Web Development', iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/html5/html5-original.svg' },
  { name: 'React', category: 'Web Development', iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/react/react-original.svg' },
  { name: 'Tailwind CSS', category: 'Web Development', iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/tailwindcss/tailwindcss-original.svg' },
  { name: 'Node.js', category: 'Web Development', iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nodejs/nodejs-original.svg' },
  { name: 'Express', category: 'Web Development', iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/express/express-original.svg' },
  { name: 'Framer Motion', category: 'Web Development', iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/framermotion/framermotion-original.svg' },
  { name: 'GSAP', category: 'Web Development', iconUrl: 'https://cdn.simpleicons.org/greensock/88CE02' },

  // DevOps
  { name: 'AWS', category: 'DevOps', iconUrl: 'https://cdn.simpleicons.org/amazonaws/FF9900', fallbackIconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/amazonwebservices/amazonwebservices-original.svg' },
  { name: 'Docker', category: 'DevOps', iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/docker/docker-original.svg' },
];

export const testimonialsData = [
  {
    id: 1,
    quote: 'Alex is an exceptional developer who consistently delivers high-quality code. Their ability to solve complex problems elegantly is truly impressive.',
    name: 'Sarah Johnson',
    role: 'CTO',
    company: 'TechCorp Inc.',
  },
  {
    id: 2,
    quote: 'Working with this engineer was a game-changer for our project. They brought deep technical expertise and a keen eye for design that elevated our product.',
    name: 'Michael Chen',
    role: 'Product Manager',
    company: 'WebSolutions LLC',
  },
  {
    id: 3,
    quote: 'A rare mix of strong engineering skills and product intuition. They not only build what is requested but always suggest improvements along the way.',
    name: 'Emily Davis',
    role: 'Lead Designer',
    company: 'Creative Agency',
  },
];
