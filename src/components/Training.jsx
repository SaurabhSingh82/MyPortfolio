import React from 'react';
import { SectionHeader } from './SectionHeader';
import { TrainingCard } from './TrainingCard';

const trainingData = [
  {
    title: 'Full Stack Web Development (Summer Internship Training)',
    organization: 'CipherSchools',
    period: 'Jun 2025 - Jul 2025',
    details: [
      'Completed hands-on training in the MERN stack, focusing on building scalable full-stack web applications.',
      'Curated Flipkart and Zomato-style clone applications to apply end-to-end concepts including frontend UI, backend APIs, and database integration.',
      'Automated web data collection, reducing repetitive tasks by up to 60%.'
    ],
    tags: ['MongoDB', 'Express', 'React', 'Node.js']
  },
  {
    title: 'Technology Job Simulation',
    organization: 'Deloitte',
    period: '2024',
    details: [
      'Completed a comprehensive job simulation focusing on software engineering and technology consulting workflows.',
      'Analyzed technical requirements to propose scalable infrastructure and system architecture solutions.',
      'Developed and optimized code to address client-specific business challenges and streamline processes.'
    ],
    tags: ['Software Architecture', 'Problem Solving', 'Consulting']
  }
];

export function Training() {
  return (
    <section id="training" className="py-24 px-6 bg-slate-900/[0.03] dark:bg-white/[0.02]">
      <div className="max-w-5xl mx-auto">
        <SectionHeader 
          title="Training & Internships" 
          subtitle="My professional training, job simulations, and internship experiences."
          badge="Training"
        />

        <div className="max-w-4xl mx-auto mt-16">
          <div className="flex flex-col gap-12 md:gap-0">
            {trainingData.map((training, index) => (
              <TrainingCard 
                key={index} 
                training={training} 
                index={index} 
                isLast={index === trainingData.length - 1}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
