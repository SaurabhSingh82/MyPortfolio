import React from 'react';
import { motion } from 'motion/react';
import { SectionHeader } from './SectionHeader';
import { Briefcase, MapPin, Code2, Heart } from 'lucide-react';

export function About() {
  const highlightCards = [
    { icon: Briefcase, label: 'Experience', value: '1 Year' },
    { icon: MapPin, label: 'Location', value: 'LPU, Punjab' },
    { icon: Code2, label: 'Stack', value: 'React & Node.js' },
    { icon: Heart, label: 'Role', value: 'Frontend/Full-Stack' }
  ];

  return (
    <section id="about" className="py-24 px-6 relative">
      <div className="max-w-6xl mx-auto">
        <SectionHeader 
          title="About Me" 
          subtitle="Get to know me better, my background, and what drives me as a software engineer."
          badge="Introduction"
        />

        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left - Text content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-6 relative"
          >
            {/* Cyan Left Accent */}
            <div className="absolute -left-6 top-0 bottom-0 w-1 bg-gradient-to-b from-indigo-500 dark:from-cyan-500 rounded-full hidden md:block"></div>

            <p className="text-slate-600 dark:text-gray-300 text-lg leading-relaxed content-start md:pl-0">
              Hello! I'm a passionate Full-Stack Engineer who loves to build things for the web. My journey started back in college when I decided to try editing custom Tumblr themes, which turned into a deep passion for web development.
            </p>
            <p className="text-slate-600 dark:text-gray-300 text-lg leading-relaxed">
              Fast-forward to today, and I've had the privilege of working at a creative agency, a fast-growing startup, and a massive corporation. My main focus these days is building accessible, inclusive products and digital experiences for a variety of clients.
            </p>
            <p className="text-slate-600 dark:text-gray-300 text-lg leading-relaxed">
              I specialize in <span className="text-indigo-600 dark:text-cyan-400 font-medium">React</span> ecosystem, crafting scalable frontend architectures while staying involved in backend development processes using <span className="text-teal-500 dark:text-purple-400 font-medium">Node.js</span> and modern databases.
            </p>
          </motion.div>

          {/* Right - Highlight Cards */}
          <div className="grid grid-cols-2 gap-4">
            {highlightCards.map((card, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ y: -4 }}
                className="glass rounded-2xl p-6 hover:border-indigo-500/30 dark:hover:border-cyan-500/30 transition-all flex flex-col items-center text-center gap-3 group"
              >
                <div className="p-3 bg-indigo-500/10 rounded-xl text-indigo-600 group-hover:scale-110 group-hover:bg-indigo-500/20 dark:bg-cyan-500/10 dark:text-cyan-400 dark:group-hover:bg-cyan-500/20 transition-all">
                  <card.icon size={24} />
                </div>
                <div>
                  <h4 className="text-slate-500 dark:text-gray-400 text-sm mb-1">{card.label}</h4>
                  <p className="text-slate-900 dark:text-white font-medium">{card.value}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
