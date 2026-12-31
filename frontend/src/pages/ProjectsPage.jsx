import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FaRocket, FaCheckCircle, FaSearch } from 'react-icons/fa';
import { Link } from 'react-router-dom';
import ProjectCard from '../components/Projects/ProjectCard';
import { projects } from '../utils/data';

const ProjectsPage = () => {
  const [activeFilter, setActiveFilter] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');

  const filters = [
    { id: 'all', label: 'All Ventures', count: projects.length },
    { id: 'Active', label: 'Active', count: projects.filter(p => p.status === 'Active').length },
    { id: 'Coming Soon', label: 'In Incubation', count: projects.filter(p => p.status === 'Coming Soon').length },
    { id: 'Education', label: 'Education', count: projects.filter(p => p.industry === 'Education').length },
    { id: 'Media', label: 'Media', count: projects.filter(p => p.industry.includes('Media')).length },
    { id: 'E-commerce', label: 'E-commerce', count: projects.filter(p => p.industry === 'E-commerce').length }
  ];

  const filteredProjects = projects.filter(project => {
    const matchesFilter = activeFilter === 'all' || 
      project.status === activeFilter || 
      project.industry === activeFilter ||
      project.industry.includes(activeFilter);
    const matchesSearch = project.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      project.description.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  const projectStats = [
    { label: 'Total Ventures', value: `${projects.length}+`, icon: '📊' },
    { label: 'Active Startups', value: '18+', icon: '🚀' },
    { label: 'Focus Domains', value: '85+', icon: '🏢' },
    { label: 'Co-Creators', value: '1,000+', icon: '👥' }
  ];

  return (
    <div className="bg-[#021a12] text-white">
      {/* Hero Section */}
      <section className="py-20 bg-[#01140e] border-b border-emerald-500/20 relative overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center opacity-60 scale-105 pointer-events-none"
          style={{ backgroundImage: 'url(/images/projects.jpeg)' }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#01140e]/85 via-[#021a12]/80 to-[#021a12] pointer-events-none"></div>
        <div className="absolute top-0 right-1/4 w-96 h-96 bg-emerald-500/20 rounded-full blur-3xl pointer-events-none"></div>
        <div className="container-custom px-4 relative z-10 text-center max-w-4xl mx-auto">
          <span className="badge-white mb-4 inline-flex shadow-[0_0_20px_rgba(255,255,255,0.3)]">
            🚀 Live Venture Ecosystem
          </span>
          <h1 className="text-4xl sm:text-6xl font-black text-white tracking-tight mb-6 drop-shadow-md">
            Projects & <span className="gradient-text">Initiatives</span>
          </h1>
          <p className="text-base sm:text-xl text-white/90 leading-relaxed font-medium">
            Real youth-led startups, digital platforms, and co-creator enterprises generating sustainable halal income.
          </p>
        </div>
      </section>

      {/* Stats Section (70% Dark Green / 30% White) */}
      <section className="py-8 bg-[#01140e] border-b border-emerald-500/20">
        <div className="container-custom px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {projectStats.map((stat, index) => (
              <div
                key={index}
                className="p-5 rounded-2xl bg-gradient-to-b from-[#042e20]/95 to-[#021a12]/95 border border-white/20 hover:border-white/50 text-center transition-all shadow-md"
              >
                <div className="text-2xl mb-1.5">{stat.icon}</div>
                <div className="text-2xl font-black text-white drop-shadow-sm">{stat.value}</div>
                <div className="text-xs font-bold text-white/80">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Search & Filters */}
      <section className="py-6 bg-[#01140e] border-b border-emerald-500/20 sticky top-20 z-20 backdrop-blur-xl bg-[#01140e]/95">
        <div className="container-custom px-4">
          <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
            {/* Search */}
            <div className="w-full md:w-80 relative">
              <FaSearch className="absolute left-4 top-1/2 transform -translate-y-1/2 text-emerald-400 text-sm" />
              <input
                type="text"
                placeholder="Search ventures or products..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-11 pr-4 py-2.5 bg-[#021a12] border border-emerald-500/30 rounded-xl text-xs text-white placeholder-emerald-100/40 focus:border-emerald-400 outline-none"
              />
            </div>

            {/* Filter Pills */}
            <div className="flex items-center gap-2 overflow-x-auto w-full md:w-auto pb-2 md:pb-0 scrollbar-thin">
              {filters.map((filter) => (
                <button
                  key={filter.id}
                  onClick={() => setActiveFilter(filter.id)}
                  className={`px-4 py-2 rounded-xl text-xs font-black whitespace-nowrap transition-all duration-300 ${
                    activeFilter === filter.id
                      ? 'bg-white text-emerald-950 shadow-[0_0_15px_rgba(255,255,255,0.35)]'
                      : 'bg-[#021a12] text-emerald-100/80 hover:text-white border border-emerald-500/20 hover:border-emerald-400/40'
                  }`}
                >
                  {filter.label}
                  <span className="ml-1.5 opacity-60 text-[10px]">({filter.count})</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="section-padding bg-[#021a12] relative overflow-hidden">
        <div className="container-custom px-4 relative z-10">
          
          <div className="flex justify-between items-center mb-10 pb-4 border-b border-emerald-500/20">
            <div>
              <h2 className="text-xl sm:text-2xl font-black text-white">Portfolio Ventures</h2>
              <p className="text-xs text-emerald-100/70 mt-1">
                Showing {filteredProjects.length} of {projects.length} ventures
              </p>
            </div>
          </div>

          {filteredProjects.length === 0 ? (
            <div className="text-center py-20 bg-[#01140e] rounded-3xl border border-emerald-500/20 p-8">
              <div className="text-5xl mb-4">🔍</div>
              <h3 className="text-xl font-black text-white mb-2">No ventures found</h3>
              <p className="text-xs text-emerald-100/70">Try selecting another filter or searching for a different keyword.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredProjects.map((project, index) => (
                <motion.div
                  key={project.id}
                  initial={{ opacity: 0, y: 25 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: index * 0.05 }}
                  viewport={{ once: true }}
                >
                  <ProjectCard project={project} />
                </motion.div>
              ))}
            </div>
          )}

        </div>
      </section>

      {/* Venture Participation Pathway */}
      <section className="section-padding bg-[#01140e] border-t border-emerald-500/20 relative overflow-hidden">
        <div className="container-custom px-4 relative z-10">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="badge-emerald mb-3 inline-flex">Zero Employee Model</span>
            <h2 className="text-3xl sm:text-4xl font-black text-white mb-3">How to Co-Create & Earn</h2>
            <p className="text-xs sm:text-sm text-emerald-100/80">
              Join project teams as an equity co-creator and build high-value products with shared returns.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {[
              {
                step: '01',
                title: 'Join DNA Network',
                description: 'Register as an official verified member.',
                icon: '👤'
              },
              {
                step: '02',
                title: 'Select Project Pod',
                description: 'Match your skill set with an active venture build.',
                icon: '🎯'
              },
              {
                step: '03',
                title: 'Co-Create & Ship',
                description: 'Contribute design, code, marketing, or ops with mentors.',
                icon: '🚀'
              },
              {
                step: '04',
                title: 'Earn & Retain Equity',
                description: 'Share in commercial venture revenue and equity pool.',
                icon: '💰'
              }
            ].map((item, index) => (
              <div key={index} className="p-6 rounded-2xl bg-[#021a12] border border-emerald-500/20 text-center">
                <div className="w-10 h-10 rounded-full bg-white text-emerald-950 font-black text-xs flex items-center justify-center mx-auto mb-4 shadow-md">
                  {item.step}
                </div>
                <div className="text-3xl mb-3">{item.icon}</div>
                <h3 className="text-base font-bold text-white mb-1.5">{item.title}</h3>
                <p className="text-xs text-emerald-100/75 leading-relaxed">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-[#021a12] text-center border-t border-emerald-500/20">
        <div className="container-custom px-4 max-w-3xl mx-auto">
          <h2 className="text-3xl sm:text-4xl font-black text-white mb-4">
            Have a Breakthrough Startup Idea?
          </h2>
          <p className="text-xs sm:text-base text-emerald-100/85 mb-8 leading-relaxed">
            Pitch your venture to DNA’s incubation board and access technical co-creators, seed mentorship, and legal setup.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              to="/join"
              className="w-full sm:w-auto px-8 py-3.5 bg-white text-emerald-950 hover:bg-emerald-50 font-black rounded-2xl text-sm transition-all duration-300 shadow-[0_0_20px_rgba(255,255,255,0.35)]"
            >
              Join a Project Team →
            </Link>
            <Link
              to="/contact"
              className="w-full sm:w-auto px-7 py-3.5 bg-[#01140e] text-white hover:bg-[#021a12] font-bold rounded-2xl text-sm border border-emerald-500/30 transition-all duration-300"
            >
              Pitch Your Idea
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ProjectsPage;