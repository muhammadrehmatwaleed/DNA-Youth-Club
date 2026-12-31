import React from 'react';
import { motion } from 'framer-motion';
import { FaHandshake, FaUniversity, FaBuilding, FaGlobe, FaFileContract, FaCheckCircle, FaArrowRight } from 'react-icons/fa';
import { Link } from 'react-router-dom';
import PartnersGrid from '../components/Partnerships/PartnersGrid';

const PartnershipsPage = () => {
  const partnershipTypes = [
    {
      icon: <FaUniversity />,
      title: 'Academic Alliances',
      description: 'Universities, colleges, and research faculties collaborating on student internships and joint incubation labs.',
      count: '50+ Universities',
    },
    {
      icon: <FaBuilding />,
      title: 'Corporate Linkages',
      description: 'Enterprise partners offering live industry projects, job placements, and CSR innovation sponsorships.',
      count: '100+ Corporates',
    },
    {
      icon: <FaGlobe />,
      title: 'Global Youth Networks',
      description: 'International youth delegations, cross-border hackathons, and exchange initiatives.',
      count: '25+ Global Orgs',
    },
    {
      icon: <FaHandshake />,
      title: 'Strategic Public Bodies',
      description: 'Public sector collaborations with youth ministries, provincial boards, and innovation authorities.',
      count: '10+ Public Boards',
    }
  ];

  return (
    <div className="bg-[#021a12] text-white">
      {/* Hero Section */}
      <section className="py-20 bg-[#01140e] border-b border-emerald-500/20 relative overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center opacity-60 scale-105 pointer-events-none"
          style={{ backgroundImage: 'url(/images/partpage.png)' }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#01140e]/85 via-[#021a12]/80 to-[#021a12] pointer-events-none"></div>
        <div className="absolute top-0 right-1/4 w-96 h-96 bg-emerald-500/20 rounded-full blur-3xl pointer-events-none"></div>
        <div className="container-custom px-4 relative z-10 text-center max-w-4xl mx-auto">
          <span className="badge-white mb-4 inline-flex shadow-[0_0_20px_rgba(255,255,255,0.3)]">
            🤝 Strategic Ecosystem Alliances
          </span>
          <h1 className="text-4xl sm:text-6xl font-black text-white tracking-tight mb-6 drop-shadow-md">
            Alliances & <span className="gradient-text">Partnerships</span>
          </h1>
          <p className="text-base sm:text-xl text-white/90 leading-relaxed font-medium">
            Uniting academia, enterprise leaders, and global networks to build Pakistan's most formidable youth empowerment pipeline.
          </p>
        </div>
      </section>

      {/* Alliance Pillars */}
      <section className="section-padding bg-[#021a12] relative overflow-hidden border-b border-emerald-500/20">
        <div className="container-custom px-4 relative z-10">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="badge-emerald mb-3 inline-flex">Pillars of Collaboration</span>
            <h2 className="text-3xl sm:text-4xl font-black text-white mb-3">Sectors We Collaborate With</h2>
            <p className="text-xs sm:text-sm text-emerald-100/80">
              Transformative synergy across academic, corporate, and governmental institutions.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {partnershipTypes.map((type, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: index * 0.08 }}
                viewport={{ once: true }}
                className="p-8 rounded-3xl bg-gradient-to-b from-[#042e20]/90 to-[#021a12]/95 border border-emerald-500/25 hover:border-emerald-400/50 backdrop-blur-xl shadow-[0_15px_35px_rgba(0,15,10,0.5)] transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  <div className="w-14 h-14 rounded-2xl bg-[#01140e] border border-emerald-400/30 flex items-center justify-center text-emerald-400 text-2xl mb-6 shadow-inner">
                    {type.icon}
                  </div>
                  <h3 className="text-xl font-bold text-white mb-2">{type.title}</h3>
                  <p className="text-xs sm:text-sm text-emerald-100/75 leading-relaxed mb-6">{type.description}</p>
                </div>
                <div className="pt-4 border-t border-emerald-500/15">
                  <span className="text-xs font-black text-emerald-300 uppercase tracking-wider">{type.count}</span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Partners Directory Grid */}
      <section className="section-padding bg-[#01140e] relative overflow-hidden border-b border-emerald-500/20">
        <div className="container-custom px-4 relative z-10">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="badge-emerald mb-3 inline-flex">Verified Institutional Network</span>
            <h2 className="text-3xl sm:text-4xl font-black text-white mb-3">Our Partners Showcase</h2>
            <p className="text-xs sm:text-sm text-emerald-100/80">
              Trusted by premier universities, tech enterprises, and national media across Pakistan.
            </p>
          </div>

          <PartnersGrid />
        </div>
      </section>

      {/* MoUs & Official Formalities */}
      <section className="section-padding bg-[#021a12] relative overflow-hidden border-b border-emerald-500/20">
        <div className="container-custom px-4 relative z-10">
          <div className="flex flex-col lg:flex-row items-center gap-12 max-w-6xl mx-auto">
            
            {/* Left Content */}
            <div className="w-full lg:w-1/2">
              <span className="badge-emerald mb-3 inline-flex">Official Collaboration</span>
              <h2 className="text-3xl sm:text-4xl font-black text-white mb-5 leading-tight">
                Institutional MoUs & Structured Commitments
              </h2>
              <p className="text-xs sm:text-sm text-emerald-100/80 leading-relaxed mb-6">
                We formalize alliances through structured Memorandums of Understanding (MoUs) ensuring sustained student benefit, verified credentials, and real career pathways.
              </p>

              <div className="space-y-3">
                {[
                  'Campus-Wide Internship Pipeline & Job Placement',
                  'Co-Sponsored Innovation Labs & Hackathons',
                  'Subsidized House of Wisdom Bootcamp Access',
                  'Student Mental Wellness Pods via PsyConnect',
                  'Joint Research & Industry Thought Leadership'
                ].map((item, index) => (
                  <div key={index} className="flex items-center gap-3 text-xs sm:text-sm text-emerald-100/90">
                    <FaCheckCircle className="text-emerald-400 text-sm flex-shrink-0" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Card: Recent Signings */}
            <div className="w-full lg:w-1/2">
              <div className="p-8 rounded-3xl bg-gradient-to-b from-[#042e20]/90 to-[#021a12]/95 border border-emerald-500/30 backdrop-blur-xl shadow-[0_20px_45px_rgba(0,15,10,0.6)]">
                <h3 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
                  <FaFileContract className="text-emerald-400" />
                  <span>Recent Institutional MoUs</span>
                </h3>

                <div className="space-y-4">
                  {[
                    { org: 'GC University Faisalabad', date: 'April 2025', type: 'Academic Alliance' },
                    { org: 'Tech Innovation Pods', date: 'March 2025', type: 'Enterprise Lab' },
                    { org: 'National Youth Forum', date: 'February 2025', type: 'Civic Network' }
                  ].map((mou, index) => (
                    <div key={index} className="p-4 rounded-2xl bg-[#01140e] border border-emerald-500/20 flex items-center justify-between">
                      <div>
                        <h4 className="text-sm font-bold text-white">{mou.org}</h4>
                        <p className="text-[11px] text-emerald-300 mt-0.5">{mou.type}</p>
                      </div>
                      <span className="text-[10px] font-black px-2.5 py-1 bg-white/10 rounded-lg text-white">
                        {mou.date}
                      </span>
                    </div>
                  ))}
                </div>

                <Link
                  to="/contact?type=partnership"
                  className="mt-6 w-full py-3 bg-white text-emerald-950 hover:bg-emerald-50 font-black rounded-2xl text-xs flex items-center justify-center gap-2 transition-all duration-300 shadow-[0_0_15px_rgba(255,255,255,0.3)]"
                >
                  <span>Propose an Institutional MoU</span>
                  <FaArrowRight className="text-[10px]" />
                </Link>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-[#01140e] text-center">
        <div className="container-custom px-4 max-w-3xl mx-auto">
          <h2 className="text-3xl sm:text-4xl font-black text-white mb-4">
            Partner With DNA Youth Club
          </h2>
          <p className="text-xs sm:text-base text-emerald-100/85 mb-8 leading-relaxed">
            Collaborate with Pakistan's fastest growing passion-based youth movement to amplify your organization's social impact and reach.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              to="/contact?type=partnership"
              className="w-full sm:w-auto px-8 py-3.5 bg-white text-emerald-950 hover:bg-emerald-50 font-black rounded-2xl text-sm transition-all duration-300 shadow-[0_0_20px_rgba(255,255,255,0.35)]"
            >
              Become an Official Partner →
            </Link>
            <Link
              to="/contact"
              className="w-full sm:w-auto px-7 py-3.5 bg-[#021a12] text-white hover:bg-[#032318] font-bold rounded-2xl text-sm border border-emerald-500/30 transition-all duration-300"
            >
              Schedule Partner Briefing
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default PartnershipsPage;