import React from 'react';
import { SectionHeader } from './SectionHeader';
import { EducationCard } from './EducationCard';

const educationData = [
  {
    title: 'Bachelor of Technology - Computer Science and Engineering',
    institution: 'Lovely Professional University',
    location: 'Phagwara, Punjab',
    period: 'Aug 2023 - Present',
    details: [
      'Current CGPA: 7.32'
    ],
    tags: ['B.Tech', 'CSE']
  },
  {
    title: 'Intermediate (12th Grade)',
    institution: 'Army Public School',
    location: 'Prayagraj, Uttar Pradesh',
    period: 'Mar 2020 - Mar 2022',
    details: [
      'Percentage: 72%'
    ],
    tags: ['Class 12']
  },
  {
    title: 'Matriculation (10th Grade)',
    institution: 'Army Public School',
    location: 'Prayagraj, Uttar Pradesh',
    period: 'Apr 2019 - Mar 2020',
    details: [
      'Percentage: 87%'
    ],
    tags: ['Class 10']
  }
];

export function Education() {
  return (
    <section id="education" className="py-24 px-6 bg-slate-900/[0.03] dark:bg-white/[0.02]">
      <div className="max-w-5xl mx-auto">
        <SectionHeader 
          title="My Education" 
          subtitle="My academic background and qualifications."
          badge="Education"
        />

        <div className="max-w-4xl mx-auto mt-16">
          <div className="flex flex-col gap-12 md:gap-0">
            {educationData.map((edu, index) => (
              <EducationCard 
                key={index} 
                education={edu} 
                index={index} 
                isLast={index === educationData.length - 1}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
