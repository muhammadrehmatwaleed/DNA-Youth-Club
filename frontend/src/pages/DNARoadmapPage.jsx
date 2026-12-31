import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { 
  FaLightbulb, FaUsers, FaHandshake, FaGraduationCap, 
  FaRocket, FaChartLine, FaGlobe, FaHeart, FaArrowRight, FaCheckCircle
} from 'react-icons/fa';

const DNARoadmapPage = () => {
  const dnaExplanation = [
    {
      letter: 'D',
      word: 'Dream',
      meaning: 'Audacious Vision with Purpose',
      description: 'We dismantle self-limiting beliefs and encourage every young person to dream with measurable humanitarian impact.',
    },
    {
      letter: 'N',
      word: 'Network & Nurture',
      meaning: 'The Unstoppable Collaboration Bridge',
      description: 'Connecting you with team pods, executive mentors, and peer accountability to convert vision into execution.',
    },
    {
      letter: 'A',
      word: 'Achieve',
      meaning: 'Transforming Ideas into Real Ventures',
      description: 'Collaborative development resulting in live startups, freelancing clients, and sustainable halal income.',
    }
  ];

  const howItWorks = [
    {
      step: '01',
      title: 'Attend Live Discovery Session',
      description: 'Join an orientation workshop online or on your university campus to find your core passion pod.',
      icon: '🎓'
    },
    {
      step: '02',
      title: 'Register & Join an Industry Pod',
      description: 'Select your focus from 85+ industries and integrate into a live peer cohort with a dedicated mentor.',
      icon: '📝'
    },
    {
      step: '03',
      title: 'Co-Create, Launch & Monetize',
      description: 'Build real products, gain practical clients, and earn equity shares through our Zero Employee venture model.',
      icon: '🚀'
    }
  ];

  const benefits = [
    {
      icon: <FaLightbulb />,
      title: '85+ Passion Pods',
      description: 'Join domain-specific projects across tech, media, healthcare, business, and arts.'
    },
    {
      icon: <FaHandshake />,
      title: 'Zero Employee Framework',
      description: 'Become a co-creator and equity shareholder rather than a traditional employee.'
    },
    {
      icon: <FaChartLine />,
      title: 'Skill-to-Venture Pipeline',
      description: 'Streamlined pathway from foundational learning to immediate revenue generation.'
    },
    {
      icon: <FaGraduationCap />,
      title: 'Ultra-Affordable Bootcamps',
      description: 'Access 1,000+ top-tier courses via House of Wisdom at 90% below commercial rates.'
    },
    {
      icon: <FaRocket />,
      title: 'Startup Incubation',
      description: 'Convert raw concepts into viable commercial operations with structured legal and technical support.'
    },
    {
      icon: <FaGlobe />,
      title: 'International Reach',
      description: 'Participate in global youth delegations, remote cross-border teams, and international showcases.'
    },
    {
      icon: <FaUsers />,
      title: 'Nationwide Network',
      description: 'Tap into an active, motivated network spanning 50+ major cities across Pakistan.'
    },
    {
      icon: <FaHeart />,
      title: 'PsyConnect Wellness',
      description: 'Confidential peer wellness circles, mental resilience training, and psychological counseling.'
    }
  ];

  return (
    <div className="bg-[#021a12] text-white">
      {/* Header Banner */}
      <section className="py-20 bg-[#01140e] border-b border-emerald-500/20 relative overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center opacity-60 scale-105 pointer-events-none"
          style={{ backgroundImage: 'url(/images/roadmap.jpeg)' }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#01140e]/85 via-[#021a12]/80 to-[#021a12] pointer-events-none"></div>
        <div className="absolute top-0 right-1/3 w-96 h-96 bg-emerald-500/20 rounded-full blur-3xl pointer-events-none"></div>
        <div className="container-custom px-4 relative z-10 text-center max-w-4xl mx-auto">
          <span className="badge-white mb-4 inline-flex shadow-[0_0_20px_rgba(255,255,255,0.3)]">
            🧬 The Master Blueprint
          </span>
          <h1 className="text-4xl sm:text-6xl font-black text-white tracking-tight mb-6 drop-shadow-md">
            What is <span className="gradient-text">DNA Youth Club</span>?
          </h1>
          <p className="text-base sm:text-xl text-white/90 leading-relaxed font-medium">
            Pakistan’s premier passion-powered youth ecosystem — transforming aspirational students into skilled innovators and venture co-creators.
          </p>
        </div>
      </section>

      {/* DNA Breakdown Section */}
      <section className="section-padding bg-[#021a12] relative overflow-hidden border-b border-emerald-500/20">
        <div className="container-custom px-4 relative z-10">
          
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center max-w-3xl mx-auto mb-16"
          >
            <span className="badge-white mb-3 inline-flex shadow-[0_0_20px_rgba(255,255,255,0.3)]">The DNA Philosophy</span>
            <h2 className="text-3xl sm:text-4xl font-black text-white mb-4 drop-shadow-md">What Does DNA Stand For?</h2>
            <p className="text-sm sm:text-base text-white/85">
              Just as biological DNA carries the blueprint of living organisms, our DNA encodes purpose, resilience, and nation-building capability.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
            {dnaExplanation.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.15 }}
                viewport={{ once: true }}
                className="p-8 rounded-3xl bg-gradient-to-b from-[#042e20]/95 to-[#021a12]/95 border border-white/20 hover:border-white/60 backdrop-blur-xl shadow-[0_20px_45px_rgba(0,0,0,0.6)] transition-all duration-300 hover:-translate-y-2 text-center"
              >
                <div className="text-7xl font-black text-white drop-shadow-[0_0_25px_rgba(255,255,255,0.4)] mb-4">
                  {item.letter}
                </div>
                <h3 className="text-2xl font-black text-white mb-1.5">{item.word}</h3>
                <p className="text-xs font-black text-emerald-300 uppercase tracking-wider mb-4">{item.meaning}</p>
                <div className="h-0.5 w-12 bg-white/40 rounded-full mx-auto mb-4"></div>
                <p className="text-xs sm:text-sm text-white/80 leading-relaxed">{item.description}</p>
              </motion.div>
            ))}
          </div>

          <div className="p-8 sm:p-10 rounded-3xl bg-[#01140e] border border-white/20 text-center max-w-3xl mx-auto shadow-xl">
            <h3 className="text-xl sm:text-2xl font-black text-white mb-2">
              DNA = Dream N Achieve
            </h3>
            <p className="text-xs sm:text-sm text-white/85 leading-relaxed">
              Whether you want to build the next software platform, creative media house, educational venture, or community impact project — your journey begins with DNA Youth Club.
            </p>
          </div>

        </div>
      </section>

      {/* How It Works */}
      <section className="section-padding bg-[#01140e] relative overflow-hidden border-b border-emerald-500/20">
        <div className="container-custom px-4 relative z-10">
          
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="badge-white mb-3 inline-flex shadow-[0_0_20px_rgba(255,255,255,0.3)]">Simple 3-Step Process</span>
            <h2 className="text-3xl sm:text-4xl font-black text-white mb-3 drop-shadow-md">How It Works</h2>
            <p className="text-xs sm:text-sm text-white/80">
              Clear milestone progression from entry orientation to active venture co-creation.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {howItWorks.map((step, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.15 }}
                viewport={{ once: true }}
                className="p-8 rounded-3xl bg-gradient-to-b from-[#042e20]/95 to-[#021a12]/95 border border-white/20 hover:border-white/60 backdrop-blur-xl shadow-[0_15px_35px_rgba(0,0,0,0.6)] relative"
              >
                <div className="text-3xl mb-4">{step.icon}</div>
                <span className="text-[10px] font-black uppercase tracking-wider px-3 py-1 bg-white text-emerald-950 rounded-full border border-white shadow-sm mb-3 inline-block">
                  Step {step.step}
                </span>
                <h3 className="text-xl font-bold text-white mb-2.5 drop-shadow-sm">{step.title}</h3>
                <p className="text-xs sm:text-sm text-white/80 leading-relaxed">{step.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Grid */}
      <section className="section-padding bg-[#021a12] relative overflow-hidden border-b border-emerald-500/20">
        <div className="container-custom px-4 relative z-10">
          
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="badge-emerald mb-3 inline-flex">Ecosystem Advantage</span>
            <h2 className="text-3xl sm:text-4xl font-black text-white mb-3">
              What Makes DNA Youth Club <span className="gradient-text">Unique</span>?
            </h2>
            <p className="text-xs sm:text-sm text-emerald-100/80">
              Designed specifically to overcome systemic bottlenecks faced by Pakistani youth.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {benefits.map((benefit, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
                viewport={{ once: true }}
                className="p-6 rounded-2xl bg-[#01140e] border border-emerald-500/20 hover:border-emerald-400/40 transition-all hover:-translate-y-1"
              >
                <div className="text-emerald-400 text-2xl mb-4">{benefit.icon}</div>
                <h3 className="text-base font-bold text-white mb-2">{benefit.title}</h3>
                <p className="text-xs text-emerald-100/75 leading-relaxed">{benefit.description}</p>
              </motion.div>
            ))}
          </div>

        </div>
      </section>

      {/* CTA Bottom Banner */}
      <section className="section-padding bg-[#01140e] relative overflow-hidden">
        <div className="container-custom px-4 text-center relative z-10">
          <div className="p-10 sm:p-14 rounded-3xl bg-gradient-to-r from-[#032318] via-[#043d2b] to-[#032318] border border-emerald-400/40 shadow-[0_20px_50px_rgba(0,0,0,0.6)] max-w-3xl mx-auto">
            <h2 className="text-3xl sm:text-4xl font-black text-white mb-4">
              Ready to Join the Revolution?
            </h2>
            <p className="text-xs sm:text-base text-emerald-100/90 mb-8 leading-relaxed font-medium">
              If you dream for Pakistan, cherish ethical halal success, and possess fire in your soul — you belong in DNA Youth Club.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                to="/join"
                className="w-full sm:w-auto px-8 py-3.5 bg-white text-emerald-950 hover:bg-emerald-50 font-black rounded-2xl text-sm transition-all duration-300 shadow-[0_0_20px_rgba(255,255,255,0.35)]"
              >
                Join DNA Youth Club →
              </Link>
              <Link
                to="/programs"
                className="w-full sm:w-auto px-7 py-3.5 bg-[#01140e] text-white hover:bg-[#021a12] font-bold rounded-2xl text-sm border border-emerald-500/30 transition-all duration-300"
              >
                Explore Focus Areas
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default DNARoadmapPage;