import { motion } from 'framer-motion';
import { FaQuoteLeft, FaQuoteRight, FaAward, FaGraduationCap, FaMicrophone, FaUsers, FaCheckCircle, FaArrowRight } from 'react-icons/fa';
import { Link } from 'react-router-dom';

const FounderMessage = () => {
  const achievements = [
    { icon: <FaAward />, text: 'Gold Medalist & Best PR Person Award Holder' },
    { icon: <FaGraduationCap />, text: 'Media Researcher & Educationist' },
    { icon: <FaMicrophone />, text: 'Motivational Speaker & TV Host' },
    { icon: <FaUsers />, text: 'Youth Empowerment Strategist' }
  ];

  const promises = [
    'You will never be left to navigate the career path alone.',
    'You will always find a project team, guidance, and executive mentorship.',
    'You will discover your intrinsic worth and unlock monetizable talents.',
    'If you stay disciplined and consistent, you will transform your life.'
  ];

  return (
    <section className="section-padding bg-[#021a12] relative overflow-hidden border-b border-emerald-500/20">
      {/* Background ambient lighting */}
      <div className="absolute top-1/4 -left-20 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none"></div>
      
      <div className="container-custom px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <div className="flex flex-col lg:flex-row items-start gap-12 max-w-7xl mx-auto">
            
            {/* Founder Profile Card (Left - 1/3) */}
            <div className="w-full lg:w-1/3">
              <div className="p-6 rounded-3xl bg-gradient-to-b from-[#042e20]/90 to-[#021a12]/95 border border-emerald-500/30 backdrop-blur-xl shadow-[0_20px_45px_rgba(0,15,10,0.6)] text-center">
                
                {/* Image Container with Glow */}
                <div className="relative mb-5 mx-auto max-w-[260px]">
                  <div className="absolute -inset-2 bg-emerald-400/20 rounded-3xl blur-xl"></div>
                  <div className="relative rounded-2xl overflow-hidden shadow-2xl border-2 border-emerald-400/50">
                    <img 
                      src="/images/ceo dna.jpeg" 
                      alt="Mr. Aamir Shahzad - Founder & CEO"
                      className="w-full h-auto object-cover"
                    />
                  </div>
                </div>

                <h3 className="text-2xl font-black text-white">Mr. Aamir Shahzad</h3>
                <p className="text-xs font-black text-emerald-300 tracking-wider uppercase mt-1">Founder & CEO, DNA Youth Club</p>
                
                {/* Achievements List */}
                <div className="mt-6 pt-5 border-t border-emerald-500/20 space-y-2.5 text-left">
                  <h4 className="text-xs font-black text-white uppercase tracking-wider mb-3">Distinctions</h4>
                  {achievements.map((achievement, index) => (
                    <div 
                      key={index} 
                      className="flex items-center gap-3 p-3 rounded-xl bg-[#01140e] border border-emerald-500/20 text-xs text-emerald-100/90"
                    >
                      <div className="text-emerald-400 text-sm flex-shrink-0">{achievement.icon}</div>
                      <span className="font-semibold leading-tight">{achievement.text}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Founder Vision Message (Right - 2/3) */}
            <div className="w-full lg:w-2/3">
              <div className="p-8 sm:p-12 rounded-3xl bg-gradient-to-b from-[#042e20]/90 to-[#021a12]/95 border border-emerald-500/30 backdrop-blur-xl shadow-[0_20px_45px_rgba(0,15,10,0.6)] relative">
                
                <span className="badge-emerald mb-4 inline-flex">
                  🎙️ Message from the Founder
                </span>

                <h2 className="text-3xl sm:text-5xl font-black text-white tracking-tight mb-8 leading-tight">
                  From Vision to a <span className="gradient-text">National Revolution</span>
                </h2>

                <div className="space-y-6 text-sm sm:text-base text-emerald-100/85 leading-relaxed font-normal">
                  <p className="text-base sm:text-lg text-white font-medium">
                    <strong className="text-emerald-300">Every revolution begins with a question</strong> — mine was: <em className="text-emerald-200">"Why is the global digital economy advancing rapidly while millions of Pakistan's brightest youth are told to wait in queues for scarce employment?"</em>
                  </p>

                  <p>
                    <strong>DNA Youth Club</strong> is our definitive answer. It is not just a student union or a social club — it is a high-performance launchpad of human capability. Born from years of media, research, and grassroots youth leadership, DNA connects every aspirational dreamer to actionable, structured destiny through: <strong className="text-white">Practical Skills, Co-Creation & Purpose.</strong>
                  </p>

                  {/* Highlight Quote Box */}
                  <div className="p-6 sm:p-8 rounded-2xl bg-gradient-to-r from-[#032318] to-[#01140e] border-l-4 border-emerald-400 my-6 shadow-inner">
                    <h4 className="text-lg font-black text-white mb-2 flex items-center gap-2">
                      <span>🔥 Why We Exist</span>
                    </h4>
                    <p className="text-xs sm:text-sm text-emerald-100/90 leading-relaxed font-medium">
                      Degrees alone are no longer guarantees. Traditional roles are being disrupted by AI. But opportunity has not disappeared — it has evolved. With the right team pods, modern toolkits, and mentor networks, every young person in Pakistan can become an innovative earner and job-creator today.
                    </p>
                  </div>

                  <p>
                    Through our 85+ passion teams, ultra-affordable skill bootcamps, and PsyConnect wellness circles, we are replacing outdated job-seeking dependencies with an unstoppable mindset of venture ownership.
                  </p>

                  {/* Personal Promise */}
                  <div className="p-6 rounded-2xl bg-[#01140e] border border-emerald-500/25 my-6">
                    <h4 className="text-sm font-black text-white uppercase tracking-wider mb-4 flex items-center gap-2">
                      <span>🤝 My Personal Promise to You</span>
                    </h4>
                    <ul className="space-y-2.5">
                      {promises.map((promise, index) => (
                        <li key={index} className="flex items-start gap-2.5 text-xs sm:text-sm text-emerald-100/90">
                          <FaCheckCircle className="text-emerald-400 text-sm mt-0.5 flex-shrink-0" />
                          <span>{promise}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <p className="text-xl sm:text-2xl font-black text-white pt-2">
                    "This is not just a club. This is your ecosystem. Your community. Your DNA."
                  </p>

                  {/* Action */}
                  <div className="pt-6 border-t border-emerald-500/20 flex justify-end">
                    <Link
                      to="/join"
                      className="px-8 py-3.5 bg-white text-emerald-950 hover:bg-emerald-50 font-black rounded-2xl text-sm transition-all duration-300 shadow-[0_0_20px_rgba(255,255,255,0.35)] flex items-center gap-2"
                    >
                      <span>Join Our Mission</span>
                      <FaArrowRight className="text-xs" />
                    </Link>
                  </div>
                </div>

              </div>
            </div>

          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default FounderMessage;
