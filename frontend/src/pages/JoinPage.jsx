import React from 'react';
import { motion } from 'framer-motion';
import { FaUserPlus, FaCheckCircle, FaUsers, FaRocket, FaGraduationCap, FaHandshake, FaShieldAlt } from 'react-icons/fa';
import RegistrationForm from '../components/Join/RegistrationForm';

const JoinPage = () => {
  const benefits = [
    {
      icon: <FaGraduationCap className="text-2xl text-emerald-400" />,
      title: 'Practical Mentorship',
      description: 'Weekly direct guidance from seasoned industry founders and technology executives.'
    },
    {
      icon: <FaRocket className="text-2xl text-emerald-400" />,
      title: 'Real Venture Equity',
      description: 'Co-create commercial apps, media channels, and services with fair revenue distribution.'
    },
    {
      icon: <FaUsers className="text-2xl text-emerald-400" />,
      title: 'National Youth Network',
      description: 'Collaborate with thousands of ambitious Pakistani peers across 50+ cities.'
    },
    {
      icon: <FaHandshake className="text-2xl text-emerald-400" />,
      title: 'Verified Portfolios',
      description: 'Graduate with recognized proof-of-work, institutional letters, and global credentials.'
    }
  ];

  const requirements = [
    'Passion for continuous personal and professional development',
    'High commitment to collaborative teamwork and peer mentorship',
    'Ages between 13 and 35 years old',
    'Open to students and early-career youth of any academic discipline',
    'Internet connectivity for virtual co-creator pods',
    'Dedication to ethical conduct and national progress'
  ];

  return (
    <div className="bg-[#021a12] text-white">
      {/* Hero Section */}
      <section className="py-20 bg-[#01140e] border-b border-emerald-500/20 relative overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center opacity-60 scale-105 pointer-events-none"
          style={{ backgroundImage: 'url(/images/joinnow.jpeg)' }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#01140e]/85 via-[#021a12]/80 to-[#021a12] pointer-events-none"></div>
        <div className="absolute top-0 right-1/4 w-96 h-96 bg-emerald-500/20 rounded-full blur-3xl pointer-events-none"></div>
        <div className="container-custom px-4 relative z-10 text-center max-w-4xl mx-auto">
          <span className="badge-white mb-4 inline-flex shadow-[0_0_20px_rgba(255,255,255,0.3)]">
            🌟 100% Free Lifetime Membership
          </span>
          <h1 className="text-4xl sm:text-6xl font-black text-white tracking-tight mb-6 drop-shadow-md">
            Join the <span className="gradient-text">DNA Youth Movement</span>
          </h1>
          <p className="text-base sm:text-xl text-white/90 leading-relaxed font-medium">
            Unlock practical skills, structured co-creator opportunities, and an unstoppable peer network across Pakistan.
          </p>
        </div>
      </section>

      {/* Value Pillars */}
      <section className="section-padding bg-[#021a12] relative overflow-hidden border-b border-emerald-500/20">
        <div className="container-custom px-4 relative z-10">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="badge-emerald mb-3 inline-flex">Member Advantages</span>
            <h2 className="text-3xl sm:text-4xl font-black text-white mb-3">What You Gain as a DNAnian</h2>
            <p className="text-xs sm:text-sm text-emerald-100/80">
              An all-inclusive ecosystem engineered to bridge the gap between classroom theory and real-world prosperity.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {benefits.map((benefit, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: index * 0.08 }}
                viewport={{ once: true }}
                className="p-8 rounded-3xl bg-gradient-to-b from-[#042e20]/90 to-[#021a12]/95 border border-emerald-500/25 hover:border-emerald-400/50 backdrop-blur-xl shadow-[0_15px_35px_rgba(0,15,10,0.5)] transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  <div className="w-12 h-12 rounded-2xl bg-[#01140e] border border-emerald-400/30 flex items-center justify-center mb-6 shadow-inner">
                    {benefit.icon}
                  </div>
                  <h3 className="text-lg font-bold text-white mb-2">{benefit.title}</h3>
                  <p className="text-xs sm:text-sm text-emerald-100/75 leading-relaxed">{benefit.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Registration Form & Context */}
      <section className="section-padding bg-[#01140e] relative overflow-hidden">
        <div className="container-custom px-4 relative z-10 max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 items-start">
            
            {/* Form Column */}
            <div className="lg:col-span-2">
              <RegistrationForm />
            </div>

            {/* Sidebar Column */}
            <div className="space-y-6">
              
              {/* Requirements Card */}
              <div className="p-7 rounded-3xl bg-gradient-to-b from-[#042e20]/90 to-[#021a12]/95 border border-emerald-500/25 backdrop-blur-xl">
                <h3 className="text-base font-bold text-white mb-4 flex items-center gap-2">
                  <FaShieldAlt className="text-emerald-400 text-sm" />
                  <span>Prerequisites</span>
                </h3>
                <ul className="space-y-3">
                  {requirements.map((req, index) => (
                    <li key={index} className="flex items-start gap-2.5 text-xs text-emerald-100/85">
                      <FaCheckCircle className="text-emerald-400 text-xs mt-0.5 flex-shrink-0" />
                      <span>{req}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Next Steps Timeline */}
              <div className="p-7 rounded-3xl bg-gradient-to-b from-[#042e20]/90 to-[#021a12]/95 border border-emerald-500/25 backdrop-blur-xl">
                <h3 className="text-base font-bold text-white mb-4">Onboarding Flow</h3>
                <div className="space-y-4">
                  {[
                    { step: '01', title: 'Application Review', desc: 'Auto-verification of contact credentials.' },
                    { step: '02', title: 'WhatsApp Onboarding', desc: 'Welcome guidance sent to your number.' },
                    { step: '03', title: 'Pod Orientation', desc: 'Access to learning resources & weekly sessions.' },
                    { step: '04', title: 'Venture Pod Match', desc: 'Join project teams matching your passions.' }
                  ].map((item, index) => (
                    <div key={index} className="flex items-start gap-3">
                      <span className="w-7 h-7 rounded-xl bg-white text-emerald-950 font-black text-[11px] flex items-center justify-center flex-shrink-0 shadow-sm">
                        {item.step}
                      </span>
                      <div>
                        <h4 className="text-xs font-bold text-white">{item.title}</h4>
                        <p className="text-[11px] text-emerald-100/65 mt-0.5">{item.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

            </div>

          </div>
        </div>
      </section>

      {/* Community Guarantees */}
      <section className="section-padding bg-[#021a12] border-t border-emerald-500/20 text-center">
        <div className="container-custom px-4 max-w-4xl mx-auto">
          <span className="badge-emerald mb-3 inline-flex">The DNA Covenant</span>
          <h2 className="text-3xl sm:text-4xl font-black text-white mb-4">Our Founding Promise to You</h2>
          <p className="text-xs sm:text-sm text-emerald-100/80 mb-12 leading-relaxed max-w-2xl mx-auto">
            You will never walk alone. DNA provides the collective leverage, technical tools, and community backing you need to convert your talents into measurable impact.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                icon: '🤝',
                title: 'No Member Left Behind',
                description: 'Constant peer support, squad accountability, and senior mentor access.'
              },
              {
                icon: '🎯',
                title: 'Real Economic Value',
                description: 'Focused on tangible Halal earning, high-value skills, and venture equity.'
              },
              {
                icon: '🛡️',
                title: 'Strictly Non-Political',
                description: 'Purely focused on youth empowerment, digital commerce, and national prosperity.'
              }
            ].map((promise, index) => (
              <div key={index} className="p-6 rounded-2xl bg-[#01140e] border border-emerald-500/20 text-center">
                <div className="text-3xl mb-3">{promise.icon}</div>
                <h3 className="text-sm font-bold text-white mb-1.5">{promise.title}</h3>
                <p className="text-xs text-emerald-100/75 leading-relaxed">{promise.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default JoinPage;