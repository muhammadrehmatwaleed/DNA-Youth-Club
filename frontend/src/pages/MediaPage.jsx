import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FaCalendar, FaImages, FaVideo, FaNewspaper, FaMicrophone, FaFolderOpen } from 'react-icons/fa';
import MediaGallery from '../components/Media/MediaGallery';

const MediaPage = () => {
  const [activeTab, setActiveTab] = useState('events');

  const mediaTabs = [
    { id: 'events', label: 'Events & Summits', icon: <FaCalendar /> },
    { id: 'gallery', label: 'Photo Gallery', icon: <FaImages /> },
    { id: 'videos', label: 'Video Vault', icon: <FaVideo /> },
    { id: 'news', label: 'Press & Media', icon: <FaNewspaper /> },
    { id: 'podcasts', label: 'DNA Podcasts', icon: <FaMicrophone /> },
    { id: 'others', label: 'Resource Archives', icon: <FaFolderOpen /> }
  ];

  const tabDescriptions = {
    events: 'Live summits, campus orientations, and nation-building seminars hosted across Pakistan.',
    gallery: 'Official photographs from workshops, team hackathons, and youth leadership assemblies.',
    videos: 'Recorded masterclasses, founder keynote speeches, and student venture showcases.',
    news: 'National television coverage, newspaper features, and press press releases covering DNA.',
    podcasts: 'In-depth interviews with startup founders, scholars, and youth changemakers.',
    others: 'Official downloadable documents, press kits, and ecosystem media assets.'
  };

  const currentTab = mediaTabs.find((tab) => tab.id === activeTab);

  return (
    <div className="bg-[#021a12] text-white">
      {/* Hero Header */}
      <section className="py-20 bg-[#01140e] border-b border-emerald-500/20 relative overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center opacity-60 scale-105 pointer-events-none"
          style={{ backgroundImage: 'url(/images/media.jpeg)' }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#01140e]/85 via-[#021a12]/80 to-[#021a12] pointer-events-none"></div>
        <div className="absolute top-0 right-1/4 w-96 h-96 bg-emerald-500/20 rounded-full blur-3xl pointer-events-none"></div>
        <div className="container-custom px-4 relative z-10 text-center max-w-4xl mx-auto">
          <span className="badge-white mb-4 inline-flex shadow-[0_0_20px_rgba(255,255,255,0.3)]">
            📸 Official Media Center
          </span>
          <h1 className="text-4xl sm:text-6xl font-black text-white tracking-tight mb-6 drop-shadow-md">
            Media & <span className="gradient-text">Highlights</span>
          </h1>
          <p className="text-base sm:text-xl text-white/90 leading-relaxed font-medium">
            Explore live photo galleries, video masterclasses, press features, and inspiring podcast episodes from the DNA movement.
          </p>
        </div>
      </section>

      {/* Tabs Navigation */}
      <section className="py-6 bg-[#01140e] border-b border-emerald-500/20 sticky top-20 z-20 backdrop-blur-xl bg-[#01140e]/95">
        <div className="container-custom px-4">
          <div className="flex items-center gap-2.5 overflow-x-auto justify-start md:justify-center pb-2 md:pb-0 scrollbar-thin">
            {mediaTabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-5 py-2.5 rounded-2xl text-xs font-black flex items-center gap-2 whitespace-nowrap transition-all duration-300 ${
                  activeTab === tab.id
                    ? 'bg-white text-emerald-950 shadow-[0_0_20px_rgba(255,255,255,0.4)] scale-105'
                    : 'bg-[#021a12] text-emerald-100/80 hover:text-white border border-emerald-500/20 hover:border-emerald-400/40'
                }`}
              >
                <span className="text-sm">{tab.icon}</span>
                <span>{tab.label}</span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Media Content Stream */}
      <section className="section-padding bg-[#021a12] relative overflow-hidden">
        <div className="container-custom px-4 relative z-10">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
          >
            <div className="text-center max-w-2xl mx-auto mb-12">
              <h2 className="text-2xl sm:text-3xl font-black text-white mb-2">{currentTab?.label}</h2>
              <p className="text-xs sm:text-sm text-emerald-100/75">{tabDescriptions[activeTab]}</p>
            </div>

            <MediaGallery type={activeTab} />
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default MediaPage;
