import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FaSearch, FaFilter, FaCheckCircle, FaRocket } from 'react-icons/fa';
import { Link } from 'react-router-dom';
import ProgramCard from '../components/Programs/ProgramCard';
import { programs } from '../utils/constants';

const ProgramsPage = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');

  const programCategories = [
    { id: 'all', name: 'All Programs', icon: '🎯', count: 85 },
    { id: 'entrepreneurship', name: 'Entrepreneurship', icon: '🚀', count: 12 },
    { id: 'technology', name: 'Technology', icon: '💻', count: 15 },
    { id: 'media', name: 'Media & PR', icon: '🎥', count: 10 },
    { id: 'education', name: 'Education', icon: '📚', count: 8 },
    { id: 'health', name: 'Wellness', icon: '❤️', count: 7 },
    { id: 'marketing', name: 'Growth Mktg', icon: '📈', count: 9 },
    { id: 'design', name: 'Design & UI', icon: '🎨', count: 8 },
  ];

  const filteredPrograms = programs.filter(program => {
    const matchesSearch = program.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         program.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || 
                          program.title.toLowerCase().includes(selectedCategory);
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="bg-[#021a12] text-white">
      {/* Hero Section */}
      <section className="py-20 bg-[#01140e] border-b border-emerald-500/20 relative overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center opacity-60 scale-105 pointer-events-none"
          style={{ backgroundImage: 'url(/images/progpage.jpg)' }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#01140e]/85 via-[#021a12]/80 to-[#021a12] pointer-events-none"></div>
        <div className="absolute top-0 right-1/4 w-96 h-96 bg-emerald-500/20 rounded-full blur-3xl pointer-events-none"></div>
        <div className="container-custom px-4 relative z-10 text-center max-w-4xl mx-auto">
          <span className="badge-white mb-4 inline-flex shadow-[0_0_20px_rgba(255,255,255,0.3)]">
            🎯 85+ Industry Focus Areas
          </span>
          <h1 className="text-4xl sm:text-6xl font-black text-white tracking-tight mb-6 drop-shadow-md">
            Our Programs & <span className="gradient-text">Teams</span>
          </h1>
          <p className="text-base sm:text-xl text-white/90 leading-relaxed font-medium">
            Explore 85+ specialized industry teams designed to help Pakistani youth build tangible skills, projects, and careers.
          </p>
        </div>
      </section>

      {/* Search & Category Filter Section */}
      <section className="py-8 bg-[#01140e] border-b border-emerald-500/20 sticky top-20 z-20 backdrop-blur-xl bg-[#01140e]/95">
        <div className="container-custom px-4">
          <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
            
            {/* Search Input */}
            <div className="w-full md:w-96 relative">
              <FaSearch className="absolute left-4 top-1/2 transform -translate-y-1/2 text-emerald-400 text-sm" />
              <input
                type="text"
                placeholder="Search focus areas or skills..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-11 pr-4 py-3 bg-[#021a12] border border-emerald-500/30 rounded-2xl text-xs sm:text-sm text-white placeholder-emerald-100/40 focus:border-emerald-400 focus:ring-1 focus:ring-emerald-400 outline-none transition-all"
              />
            </div>

            {/* Category Chips Horizontal Scroll */}
            <div className="flex items-center gap-2 overflow-x-auto w-full md:w-auto pb-2 md:pb-0 scrollbar-thin">
              {programCategories.map((category) => (
                <button
                  key={category.id}
                  onClick={() => setSelectedCategory(category.id)}
                  className={`px-4 py-2 rounded-xl text-xs font-black whitespace-nowrap transition-all duration-300 flex items-center gap-1.5 ${
                    selectedCategory === category.id
                      ? 'bg-white text-emerald-950 shadow-[0_0_15px_rgba(255,255,255,0.35)] scale-105'
                      : 'bg-[#021a12] text-emerald-100/80 hover:text-white border border-emerald-500/20 hover:border-emerald-400/40'
                  }`}
                >
                  <span>{category.icon}</span>
                  <span>{category.name}</span>
                </button>
              ))}
            </div>

          </div>
        </div>
      </section>

      {/* Programs Grid Section */}
      <section className="section-padding bg-[#021a12] relative overflow-hidden">
        <div className="container-custom px-4 relative z-10">
          
          <div className="flex justify-between items-center mb-10 pb-4 border-b border-emerald-500/20">
            <div>
              <h2 className="text-xl sm:text-2xl font-black text-white">Active Focus Pods</h2>
              <p className="text-xs text-emerald-100/70 mt-1">
                Showing {filteredPrograms.length} of {programs.length} specialized tracks
              </p>
            </div>
          </div>

          {filteredPrograms.length === 0 ? (
            <div className="text-center py-20 bg-[#01140e] rounded-3xl border border-emerald-500/20 p-8">
              <div className="text-5xl mb-4">🔍</div>
              <h3 className="text-xl font-black text-white mb-2">No focus areas found</h3>
              <p className="text-xs text-emerald-100/70">Try adjusting your search query or choosing another category above.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredPrograms.map((program, index) => (
                <motion.div
                  key={program.id}
                  initial={{ opacity: 0, y: 25 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: index * 0.05 }}
                  viewport={{ once: true }}
                >
                  <ProgramCard program={program} />
                </motion.div>
              ))}
            </div>
          )}

        </div>
      </section>

      {/* How to Join Section */}
      <section className="section-padding bg-[#01140e] border-t border-emerald-500/20 relative overflow-hidden">
        <div className="container-custom px-4 relative z-10">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="badge-emerald mb-3 inline-flex">Pathway to Growth</span>
            <h2 className="text-3xl sm:text-4xl font-black text-white mb-3">How to Join a Program</h2>
            <p className="text-xs sm:text-sm text-emerald-100/80">
              Simple 4-step onboarding to begin practical training and venture building.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {[
              {
                step: '01',
                title: 'Register Profile',
                description: 'Complete your free DNAnian membership profile.',
                icon: '📝'
              },
              {
                step: '02',
                title: 'Choose Passion Pod',
                description: 'Select your preferred industry focus area and skill tier.',
                icon: '🔍'
              },
              {
                step: '03',
                title: 'Pod Matching',
                description: 'Get matched with your dedicated team pod & executive mentor.',
                icon: '🎯'
              },
              {
                step: '04',
                title: 'Launch & Earn',
                description: 'Begin real client projects, bootcamps, and monetization.',
                icon: '🚀'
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
            Ready to Find Your Passion Pod?
          </h2>
          <p className="text-xs sm:text-base text-emerald-100/85 mb-8 leading-relaxed">
            Join thousands of ambitious students and creators building high-yield careers today.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              to="/join"
              className="w-full sm:w-auto px-8 py-3.5 bg-white text-emerald-950 hover:bg-emerald-50 font-black rounded-2xl text-sm transition-all duration-300 shadow-[0_0_20px_rgba(255,255,255,0.35)]"
            >
              Apply to Join Now →
            </Link>
            <Link
              to="/contact"
              className="w-full sm:w-auto px-7 py-3.5 bg-[#01140e] text-white hover:bg-[#021a12] font-bold rounded-2xl text-sm border border-emerald-500/30 transition-all duration-300"
            >
              Need Counseling?
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ProgramsPage;