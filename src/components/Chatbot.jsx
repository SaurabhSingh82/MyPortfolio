import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { MessageCircle, Send, X } from 'lucide-react';

const initialMessages = [
  {
    id: 1,
    text: "Hi there! I'm Saurabh's portfolio assistant. Ask me about his background, skills, projects, education, certifications, internships, or contact details.",
    sender: 'bot',
  },
];

const suggestedPrompts = [
  'About Me',
  'Skills',
  'Projects',
  'Education',
  'Certifications',
  'Training',
  'Resume',
  'Contact',
];

const fallbackReply =
  "I can help with common questions about Saurabh's skills, projects, education, certifications, internships, resume, availability, and contact details.";

const responseRules = [
  {
    keywords: ['pet', 'pet health', 'pet care', 'chatbot'],
    response:
      'The AI-Based Pet Health Assistance System is a full-stack web app for personalized pet care guidance. It uses MongoDB, Express, React, Node.js, and Tailwind, with secure authentication and an AI-powered chatbot experience.',
  },
  {
    keywords: ['nivana', 'mental health', 'gemini', 'mood tracking'],
    response:
      'Nivana is a MERN mental health assistance app with secure authentication, mood tracking, AI-driven self-assessments, wellness tools, JWT-secured APIs, and Gemini API integration for intelligent insights.',
  },
  {
    keywords: ['cars', 'pagani', 'zonda', 'three.js', '3d configurator'],
    response:
      'The Cars project showcases the Pagani Zonda R with cinematic scroll effects, a real-time 3D configurator, and an Awwwards-style interface. It is built with React, Node.js, Tailwind, animation-heavy UI work, and 3D rendering concepts.',
  },
  {
    keywords: ['pdf', 'outline extractor', 'docker', 'json'],
    response:
      'PDF Outline Extractor is a Docker-based PDF intelligence tool that extracts document titles and hierarchical outlines and returns clean, machine-readable JSON output. Its stack includes Python, Docker, Linux, and JSON processing.',
  },
  {
    keywords: ['project', 'projects', 'portfolio work', 'work'],
    response:
      'Saurabh currently highlights 4 main projects: AI-Based Pet Health Assistance System, Nivana, Cars, and PDF Outline Extractor. They cover AI, MERN development, 3D interactive UI, and Docker-based document processing.',
  },
  {
    keywords: ['skill', 'skills', 'stack', 'tech stack', 'technology', 'technologies'],
    response:
      'Saurabh works across Languages, Web Development, and DevOps. His stack includes C++, Java, JavaScript, Python, PHP, React, Tailwind CSS, Node.js, Express, Framer Motion, GSAP, AWS, and Docker.',
  },
  {
    keywords: ['language', 'languages', 'c++', 'java', 'javascript', 'python', 'php'],
    response:
      'His programming languages include C++, Java, JavaScript, Python, and PHP, with JavaScript and Python supporting much of his full-stack and problem-solving work.',
  },
  {
    keywords: ['web development', 'frontend', 'backend', 'react', 'node', 'express', 'tailwind'],
    response:
      'In web development, Saurabh focuses on React, Tailwind CSS, Node.js, and Express. He also uses Framer Motion and GSAP to build polished, interactive frontend experiences.',
  },
  {
    keywords: ['devops', 'aws'],
    response:
      'For DevOps and deployment-oriented work, Saurabh currently showcases AWS and Docker as part of his toolset.',
  },
  {
    keywords: ['education', 'college', 'university', 'cgpa', 'school', 'study'],
    response:
      'Saurabh is pursuing a B.Tech in Computer Science and Engineering at Lovely Professional University, Phagwara, Punjab, with a current CGPA of 7.32. He completed Class 12 at Army Public School with 72% and Class 10 with 87%.',
  },
  {
    keywords: ['certification', 'certifications', 'certificate', 'oracle', 'deloitte', 'cipherschools'],
    response:
      'He has certifications from Oracle, Deloitte, and CipherSchools, including Oracle Foundations Associate, Oracle Generative AI Professional, Deloitte Technology Job Simulation, and Full Stack Web Development from CipherSchools.',
  },
  {
    keywords: ['training', 'internship', 'internships', 'simulation', 'summer internship'],
    response:
      'Saurabh completed Full Stack Web Development internship training at CipherSchools in Jun-Jul 2025, where he built MERN applications and automated web data collection. He also completed a Deloitte Technology Job Simulation focused on software engineering and consulting workflows.',
  },
  {
    keywords: ['about', 'who is saurabh', 'who are you', 'introduce', 'introduction', 'about me'],
    response:
      'Saurabh is a full-stack developer focused on building modern, scalable web experiences. He is especially strong with React, Node.js, and polished UI development, and he is currently open to opportunities.',
  },
  {
    keywords: ['resume', 'cv'],
    response:
      'You can download Saurabh\'s resume from the hero section using the "Download Resume" button.',
  },
  {
    keywords: ['contact', 'email', 'mail', 'reach', 'hire', 'message'],
    response:
      'You can contact Saurabh at saurabhsinghrs8@gmail.com through the contact form or by email directly. He is open to opportunities and usually replies quickly.',
  },
  {
    keywords: ['linkedin', 'github', 'twitter', 'x', 'social'],
    response:
      'You can connect with Saurabh on LinkedIn at linkedin.com/in/saurabh-singh-75b923251, view his GitHub at github.com/SaurabhSingh82, and find him on X at x.com/SAURABHSIN32641.',
  },
  {
    keywords: ['location', 'where', 'based'],
    response:
      'Saurabh is currently associated with Lovely Professional University in Phagwara, Punjab.',
  },
  {
    keywords: ['available', 'availability', 'opportunity', 'opportunities', 'job'],
    response:
      'Yes, Saurabh is open to opportunities. The portfolio contact section and LinkedIn both mention that he is available for new roles and collaborations.',
  },
  {
    keywords: ['hello', 'hi', 'hey'],
    response:
      'Hi! You can ask me about Saurabh\'s projects, technical skills, education, certifications, training, resume, availability, or contact details.',
  },
  {
    keywords: ['thanks', 'thank you'],
    response: "You're welcome! If you want, ask me about a specific project or skill next.",
  },
];

