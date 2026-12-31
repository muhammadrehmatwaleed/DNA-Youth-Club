import { motion } from 'framer-motion';
import { FaEye, FaRocket, FaBullseye, FaHandsHelping, FaGlobe, FaSeedling, FaStar, FaShieldAlt } from 'react-icons/fa';

const VisionMission = () => {
  const visionPoints = [
    'Establish the world’s benchmark passion-driven youth empowerment ecosystem, initiated from Pakistan.',
    'Build a disruptive framework integrating modern skills, venture incubation, tech, and spiritual values.',
    'Unlock the unlimited halal earning and leadership potential of every student and young professional.',
    'Transition youth mindsets from passive job seekers into proactive, high-value startup co-creators.',
    'Solve real socioeconomic problems through collective collaboration, innovation, and unity.'
  ];

  const missionPoints = [
    {
      title: 'Empower Youth with Purpose',
      desc: '85+ specialized passion teams covering technology, media, e-commerce, arts, and wellness.',
      icon: <FaBullseye className="text-emerald-400" />
    },
    {
      title: 'Affordable World-Class Learning',
      desc: '1,000+ top courses via House of Wisdom at 90% below commercial market fees.',
      icon: <FaHandsHelping className="text-emerald-400" />
    },
    {
      title: 'Incubate Live Startups',
      desc: 'Zero Employee model providing shares, co-creator opportunities, and instant monetization.',
      icon: <FaSeedling className="text-emerald-400" />
    },
    {
      title: 'Pakistan’s Largest Talent Grid',
      desc: 'Hyper-connected nationwide talent directory mapped across cities, domains, and goals.',
      icon: <FaGlobe className="text-emerald-400" />
    },
    {
      title: 'Nurture Global Change-Makers',
      desc: 'Blending ethical values, cutting-edge AI skills, and international exposure under one roof.',
      icon: <FaRocket className="text-emerald-400" />
    }
  ];

  const coreValues = [
    { title: 'Dream with Purpose', desc: 'Bold visions rooted in humanitarian service and positive impact.', icon: '✨' },
    { title: 'Serve before Self', desc: 'Selfless leadership that elevates peers and community first.', icon: '🤲' },
    { title: 'Grow Relentlessly', desc: 'Continuous pursuit of mastery in emerging skills and tech.', icon: '📈' },
    { title: 'Act with Integrity', desc: 'Unyielding commitment to truth, ethics, and halal standards.', icon: '⚖️' },
    { title: 'Lead Together', desc: 'Synergistic teamwork where we rise by lifting everyone.', icon: '👥' },
    { title: 'Innovate with Courage', desc: 'Daring to challenge conventional norms and obsolete pathways.', icon: '💡' },
  ];

  return (
    <section className="section-padding bg-[#01140e] relative overflow-hidden border-b border-emerald-500/20">
      {/* Background ambient lighting */}
      <div className="absolute top-1/3 right-0 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none"></div>

      <div className="container-custom px-4 relative z-10">
        
        {/* Vision Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="mb-20"
        >
          <div className="flex items-center gap-4 mb-8">
            <div className="w-14 h-14 rounded-2xl bg-emerald-500/20 border border-emerald-400/30 flex items-center justify-center text-emerald-400 text-2xl">
              <FaEye />
            </div>
            <div>
              <span className="badge-emerald mb-1">Our North Star</span>
              <h2 className="text-3xl sm:text-4xl font-black text-white">Our Strategic Vision</h2>
            </div>
          </div>

          <div className="p-8 sm:p-12 rounded-3xl bg-gradient-to-b from-[#042e20]/90 to-[#021a12]/95 border border-emerald-500/30 backdrop-blur-xl shadow-[0_20px_45px_rgba(0,15,10,0.6)]">
            <h3 className="text-2xl sm:text-3xl font-black text-white mb-8 leading-snug">
              To become the world's most transformative youth empowerment movement, <span className="gradient-text">igniting from Pakistan.</span>
            </h3>
            <div className="space-y-4">
              {visionPoints.map((point, index) => (
                <div key={index} className="flex items-start gap-4 p-4 rounded-2xl bg-[#01140e] border border-emerald-500/20">
                  <div className="w-8 h-8 rounded-xl bg-white text-emerald-950 font-black text-sm flex items-center justify-center flex-shrink-0 shadow-md">
                    {index + 1}
                  </div>
                  <p className="text-sm sm:text-base text-emerald-100/90 font-medium leading-relaxed mt-0.5">
                    {point}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Mission Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.15 }}
          viewport={{ once: true }}
          className="mb-20"
        >
          <div className="flex items-center gap-4 mb-8">
            <div className="w-14 h-14 rounded-2xl bg-emerald-500/20 border border-emerald-400/30 flex items-center justify-center text-emerald-400 text-2xl">
              <FaRocket />
            </div>
            <div>
              <span className="badge-emerald mb-1">Execution Roadmap</span>
              <h2 className="text-3xl sm:text-4xl font-black text-white">Our Tactical Mission</h2>
            </div>
          </div>

          <div className="p-8 sm:p-12 rounded-3xl bg-gradient-to-b from-[#042e20]/90 to-[#021a12]/95 border border-emerald-500/30 backdrop-blur-xl shadow-[0_20px_45px_rgba(0,15,10,0.6)]">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {missionPoints.map((point, index) => (
                <div key={index} className="p-6 rounded-2xl bg-[#01140e] border border-emerald-500/20 flex flex-col justify-between">
                  <div>
                    <div className="w-12 h-12 rounded-xl bg-emerald-500/15 border border-emerald-400/30 flex items-center justify-center text-xl mb-4">
                      {point.icon}
                    </div>
                    <h4 className="text-lg font-bold text-white mb-2">{point.title}</h4>
                    <p className="text-xs sm:text-sm text-emerald-100/75 leading-relaxed">{point.desc}</p>
                  </div>
                  <span className="mt-4 pt-3 border-t border-emerald-500/15 text-[11px] font-black uppercase text-emerald-400 tracking-wider">
                    Pillar 0{index + 1}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Core Values */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true }}
        >
          <div className="text-center max-w-3xl mx-auto mb-12">
            <span className="badge-emerald mb-3 inline-flex">
              💎 Cultural DNA
            </span>
            <h2 className="text-3xl sm:text-4xl font-black text-white tracking-tight mb-3">Our Core Values</h2>
            <p className="text-sm sm:text-base text-emerald-100/80">
              The ethical bedrock defining how every DNAnian creates, collaborates, and builds legacy.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {coreValues.map((value, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.4, delay: index * 0.08 }}
                viewport={{ once: true }}
                className="p-7 rounded-2xl bg-gradient-to-b from-[#042e20]/80 to-[#021a12]/90 border border-emerald-500/25 hover:border-emerald-400/50 backdrop-blur-xl shadow-[0_15px_30px_rgba(0,0,0,0.4)] hover:-translate-y-1.5 transition-all duration-300"
              >
                <div className="text-4xl mb-4">{value.icon}</div>
                <h3 className="text-xl font-bold text-white mb-2">{value.title}</h3>
                <p className="text-xs sm:text-sm text-emerald-100/75 leading-relaxed">{value.desc}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>

      </div>
    </section>
  );
};

export default VisionMission;