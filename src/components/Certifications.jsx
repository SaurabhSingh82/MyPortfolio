import React from 'react';
import { CertificationCard } from './CertificationCard';
import { SectionHeader } from './SectionHeader';

const certificationsData = [
  {
    title: 'Foundations Associate',
    issuer: 'Oracle',
    date: 'Sep 2025',
    image: '/certificates/oracle-foundation.png',
    tags: ['Cloud Platform', 'Infrastructure'],
    linkUrl: 'https://drive.google.com/file/d/1M_U62BgQAMZFkuSx1Lqg5rHtsOwwMLH_/view?usp=drive_link',
  },
  {
    title: 'Generative AI Professional',
    issuer: 'Oracle',
    date: 'Sep 2025',
    image: '/certificates/oracle-genai.png',
    tags: ['Artificial Intelligence', 'LLMs'],
    linkUrl: 'https://drive.google.com/file/d/1hg8HqCrrSsHoXATJ4NwQC64KLZBh2nPd/view?usp=drive_link',
  },
  {
    title: 'Technology Job Simulation',
    issuer: 'Deloitte',
    date: 'Jun 2025',
    image: '/certificates/deloitte-simulation.png',
    tags: ['Software Architecture', 'Consulting'],
    linkUrl: 'https://drive.google.com/file/d/19lH54JXqTfQLA2fWxiFz7x9c8Ip9pWv8/view?usp=drive_link',
  },
  {
    title: 'Full Stack Web Development',
    issuer: 'CipherSchools',
    date: 'Jun 2025',
    image: '/certificates/cipherschools-mern.png',
    tags: ['MERN Stack', 'Frontend UI', 'Backend APIs'],
    linkUrl: 'https://www.cipherschools.com/certificate/preview?id=688db4abcec61f8eee565d67',
  },
];

export function Certifications() {
  return (
    <section id="certifications" className="py-24 px-6 relative">
      <div className="max-w-6xl mx-auto">
        <SectionHeader
          title="Certifications"
          subtitle="Credentials and professional programs that reflect my continued learning across cloud, AI, and full-stack development."
          badge="Certifications"
        />

        <div className="grid md:grid-cols-2 gap-8 mt-12">
          {certificationsData.map((certification, index) => (
            <CertificationCard
              key={`${certification.title}-${certification.issuer}`}
              certification={certification}
              index={index}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