function getBotReply(input) {
  const normalizedInput = input.toLowerCase().trim();
  const matchedRule = responseRules.find((rule) =>
    rule.keywords.some((keyword) => normalizedInput.includes(keyword))
  );

  return matchedRule?.response ?? fallbackReply;
}

export function Chatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState(initialMessages);
  const [inputValue, setInputValue] = useState('');
  const messageIdRef = useRef(initialMessages.length + 1);
  const messagesEndRef = useRef(null);
  const timeoutIdsRef = useRef([]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isOpen]);

  useEffect(() => {
    return () => {
      timeoutIdsRef.current.forEach((timeoutId) => window.clearTimeout(timeoutId));
    };
  }, []);

  const queueBotReply = (userMessage) => {
    const reply = getBotReply(userMessage);

    const timeoutId = window.setTimeout(() => {
      setMessages((currentMessages) => [
        ...currentMessages,
        { id: messageIdRef.current++, text: reply, sender: 'bot' },
      ]);
      timeoutIdsRef.current = timeoutIdsRef.current.filter((id) => id !== timeoutId);
    }, 700);

    timeoutIdsRef.current.push(timeoutId);
  };

  const sendMessage = (text) => {
    const trimmedMessage = text.trim();

    if (!trimmedMessage) {
      return;
    }

    setMessages((currentMessages) => [
      ...currentMessages,
      { id: messageIdRef.current++, text: trimmedMessage, sender: 'user' },
    ]);
    setInputValue('');
    setIsOpen(true);
    queueBotReply(trimmedMessage);
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    sendMessage(inputValue);
  };

  return (
    <div className="pointer-events-none fixed inset-0 z-[70]">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.9 }}
            transition={{ type: 'spring', stiffness: 260, damping: 24 }}
            className="pointer-events-auto absolute bottom-24 right-6 w-80 overflow-hidden rounded-3xl border border-gray-200 bg-white shadow-xl dark:border-white/10 dark:bg-[#13131d] dark:shadow-2xl sm:w-96"
          >
            <div className="bg-gradient-to-r from-indigo-600 to-teal-500 px-5 py-4 text-white dark:from-cyan-600 dark:to-purple-600">
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-full bg-white/20 text-sm font-semibold tracking-wide">
                    SS
                  </div>
                  <div>
                    <h3 className="text-sm font-semibold">Saurabh Assistant</h3>
                    <div className="mt-1 flex items-center gap-2 text-[11px] font-medium tracking-[0.2em] text-white/80">
                      <span className="h-2 w-2 rounded-full bg-green-400 animate-pulse" />
                      ONLINE
                    </div>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => setIsOpen(false)}
                  className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 transition-colors hover:bg-white/20"
                  aria-label="Close chatbot"
                >
                  <X size={18} />
                </button>
              </div>
            </div>

            <div className="h-80 overflow-y-auto p-4">
              <div className="flex flex-col gap-4">
                {messages.map((message, index) => {
                  const isBot = message.sender === 'bot';
                  const showPrompts = isBot && index === 0;

                  return (
                    <div
                      key={message.id}
                      className={`flex ${isBot ? 'justify-start' : 'justify-end'}`}
                    >
                      <div className={`max-w-[85%] ${isBot ? '' : 'items-end'} flex flex-col gap-3`}>
                        <motion.div
                          initial={{ opacity: 0, y: 8 }}
                          animate={{ opacity: 1, y: 0 }}
                          className={`rounded-2xl px-4 py-3 text-sm leading-relaxed shadow-sm ${
                            isBot
                              ? 'bg-gray-100 text-gray-800 dark:bg-white/10 dark:text-white'
                              : 'bg-indigo-600 text-white dark:bg-cyan-600'
                          } whitespace-pre-line`}
                        >
                          {message.text}
                        </motion.div>

                        {showPrompts && (
                          <div className="flex flex-wrap gap-2">
                            {suggestedPrompts.map((prompt) => (
                              <button
                                key={prompt}
                                type="button"
                                onClick={() => sendMessage(prompt)}
                                className="rounded-full border border-indigo-600 px-3 py-1.5 text-xs font-medium text-indigo-600 transition-all hover:bg-indigo-600 hover:text-white dark:border-white/20 dark:text-gray-300 dark:hover:border-cyan-400 dark:hover:bg-cyan-500/10 dark:hover:text-cyan-300"
                              >
                                {prompt}
                              </button>
                            ))}
                          </div>
                        )}
                      </div>
                    </div>
                  );
                })}
                <div ref={messagesEndRef} />
              </div>
            </div>

            <div className="border-t border-gray-200 bg-white p-4 dark:border-white/10 dark:bg-[#13131d]">
              <form onSubmit={handleSubmit} className="flex items-center gap-3">
                <input
                  type="text"
                  value={inputValue}
                  onChange={(event) => setInputValue(event.target.value)}
                  placeholder="Ask me about Saurabh..."
                  className="min-w-0 flex-1 rounded-2xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 dark:border-white/10 dark:bg-[#0a0a0f] dark:text-white dark:focus:border-cyan-500 dark:focus:ring-cyan-500/20"
                />
                <motion.button
                  whileHover={{ scale: 1.06 }}
                  whileTap={{ scale: 0.94 }}
                  type="submit"
                  className="flex h-11 w-11 items-center justify-center rounded-full bg-indigo-600 text-white shadow-lg transition-colors hover:bg-indigo-500 dark:bg-purple-600 dark:hover:bg-purple-500"
                  aria-label="Send message"
                >
                  <Send size={18} />
                </motion.button>
              </form>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="pointer-events-auto absolute bottom-6 right-6">
        <motion.button
          type="button"
          whileHover={{ scale: 1.06 }}
          whileTap={{ scale: 0.94 }}
          onClick={() => setIsOpen((currentValue) => !currentValue)}
          className="flex h-14 w-14 items-center justify-center rounded-full bg-indigo-600 text-white shadow-[0_16px_40px_rgba(79,70,229,0.32)] transition-all hover:bg-indigo-500 dark:bg-gradient-to-r dark:from-cyan-500 dark:to-purple-500 dark:shadow-[0_18px_45px_rgba(139,92,246,0.35)]"
          aria-label={isOpen ? 'Close chatbot' : 'Open chatbot'}
        >
          <AnimatePresence mode="wait" initial={false}>
            <motion.span
              key={isOpen ? 'close' : 'open'}
              initial={{ opacity: 0, rotate: -90, scale: 0.7 }}
              animate={{ opacity: 1, rotate: 0, scale: 1 }}
              exit={{ opacity: 0, rotate: 90, scale: 0.7 }}
              transition={{ duration: 0.2 }}
              className="flex items-center justify-center"
            >
              {isOpen ? <X size={22} /> : <MessageCircle size={22} />}
            </motion.span>
          </AnimatePresence>
        </motion.button>
      </div>
    </div>
  );
}
