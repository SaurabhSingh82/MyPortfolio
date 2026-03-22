import React from 'react';
import { SectionHeader } from './SectionHeader';
import { ProjectCard } from './ProjectCard';

const projectsData = [
  {
    title: 'AI-Based Pet Health Assistance System',
    description:
      'A full-stack web application providing personalized pet care guidance through an AI-powered chatbot. Features secure authentication and a responsive UI.',
    image: '/projects/AIPet.png',
    tags: ['MongoDB', 'Express', 'React', 'Node.js', 'Tailwind'],
    liveUrl: 'https://ai-based-pet-health-assistance-system-1-sj7t.onrender.com/',
    sourceUrl: 'https://github.com/SaurabhSingh82/AI-BASED_PET_HEALTH_ASSISTANCE_SYSTEM',
  },
  {
    title: 'Nivana',
    description:
      'Developed Nivana, a full-stack MERN-based mental health assistance application featuring secure authentication, mood tracking, AI-driven self-assessments, and wellness tools. Designed robust JWT-secured APIs and integrated the Gemini API to deliver intelligent, reliable user insights',
    image: '/projects/Nivana.png',
    tags: ['React', 'Express', 'MongoDB','Node.js','Tailwind'],
    liveUrl: 'https://nivana.vercel.app/',
    sourceUrl: 'https://github.com/SaurabhSingh82/Nivana',
  },
  {
    title: 'Cars',
    description:
      'Developed a full-stack web application showcasing the Pagani Zonda R, featuring cinematic scroll animations, a real-time 3D configurator, and a modern Awwwards-style UI. Built with React, Three.js, and Node.js, with MongoDB integration and email functionality.',
    image: '/projects/cars.png',
    tags: ['React','Whisk','Node.js','Tailwind','framer-motion','Typescript'],
    liveUrl: 'https://pagani-practice-ai.vercel.app/',
    sourceUrl: 'https://github.com/SaurabhSingh82/pagani-practice-AI',
  },
    {
    title: 'PDF Outline Extractor',
    description:
      'A PDF intelligence tool deployed with Docker that extracts document titles and hierarchical outlines to generate clean, machine-readable JSON outputs.',
    image: '/projects/pdf.png',
    tags: ['Python', 'Docker', 'Linux', 'JSON'],
    sourceUrl: 'https://github.com/SaurabhSingh82/connecting-the-dots',
  }
];

export function Projects() {
  return (
    <section id="projects" className="py-24 px-6 relative">
      <div className="max-w-6xl mx-auto">
        <SectionHeader 
          title="Featured Projects" 
          subtitle="A selection of my recent work showcasing my expertise in building scalable, production-ready applications."
          badge="Portfolio"
        />

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mt-12">
          {projectsData.map((project, index) => (
            <ProjectCard 
              key={project.title} 
              project={project} 
              index={index} 
            />
          ))}
        </div>
      </div>
    </section>
  );
}
