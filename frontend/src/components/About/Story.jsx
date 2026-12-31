import React from 'react';
import { motion } from 'framer-motion';
import { FaCalendarAlt, FaSeedling, FaUniversity, FaRocket, FaGlobe } from 'react-icons/fa';

const Story = () => {
  const timeline = [
    {
      date: 'March 23, 2025',
      title: 'The Idea Sparks on Pakistan Day',
      description: 'On Pakistan Day, a bold vision was conceived — to unite the dreamers, builders, and disruptors of Pakistan under one self-sustaining platform: DNA Youth Club.',
      icon: <FaCalendarAlt />,
    },
    {
      date: 'March 2025',
      title: 'First Assembly at Punjab University',
      description: 'We hosted our first foundational session with passionate students — united by the belief that action and skills surpass theoretical degrees.',
      icon: <FaSeedling />,
    },
    {
      date: 'April 2025',
      title: 'GCUF Launch – The Pioneer 47',
      description: 'At Government College University Faisalabad (GCUF), 47 founding members joined hands — young, courageous, and determined to create real ventures.',
      icon: <FaUniversity />,
    },
    {
      date: 'Present Day',
      title: 'From 1 Dreamer to 1,000+ Nationwide',
      description: 'Through disciplined execution and real community impact, over 1,000+ active students from 50+ Pakistani cities now power the DNA ecosystem.',
      icon: <FaRocket />,
    },
    {
      date: 'The Horizon',
      title: '100 Million DNAnians InshaAllah',
      description: 'We aim to empower 100+ million youth globally through scalable digital platforms, physical House of Wisdom campuses, and 100+ youth-led industries.',
      icon: <FaGlobe />,
    }
  ];

  const achievements = [
    { number: '1,000+', label: 'Active Members', icon: '👥' },
    { number: '50+', label: 'Cities Covered', icon: '🏙️' },
    { number: '85+', label: 'Focus Industries', icon: '🏢' },
    { number: '25+', label: 'Live Projects', icon: '🚀' },
    { number: '1,000+', label: 'Practical Courses', icon: '📚' },
    { number: '24/7', label: 'Peer Network', icon: '⚡' }
  ];

  return (
    <section className="section-padding bg-[#021a12] relative overflow-hidden border-b border-emerald-500/20">
      {/* Background ambient picture & lighting */}
      <div 
        className="absolute inset-0 bg-cover bg-center opacity-50 scale-105 pointer-events-none"
        style={{ backgroundImage: 'url(/images/coverage.jpeg)' }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-[#021a12]/85 via-[#01140e]/80 to-[#021a12] pointer-events-none"></div>
      <div className="absolute top-1/2 left-0 -translate-y-1/2 w-96 h-96 bg-emerald-500/15 rounded-full blur-3xl pointer-events-none"></div>

      <div className="container-custom px-4 relative z-10">
        
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center max-w-3xl mx-auto mb-20"
        >
          <span className="badge-white mb-4 inline-flex shadow-[0_0_20px_rgba(255,255,255,0.3)]">
            📜 Our Journey
          </span>
          <h2 className="text-3xl sm:text-5xl font-black text-white tracking-tight mb-4 drop-shadow-md">
            Our Story <span className="gradient-text">So Far</span>
          </h2>
          <p className="text-base sm:text-lg text-white/90 leading-relaxed font-medium">
            From a single notebook on Pakistan Day to a nationwide powerhouse movement.
          </p>
        </motion.div>

        {/* Timeline */}
        <div className="relative max-w-5xl mx-auto">
          {/* Vertical Connecting Line */}
          <div className="absolute left-4 md:left-1/2 transform md:-translate-x-1/2 h-full w-0.5 bg-gradient-to-b from-white via-emerald-400/40 to-transparent"></div>

          <div className="space-y-12">
            {timeline.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className={`relative flex flex-col md:flex-row items-start ${
                  index % 2 === 0 ? 'md:flex-row-reverse' : ''
                }`}
              >
                {/* Timeline Center Node - White Accent */}
                <div className="absolute left-4 md:left-1/2 transform -translate-x-1/2 w-9 h-9 rounded-full bg-white text-emerald-950 font-black border-2 border-white flex items-center justify-center text-xs shadow-[0_0_20px_rgba(255,255,255,0.6)] z-10">
                  {index + 1}
                </div>

                {/* Content Card */}
                <div className={`ml-12 md:ml-0 md:w-1/2 ${
                  index % 2 === 0 ? 'md:pl-10' : 'md:pr-10'
                }`}>
                  <div className="p-7 rounded-3xl bg-gradient-to-b from-[#042e20]/95 to-[#021a12]/95 border border-white/20 hover:border-white/60 backdrop-blur-xl shadow-[0_15px_35px_rgba(0,0,0,0.6)] transition-all duration-300 hover:-translate-y-1">
                    <div className="flex items-center gap-2 text-xs font-black text-emerald-300 uppercase tracking-wider mb-2">
                      <FaCalendarAlt className="text-[11px]" />
                      <span>{item.date}</span>
                    </div>

                    <h3 className="text-xl font-bold text-white mb-2.5 drop-shadow-sm">
                      {item.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-white/80 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Milestones Grid */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="mt-24 pt-16 border-t border-emerald-500/20"
        >
          <div className="text-center mb-12">
            <h3 className="text-2xl sm:text-3xl font-black text-white mb-2">
              Our Journey in Numbers
            </h3>
            <p className="text-xs sm:text-sm text-emerald-100/70">
              Verified metrics demonstrating real grassroots momentum
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {achievements.map((item, index) => (
              <div
                key={index}
                className="p-5 rounded-2xl bg-[#01140e] border border-emerald-500/20 text-center hover:border-emerald-400/40 transition-all"
              >
                <div className="text-2xl mb-2">{item.icon}</div>
                <div className="text-2xl font-black text-white mb-0.5">{item.number}</div>
                <div className="text-[11px] font-bold text-emerald-100/75">{item.label}</div>
              </div>
            ))}
          </div>
        </motion.div>

      </div>
    </section>
  );
};

export default Story;