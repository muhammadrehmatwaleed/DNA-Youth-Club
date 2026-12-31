import { motion } from 'framer-motion';
import { FaGlobe, FaExchangeAlt, FaUniversity, FaBrain, FaBook, FaIndustry, FaArrowRight } from 'react-icons/fa';
import { Link } from 'react-router-dom';

const ComingSoon = () => {
  const projects = [
    {
      icon: <FaGlobe className="text-2xl text-emerald-300" />,
      title: 'Global Youth Collaborations',
      description: 'International bilateral partnerships with leading youth development networks.',
      progress: 88,
      phase: 'Phase 2'
    },
    {
      icon: <FaExchangeAlt className="text-2xl text-emerald-300" />,
      title: 'DNAnian Student Exchange',
      description: 'Fully-funded cross-city and international study exposure tours and cultural exchange.',
      progress: 75,
      phase: 'Planning'
    },
    {
      icon: <FaUniversity className="text-2xl text-emerald-300" />,
      title: 'DNA Academy Chain',
      description: 'House of Wisdom physical innovation hubs and co-working spaces across Pakistan.',
      progress: 82,
      phase: 'Development'
    },
    {
      icon: <FaBrain className="text-2xl text-emerald-300" />,
      title: 'PsyConnect Wellness Platform',
      description: 'Comprehensive digital mental wellness, peer circles, and emotional counseling platform.',
      progress: 92,
      phase: 'Beta Testing'
    },
    {
      icon: <FaBook className="text-2xl text-emerald-300" />,
      title: '100+ Emerging Skill Courses',
      description: 'Hands-on practical modules in AI prompt engineering, blockchain, UI/UX, and growth marketing.',
      progress: 95,
      phase: 'Rolling Out'
    },
    {
      icon: <FaIndustry className="text-2xl text-emerald-300" />,
      title: '100+ Youth-Led Industries',
      description: 'Launching and incubating passion-based manufacturing and digital enterprises nationwide.',
      progress: 70,
      phase: 'Incubating'
    }
  ];

  return (
    <section className="section-padding bg-[#01140e] relative overflow-hidden">
      {/* Background Picture & Gradient */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div 
          className="w-full h-full bg-cover bg-center opacity-55 scale-105"
          style={{ backgroundImage: 'url(/images/coming.jpeg)' }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#021a12]/85 via-[#01140e]/80 to-[#021a12]/95"></div>
      </div>

      <div className="container-custom relative z-10">
        
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <span className="badge-white mb-4 inline-flex shadow-[0_0_20px_rgba(255,255,255,0.3)]">
            🚀 The DNA Roadmap
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-white tracking-tight mb-5 drop-shadow-md">
            Coming Soon: <span className="gradient-text">The Future of DNA</span>
          </h2>
          <p className="text-base sm:text-lg text-white/90 leading-relaxed font-medium">
            We are continuously building new infrastructure for Pakistan's youth. Here is what is launching next:
          </p>
        </motion.div>

        {/* 6 Grid Cards (70% Dark Green / 30% White) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.08 }}
              viewport={{ once: true }}
              className="p-7 rounded-3xl bg-gradient-to-b from-[#042e20]/95 to-[#021a12]/95 border border-white/20 hover:border-white/60 backdrop-blur-xl shadow-[0_15px_35px_rgba(0,0,0,0.6)] transition-all duration-300 hover:-translate-y-1 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-5">
                  <div className="w-12 h-12 rounded-2xl bg-white text-emerald-950 border border-white/60 flex items-center justify-center shadow-md">
                    {project.icon}
                  </div>
                  <span className="text-[11px] font-black uppercase tracking-wider px-3 py-1 rounded-full bg-white text-emerald-950 border border-white shadow-sm">
                    {project.phase}
                  </span>
                </div>

                <h3 className="text-xl font-bold text-white mb-2.5 drop-shadow-sm">
                  {project.title}
                </h3>
                <p className="text-xs sm:text-sm text-white/80 leading-relaxed mb-6">
                  {project.description}
                </p>
              </div>

              {/* Progress Bar */}
              <div className="pt-4 border-t border-white/15">
                <div className="flex justify-between items-center text-xs font-bold mb-2">
                  <span className="text-white/80">Readiness</span>
                  <span className="text-white font-black text-sm">{project.progress}%</span>
                </div>
                <div className="h-2.5 bg-[#01140e] rounded-full overflow-hidden p-0.5 border border-white/20">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: `${project.progress}%` }}
                    transition={{ duration: 1.2, delay: index * 0.15 }}
                    viewport={{ once: true }}
                    className="h-full bg-gradient-to-r from-white via-emerald-300 to-emerald-400 rounded-full shadow-[0_0_10px_rgba(255,255,255,0.5)]"
                  />
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Big Energetic Callout Box */}
        <motion.div
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="mt-16 text-center max-w-4xl mx-auto"
        >
          <div className="p-8 sm:p-12 rounded-3xl bg-gradient-to-r from-[#032318] via-[#043323] to-[#032318] border border-emerald-400/30 shadow-[0_25px_60px_rgba(0,0,0,0.7)] backdrop-blur-2xl">
            <h3 className="text-2xl sm:text-4xl font-black text-white mb-3">
              Be Part of This Youth Revolution!
            </h3>
            <p className="text-sm sm:text-lg text-emerald-100/85 mb-8 max-w-2xl mx-auto">
              Join now and help co-create these groundbreaking initiatives. Your unique passion could spearhead the next national venture.
            </p>
            <Link
              to="/join"
              className="inline-flex items-center gap-2.5 px-8 py-4 bg-white text-emerald-950 hover:bg-emerald-50 font-black rounded-2xl text-base transition-all duration-300 shadow-[0_0_30px_rgba(255,255,255,0.4)] hover:scale-105"
            >
              <span>Join the Movement</span>
              <FaArrowRight className="text-sm" />
            </Link>
          </div>
        </motion.div>

      </div>
    </section>
  );
};

export default ComingSoon;