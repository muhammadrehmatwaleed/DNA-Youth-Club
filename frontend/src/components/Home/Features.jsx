import { motion } from 'framer-motion';
import { 
  FaUsers, FaGraduationCap, FaBriefcase, FaHandshake,
  FaLightbulb, FaGlobe, FaHeart, FaRocket, FaArrowRight
} from 'react-icons/fa';
import { Link } from 'react-router-dom';

const Features = () => {
  const features = [
    {
      icon: <FaUsers className="text-2xl text-emerald-300" />,
      title: 'Passion-Based Teams',
      description: 'Join collaborative project pods aligned with your innate talents across 85+ emerging industries.',
      badge: 'Core Model'
    },
    {
      icon: <FaGraduationCap className="text-2xl text-emerald-300" />,
      title: 'Affordable Learning',
      description: 'Access 1,000+ top-tier practical courses and bootcamps at 90% below commercial market rates.',
      badge: 'Skills Hub'
    },
    {
      icon: <FaBriefcase className="text-2xl text-emerald-300" />,
      title: 'Real-World Ventures',
      description: 'Gain real execution experience by working on live revenue-generating startups in our ecosystem.',
      badge: 'Execution'
    },
    {
      icon: <FaHandshake className="text-2xl text-emerald-300" />,
      title: 'Zero Employee Model',
      description: 'Become an equitable co-creator and venture shareholder, rather than just an hourly employee.',
      badge: 'Equity First'
    },
    {
      icon: <FaLightbulb className="text-2xl text-emerald-300" />,
      title: 'Startup Launchpad',
      description: 'Transform disruptive ideas into structured, pitch-ready businesses with 1-on-1 industry mentorship.',
      badge: 'Incubation'
    },
    {
      icon: <FaGlobe className="text-2xl text-emerald-300" />,
      title: 'National & Global Reach',
      description: 'Network with driven youth leaders across 50+ Pakistani cities, overseas diaspora, and mentors.',
      badge: 'Network'
    },
    {
      icon: <FaHeart className="text-2xl text-emerald-300" />,
      title: 'PsyConnect Wellness',
      description: 'Dedicated psychological well-being, mindfulness, and career counseling for balanced mental health.',
      badge: 'Wellness'
    },
    {
      icon: <FaRocket className="text-2xl text-emerald-300" />,
      title: 'Fast-Track Monetization',
      description: 'Rapid transition from foundational learner to empowered, halal earner in structured weeks.',
      badge: 'Growth'
    }
  ];

  return (
    <section className="section-padding bg-[#021a12] relative overflow-hidden">
      {/* Background Picture & Ambient Glows */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div 
          className="w-full h-full bg-cover bg-center opacity-55 scale-105"
          style={{ backgroundImage: 'url(/images/feature.jpeg)' }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#021a12]/85 via-[#01140e]/80 to-[#021a12]/95"></div>
        <div className="absolute top-1/2 left-0 -translate-y-1/2 w-96 h-96 bg-emerald-500/15 rounded-full blur-3xl"></div>
        <div className="absolute top-1/4 right-0 w-96 h-96 bg-emerald-400/15 rounded-full blur-3xl"></div>
      </div>

      <div className="container-custom relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.span 
            className="badge-white mb-4 inline-flex shadow-[0_0_20px_rgba(255,255,255,0.3)]"
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            ✨ The DNA Advantage
          </motion.span>
          <motion.h2 
            className="text-3xl sm:text-4xl md:text-5xl font-black text-white tracking-tight mb-5 drop-shadow-md"
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
          >
            Why DNA Youth Club is <span className="gradient-text">Different</span>
          </motion.h2>
          <motion.p 
            className="text-base sm:text-lg text-white/90 leading-relaxed font-medium"
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            We are not just another traditional organization. We are Pakistan's first passion-driven incubator where ambition turns into real impact.
          </motion.p>
        </div>

        {/* 8-Grid Bento Cards (70% Dark Green / 30% White) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.08 }}
              className="p-6 rounded-3xl bg-gradient-to-b from-[#042e20]/95 to-[#021a12]/95 border border-white/20 hover:border-white/60 backdrop-blur-xl shadow-[0_15px_35px_rgba(0,0,0,0.6)] hover:shadow-[0_20px_45px_rgba(0,0,0,0.8)] transition-all duration-300 hover:-translate-y-1.5 flex flex-col justify-between group"
            >
              <div>
                <div className="flex items-center justify-between mb-5">
                  <div className="w-12 h-12 rounded-2xl bg-white text-emerald-950 border border-white/60 flex items-center justify-center shadow-md group-hover:scale-110 transition-all duration-300">
                    {feature.icon}
                  </div>
                  <span className="text-[10px] font-black uppercase tracking-wider px-2.5 py-1 rounded-full bg-white text-emerald-950 border border-white shadow-sm">
                    {feature.badge}
                  </span>
                </div>

                <h3 className="text-xl font-bold text-white mb-2.5 group-hover:text-emerald-300 transition-colors drop-shadow-sm">
                  {feature.title}
                </h3>
                <p className="text-xs sm:text-sm text-white/80 leading-relaxed">
                  {feature.description}
                </p>
              </div>

              <div className="pt-5 mt-5 border-t border-white/15 flex items-center justify-between text-xs font-bold text-emerald-300 group-hover:text-white transition-colors">
                <span>Learn more</span>
                <FaArrowRight className="text-[10px] transform group-hover:translate-x-1 transition-transform" />
              </div>
            </motion.div>
          ))}
        </div>

        {/* Action Callout Banner */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mt-14 p-8 sm:p-10 rounded-3xl bg-gradient-to-r from-[#032318] via-[#043323] to-[#032318] border border-emerald-400/30 shadow-[0_25px_50px_rgba(0,0,0,0.6)] flex flex-col md:flex-row items-center justify-between gap-6 text-center md:text-left relative overflow-hidden"
        >
          <div className="relative z-10">
            <h3 className="text-2xl sm:text-3xl font-black text-white mb-2">
              Ready to turn your passion into a real career?
            </h3>
            <p className="text-sm sm:text-base text-emerald-100/80 max-w-2xl">
              Join hundreds of youth innovators building companies and learning high-income digital skills today.
            </p>
          </div>
          <Link
            to="/join"
            className="relative z-10 px-8 py-4 bg-white text-emerald-950 hover:bg-emerald-50 font-black rounded-2xl text-base transition-all duration-300 shadow-[0_0_30px_rgba(255,255,255,0.4)] whitespace-nowrap hover:scale-105"
          >
            Get Started Now →
          </Link>
        </motion.div>

      </div>
    </section>
  );
};

export default Features;
