import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { FaArrowRight, FaBookOpen, FaLightbulb, FaRocket, FaClock } from 'react-icons/fa';
import Hero from '../components/Home/Hero';
import Features from '../components/Home/Features';
import ComingSoon from '../components/Home/ComingSoon';
import Testimonials from '../components/Home/Testimonials';

const HomePage = () => {
  const insights = [
    {
      title: 'How to Turn Passion into a High-Income Profession',
      description: 'Learn step-by-step how DNA members monetize their innate gifts into thriving careers and ventures.',
      image: '/images/1_JdJwqPzAdME6_wj7vD0IFA.jpg',
      category: 'Playbook',
      readTime: '4 min read',
      icon: <FaLightbulb />,
      content: 'At DNA Youth Club, we dismantle the false choice between pursuing your passion and achieving financial stability. Through structured team pods, peer support, and digital scalability, our members transition from hobbyists to recognized industry leaders.'
    },
    {
      title: 'From College Student to Venture Founder: The Ali Story',
      description: 'How a 21-year-old student built a 15-person tech agency inside the DNA incubation ecosystem.',
      image: '/images/success_570x412-3.png',
      category: 'Success Story',
      readTime: '6 min read',
      icon: <FaRocket />,
      content: 'Ali joined DNA with raw technical skills but lacked venture structure. Within 18 months of collaborative development and mentorship, his venture secured clients across 5 countries and created jobs for 15 fellow DNAnians.'
    },
    {
      title: 'Top In-Demand Skills Shaping Pakistan in 2026',
      description: 'The highest-yield technical and creative skills DNA Youth Club teaches to youth nationwide.',
      image: '/images/Artboard-7-1.jpg',
      category: 'Future Skills',
      readTime: '5 min read',
      icon: <FaBookOpen />,
      content: 'The global marketplace rewards applied mastery in AI engineering, prompt design, full-stack product building, growth marketing, UI/UX architecture, and emotional intelligence. DNA equips members with these exact competencies.'
    }
  ];

  return (
    <div className="bg-[#021a12] text-white">
      <Hero />
      <Features />
      <ComingSoon />
      <Testimonials />

      {/* Latest Insights / Knowledge Hub Section */}
      <section className="section-padding bg-[#01140e] relative overflow-hidden">
        {/* Background photo & glow */}
        <div 
          className="absolute inset-0 bg-cover bg-center opacity-20 mix-blend-overlay pointer-events-none"
          style={{ backgroundImage: 'url(/images/blog.jpeg)' }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#021a12]/90 via-[#01140e]/85 to-[#021a12] pointer-events-none"></div>
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-emerald-500/10 rounded-full blur-[120px] pointer-events-none"></div>

        <div className="container-custom px-4 relative z-10">
          
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center max-w-3xl mx-auto mb-16"
          >
            <span className="badge-emerald mb-4 inline-flex">
              📚 Knowledge & Growth
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-white tracking-tight mb-5">
              Latest Insights & <span className="gradient-text">Updates</span>
            </h2>
            <p className="text-base sm:text-lg text-emerald-100/80 leading-relaxed">
              Actionable guides, inspiring founder journeys, and youth empowerment strategies.
            </p>
          </motion.div>

          {/* 3 Insight Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {insights.map((post, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.15 }}
                viewport={{ once: true }}
                className="rounded-3xl overflow-hidden bg-gradient-to-b from-[#042e20]/90 to-[#021a12]/95 border border-emerald-500/25 hover:border-emerald-400/50 backdrop-blur-xl shadow-[0_15px_35px_rgba(0,15,10,0.5)] transition-all duration-300 hover:-translate-y-2 flex flex-col justify-between group"
              >
                <div>
                  {/* Thumbnail Image */}
                  <div className="h-52 w-full overflow-hidden relative bg-[#032318]">
                    <img 
                      src={post.image} 
                      alt={post.title} 
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#021a12] via-transparent to-transparent"></div>
                    
                    <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-[#021a12]/90 backdrop-blur-md text-white border border-emerald-400/30 text-xs font-black">
                      {post.category}
                    </span>
                  </div>

                  {/* Content Body */}
                  <div className="p-6">
                    <div className="flex items-center gap-2 text-xs font-semibold text-emerald-300 mb-3">
                      <FaClock className="text-[11px]" />
                      <span>{post.readTime}</span>
                    </div>

                    <h3 className="text-xl font-bold text-white mb-3 group-hover:text-emerald-300 transition-colors leading-snug">
                      {post.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-emerald-100/75 leading-relaxed mb-4">
                      {post.description}
                    </p>

                    {/* Expandable Details */}
                    <details className="group/details">
                      <summary className="text-xs font-black text-white hover:text-emerald-300 transition-colors cursor-pointer list-none flex items-center gap-1.5 pt-2 border-t border-emerald-500/20">
                        <span>Read Full Insight</span>
                        <FaArrowRight className="text-[10px] transform group-open/details:rotate-90 transition-transform" />
                      </summary>
                      <div className="mt-3 p-4 rounded-xl bg-[#01140e] border border-emerald-500/20 text-xs text-emerald-100/85 leading-relaxed">
                        {post.content}
                      </div>
                    </details>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

        </div>
      </section>

      {/* Global Movement High-Impact CTA Section */}
      <section className="section-padding bg-[#021a12] relative overflow-hidden border-t border-emerald-500/20">
        <div className="container-custom px-4 text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
            className="p-10 sm:p-16 rounded-3xl bg-gradient-to-r from-[#032318] via-[#043d2b] to-[#032318] border border-emerald-400/40 shadow-[0_25px_60px_rgba(0,0,0,0.7)] max-w-4xl mx-auto backdrop-blur-2xl"
          >
            <span className="badge-white mb-5 inline-flex">
              🌟 Take Action Today
            </span>
            <h2 className="text-3xl sm:text-5xl font-black text-white tracking-tight mb-5 leading-tight">
              Ready to Shape Pakistan's Youth Future?
            </h2>
            <p className="text-base sm:text-xl text-emerald-100/90 max-w-2xl mx-auto mb-10 leading-relaxed font-medium">
              Join thousands of driven students, innovators, and mentors across 50+ cities who are building their dreams with DNA Youth Club.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link 
                to="/join" 
                className="w-full sm:w-auto px-9 py-4 bg-white text-emerald-950 hover:bg-emerald-50 font-black rounded-2xl text-base sm:text-lg transition-all duration-300 shadow-[0_0_30px_rgba(255,255,255,0.4)] hover:scale-105"
              >
                Join DNA Youth Club →
              </Link>
              <Link 
                to="/contact" 
                className="w-full sm:w-auto px-8 py-4 bg-[#01140e]/80 hover:bg-[#01140e] text-white font-bold rounded-2xl text-base sm:text-lg border border-emerald-400/40 transition-all duration-300 hover:border-white/60"
              >
                Get in Touch
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;