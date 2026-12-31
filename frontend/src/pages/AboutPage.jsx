import React from 'react';
import { motion } from 'framer-motion';
import FounderMessage from '../components/About/FounderMessage';
import VisionMission from '../components/About/VisionMission';
import Team from '../components/About/Team';
import Story from '../components/About/Story';

const AboutPage = () => {
  return (
    <div className="bg-[#021a12] text-white">
      {/* Hero Section */}
      <section className="py-20 bg-[#01140e] border-b border-emerald-500/20 relative overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center opacity-60 scale-105 pointer-events-none"
          style={{ backgroundImage: 'url(/images/aboutpage.jpeg)' }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#01140e]/85 via-[#021a12]/80 to-[#021a12] pointer-events-none"></div>
        <div className="absolute top-0 right-1/4 w-96 h-96 bg-emerald-500/20 rounded-full blur-3xl pointer-events-none"></div>
        <div className="container-custom px-4 relative z-10 text-center max-w-4xl mx-auto">
          <motion.span 
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="badge-white mb-4 inline-flex shadow-[0_0_20px_rgba(255,255,255,0.3)]"
          >
            🏛️ About DNA Youth Club
          </motion.span>
          <motion.h1 
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-4xl sm:text-6xl font-black text-white tracking-tight mb-6"
          >
            Empowering Youth. <span className="gradient-text">Igniting Nations.</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-base sm:text-xl text-emerald-100/85 leading-relaxed font-medium"
          >
            Discover the visionary founding story, core principles, leadership, and mission driving Pakistan's #1 passion-powered youth ecosystem.
          </motion.p>
        </div>
      </section>

      {/* Founder's Message */}
      <FounderMessage />

      {/* Vision & Mission */}
      <VisionMission />

      {/* Our Story */}
      <Story />

      {/* Team */}
      <Team />
    </div>
  );
};

export default AboutPage;