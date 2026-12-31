import React from 'react';
import { motion } from 'framer-motion';
import { FaCrown, FaLightbulb, FaStar, FaSeedling, FaEnvelope } from 'react-icons/fa';
import { Link } from 'react-router-dom';

const Team = () => {
  const founderCircle = [
    {
      name: 'Liaqat Ali',
      role: 'Founding Chairman',
      status: 'In Loving Memory',
      description: 'The visionary elder who planted the foundational seeds of service.'
    },
    {
      name: 'Nighat Perveen',
      role: 'Founding Mother & Honorary Chairperson',
      description: 'The nurturing spirit and moral compass behind the DNA movement.'
    },
    {
      name: 'Mr. Aamir Shahzad',
      role: 'Founder & CEO',
      description: 'The architect and lead visionary of the DNA Youth Club ecosystem.'
    },
    {
      name: 'Dr. Saima Saeed',
      role: 'President',
      description: 'Academic strategist driving high-impact national youth education programs.'
    },
    {
      name: 'Zeenat Perveen',
      role: 'Chief Operating Officer (COO)',
      description: 'Ensuring seamless national execution, quality assurance, and project delivery.'
    },
    {
      name: 'Aasim Shahzad',
      role: 'Chief Financial Officer (CFO)',
      description: 'Steward of ethical growth, fiscal discipline, and venture sustainability.'
    }
  ];

  const legacyCircle = [
    {
      name: 'Noor ul Ain Aamir',
      role: 'The First Light of DNA Legacy',
      icon: '✨',
      badge: 'Light'
    },
    {
      name: 'Noor e Fatima Aamir',
      role: 'The Heart of DNA Vision',
      icon: '❤️',
      badge: 'Heart'
    },
    {
      name: 'Ayesha Noor Aamir',
      role: 'The Hope of DNA Future',
      icon: '🌟',
      badge: 'Hope'
    }
  ];

  const executiveTeam = [
    {
      name: 'Sarah Ahmed',
      role: 'Director of Education',
      department: 'House of Wisdom',
      expertise: 'EdTech & Bootcamps'
    },
    {
      name: 'Ali Raza',
      role: 'Chief Technology Officer',
      department: 'Technology & AI Pod',
      expertise: 'Full-Stack & Cloud Architecture'
    },
    {
      name: 'Fatima Khan',
      role: 'Head of Media & PR',
      department: 'Media & Communications',
      expertise: 'Brand Strategy & Broadcast'
    },
    {
      name: 'Hassan Malik',
      role: 'Head of Incubation',
      department: 'Startup Launchpad',
      expertise: 'Venture Incubation & Growth'
    },
    {
      name: 'Zainab Ali',
      role: 'National Community Lead',
      department: 'City Operations',
      expertise: 'Campus Chapters & Events'
    },
    {
      name: 'Bilal Ahmed',
      role: 'Director of Wellness',
      department: 'PsyConnect Platform',
      expertise: 'Counseling & Mental Health'
    }
  ];

  return (
    <section className="section-padding bg-[#021a12] relative overflow-hidden border-b border-emerald-500/20">
      {/* Background ambient lighting */}
      <div className="absolute top-1/4 right-0 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none"></div>

      <div className="container-custom px-4 relative z-10">
        
        {/* Founders Circle Header */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <span className="badge-emerald mb-4 inline-flex">
            👑 Leadership & Vision
          </span>
          <h2 className="text-3xl sm:text-5xl font-black text-white tracking-tight mb-4">
            Founders & Legacy <span className="gradient-text">Circle</span>
          </h2>
          <p className="text-base sm:text-lg text-emerald-100/80 leading-relaxed">
            "Every great movement begins with a dream — and DNA was forged by leaders of conviction."
          </p>
        </motion.div>

        {/* Founders Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-20">
          {founderCircle.map((member, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.08 }}
              viewport={{ once: true }}
              className="p-8 rounded-3xl bg-gradient-to-b from-[#042e20]/90 to-[#021a12]/95 border border-emerald-500/25 hover:border-emerald-400/50 backdrop-blur-xl shadow-[0_15px_35px_rgba(0,15,10,0.5)] transition-all duration-300 hover:-translate-y-1.5 text-center flex flex-col justify-between"
            >
              <div>
                <div className="w-20 h-20 rounded-2xl bg-[#01140e] border border-emerald-400/30 mx-auto mb-5 flex items-center justify-center text-emerald-300 text-2xl font-black shadow-inner">
                  {member.name.split(' ').map(n => n[0]).slice(0, 2).join('')}
                </div>

                {member.status && (
                  <span className="text-[10px] font-black uppercase tracking-wider px-3 py-1 rounded-full bg-emerald-400/10 text-emerald-300 border border-emerald-400/25 inline-block mb-3">
                    {member.status}
                  </span>
                )}

                <h3 className="text-xl font-bold text-white mb-1.5">{member.name}</h3>
                <p className="text-xs font-black text-emerald-300 uppercase tracking-wider mb-4">{member.role}</p>
                <p className="text-xs sm:text-sm text-emerald-100/75 leading-relaxed">{member.description}</p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Founding Daughters Legacy Circle */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="mb-24 p-8 sm:p-12 rounded-3xl bg-gradient-to-r from-[#032318] via-[#043323] to-[#032318] border border-emerald-400/30 backdrop-blur-xl shadow-[0_20px_50px_rgba(0,0,0,0.6)]"
        >
          <div className="text-center max-w-2xl mx-auto mb-10">
            <span className="badge-white mb-3 inline-flex">
              ✨ The Legacy Continues
            </span>
            <h3 className="text-2xl sm:text-3xl font-black text-white">Founding Daughters – DNA Legacy Circle</h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {legacyCircle.map((item, index) => (
              <div key={index} className="p-6 rounded-2xl bg-[#01140e]/90 border border-emerald-500/20 text-center">
                <div className="text-4xl mb-3">{item.icon}</div>
                <h4 className="text-lg font-bold text-white mb-1">{item.name}</h4>
                <p className="text-xs text-emerald-300 font-bold">{item.role}</p>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Executive Management Team */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <div className="text-center max-w-3xl mx-auto mb-14">
            <span className="badge-emerald mb-3 inline-flex">
              ⚡ Functional Leadership
            </span>
            <h2 className="text-3xl sm:text-4xl font-black text-white tracking-tight mb-3">Executive Directors</h2>
            <p className="text-xs sm:text-sm text-emerald-100/75">
              Operating leads executing our programs across education, technology, media, and wellness.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {executiveTeam.map((member, index) => (
              <div
                key={index}
                className="p-6 rounded-2xl bg-[#01140e] border border-emerald-500/20 hover:border-emerald-400/40 transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center gap-3.5 mb-4">
                    <div className="w-12 h-12 rounded-xl bg-emerald-500/15 border border-emerald-400/30 flex items-center justify-center text-emerald-300 font-black text-sm">
                      {member.name.split(' ').map(n => n[0]).join('')}
                    </div>
                    <div>
                      <h4 className="text-base font-bold text-white">{member.name}</h4>
                      <p className="text-xs text-emerald-300 font-semibold">{member.role}</p>
                    </div>
                  </div>

                  <div className="space-y-1.5 text-xs text-emerald-100/80 mb-4">
                    <div className="flex items-center gap-2">
                      <span className="text-emerald-400 font-bold">Domain:</span>
                      <span>{member.department}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-emerald-400 font-bold">Expertise:</span>
                      <span>{member.expertise}</span>
                    </div>
                  </div>
                </div>

                <Link
                  to="/contact"
                  className="w-full py-2.5 rounded-xl bg-white/10 hover:bg-white text-white hover:text-emerald-950 text-xs font-black text-center transition-all duration-300"
                >
                  Contact via HQ
                </Link>
              </div>
            ))}
          </div>
        </motion.div>

      </div>
    </section>
  );
};

export default Team;