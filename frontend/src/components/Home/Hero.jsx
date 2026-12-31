import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FaPlay, FaArrowRight, FaUsers, FaCity, FaGraduationCap, FaRocket, FaCheckCircle, FaStar } from 'react-icons/fa';

const Hero = () => {
  const [showFounderVideoOptions, setShowFounderVideoOptions] = useState(false);

  const founderVideos = {
    english: 'https://youtu.be/09XoN8LGe4Y?si=Y0qjB_X1j2b4rGrh',
    urdu: 'https://youtu.be/nXcsj8TBmjc?si=xrX9rC4noufNRq0E',
  };

  const quickStats = [
    { label: 'Active Members', value: '1,000+', icon: <FaUsers className="text-emerald-400" /> },
    { label: 'Cities Across Pakistan', value: '50+', icon: <FaCity className="text-emerald-400" /> },
    { label: 'Focus Industries', value: '85+', icon: <FaGraduationCap className="text-emerald-400" /> },
    { label: 'Live Ventures', value: '25+', icon: <FaRocket className="text-emerald-400" /> },
  ];

  return (
    <section className="relative min-h-[92vh] flex flex-col justify-center items-center overflow-hidden bg-[#021a12] pt-8 pb-16">
      {/* Background with Ambient Radial Glows & Grid Pattern */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div 
          className="w-full h-full bg-cover bg-center opacity-65 scale-105"
          style={{ backgroundImage: 'url(/images/hero1.jpeg)' }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#01140e]/80 via-[#021a12]/75 to-[#01140e]/95"></div>
        
        {/* Energetic Ambient Lights */}
        <div className="absolute -top-24 left-1/2 -translate-x-1/2 w-[700px] h-[350px] bg-emerald-500/25 rounded-full blur-[120px]"></div>
        <div className="absolute top-1/3 left-10 w-[350px] h-[350px] bg-emerald-600/20 rounded-full blur-[100px]"></div>
        <div className="absolute bottom-10 right-10 w-[400px] h-[400px] bg-emerald-400/20 rounded-full blur-[100px]"></div>
      </div>

      {/* Leader Badges Floating - Quaid-e-Azam (Left) */}
      <motion.div
        initial={{ opacity: 0, x: -40 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.9, delay: 0.2 }}
        className="hidden lg:flex flex-col items-center absolute top-24 left-6 xl:left-12 z-20"
      >
        <div className="p-1.5 rounded-2xl bg-white/20 backdrop-blur-xl shadow-[0_15px_35px_rgba(0,0,0,0.6)] border border-white/40 hover:border-white transition-all group">
          <div className="overflow-hidden rounded-xl w-24 h-32 xl:w-28 xl:h-36 relative bg-[#032318] border border-white/20">
            <img
              src="/images/quaid.png" 
              alt="Quaid-e-Azam Muhammad Ali Jinnah" 
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#01140e]/90 via-transparent to-transparent"></div>
          </div>
          <p className="text-[10px] xl:text-xs font-black text-center text-white mt-1.5 px-1 tracking-tight">Quaid-e-Azam</p>
          <p className="text-[9px] font-bold text-center text-white/90 -mt-0.5">Unity • Faith • Discipline</p>
        </div>
      </motion.div>

      {/* Leader Badges Floating - Allama Iqbal (Right) */}
      <motion.div
        initial={{ opacity: 0, x: 40 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.9, delay: 0.3 }}
        className="hidden lg:flex flex-col items-center absolute top-24 right-6 xl:right-12 z-20"
      >
        <div className="p-1.5 rounded-2xl bg-white/20 backdrop-blur-xl shadow-[0_15px_35px_rgba(0,0,0,0.6)] border border-white/40 hover:border-white transition-all group">
          <div className="overflow-hidden rounded-xl w-24 h-32 xl:w-28 xl:h-36 relative bg-[#032318] border border-white/20">
            <img
              src="/images/iqbal.png" 
              alt="Allama Muhammad Iqbal" 
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#01140e]/90 via-transparent to-transparent"></div>
          </div>
          <p className="text-[10px] xl:text-xs font-black text-center text-white mt-1.5 px-1 tracking-tight">Allama Iqbal</p>
          <p className="text-[9px] font-bold text-center text-white/90 -mt-0.5">Khudi • Vision • Shaheen</p>
        </div>
      </motion.div>

      {/* Main Hero Content */}
      <div className="relative z-20 container-custom px-4 text-center max-w-5xl mx-auto">
        
        {/* Bismillah Header */}
        <motion.div
          initial={{ opacity: 0, y: -15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="mb-6 pt-4"
        >
          <p className="text-white text-2xl sm:text-3xl md:text-4xl font-serif tracking-widest text-white font-bold mb-1 drop-shadow-md">
            بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ
          </p>
          <p className="text-xs sm:text-sm font-bold text-white/80 tracking-wider">
            In the name of Allah, the Most Gracious, the Most Merciful
          </p>
        </motion.div>

        {/* Live Pill Badge - 30% White Accent */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white text-emerald-950 text-xs sm:text-sm font-black mb-6 shadow-[0_0_25px_rgba(255,255,255,0.4)] border border-white/50"
        >
          <span className="flex h-2 w-2 relative">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-600 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-600"></span>
          </span>
          Pakistan's 1st Passion-Powered Youth Movement
        </motion.div>

        {/* DNA Emblem + Title */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="flex flex-col items-center justify-center mb-6"
        >
          <div className="relative mb-4">
            <div className="absolute -inset-2 bg-emerald-400/30 rounded-full blur-xl animate-pulse-glow"></div>
            <div className="relative w-20 h-20 sm:w-24 sm:h-24 rounded-full bg-white p-2.5 shadow-[0_0_35px_rgba(255,255,255,0.4)] border-2 border-emerald-400 flex items-center justify-center">
              <img
                src="/images/dnalogo.png" 
                alt="DNA Youth Club Logo" 
                className="w-full h-full object-contain"
              />
            </div>
          </div>

          <h1 className="text-4xl sm:text-6xl md:text-7xl font-black text-white tracking-tight leading-[1.05] max-w-4xl">
            Dream Big. <span className="gradient-text">Achieve Together.</span>
          </h1>
          <p className="mt-2 text-base sm:text-lg font-bold text-emerald-300 tracking-wide uppercase">
            Dream N Achieve (DNA) 🌟
          </p>
        </motion.div>

        {/* Core Mission Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-base sm:text-xl text-emerald-50/90 font-medium max-w-3xl mx-auto mb-8 leading-relaxed"
        >
          Building Pakistan's largest ecosystem to empower students and youth to discover their authentic passions, launch real-world ventures, and establish 100+ passion-based industries. Insha'Allah.
        </motion.p>

        {/* Action Buttons (20% White Primary + Dark Green Secondary) */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-14"
        >
          <Link 
            to="/join" 
            className="w-full sm:w-auto px-8 py-4 bg-white text-emerald-950 hover:bg-emerald-50 font-black rounded-2xl text-base sm:text-lg transition-all duration-300 shadow-[0_0_30px_rgba(255,255,255,0.4)] hover:shadow-[0_0_40px_rgba(255,255,255,0.6)] transform hover:-translate-y-1 flex items-center justify-center gap-3"
          >
            <span>Join the Club</span>
            <FaArrowRight className="text-sm" />
          </Link>

          <button
            type="button"
            onClick={() => setShowFounderVideoOptions((prev) => !prev)}
            className="w-full sm:w-auto px-7 py-4 bg-[#032318] hover:bg-[#063d2b] text-white font-bold rounded-2xl text-base sm:text-lg border border-emerald-500/40 hover:border-emerald-400 transition-all duration-300 shadow-[0_10px_30px_rgba(0,0,0,0.4)] transform hover:-translate-y-1 flex items-center justify-center gap-2.5 backdrop-blur-xl"
          >
            <div className="w-6 h-6 rounded-full bg-emerald-500 flex items-center justify-center text-white text-xs">
              <FaPlay className="ml-0.5" />
            </div>
            <span>Founder's Message</span>
          </button>
        </motion.div>

        {/* Video Options Modal / Dropdown */}
        {showFounderVideoOptions && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: -10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            className="mb-12 p-6 rounded-3xl bg-[#032318]/95 border border-emerald-500/40 backdrop-blur-2xl max-w-xl mx-auto shadow-[0_20px_50px_rgba(0,0,0,0.8)]"
          >
            <div className="flex items-center gap-4 mb-4 text-left">
              <img 
                src="/images/ceo dna.jpeg" 
                alt="Founder Aamir Shahzad"
                className="w-16 h-16 rounded-2xl object-cover border-2 border-emerald-400 shadow-md"
              />
              <div>
                <h4 className="text-lg font-black text-white">Mr. Aamir Shahzad</h4>
                <p className="text-xs text-emerald-300 font-semibold">Founder & CEO, DNA Youth Club</p>
                <p className="text-xs text-emerald-100/75 mt-0.5">From Classrooms to Careers — Watch the Vision</p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
              <a
                href={founderVideos.english}
                target="_blank"
                rel="noopener noreferrer"
                className="py-3 px-4 rounded-xl bg-white text-emerald-950 font-black text-sm hover:bg-emerald-50 flex items-center justify-center gap-2 shadow-md transition-all"
              >
                <FaPlay className="text-xs text-emerald-700" /> Watch English Dub
              </a>
              <a
                href={founderVideos.urdu}
                target="_blank"
                rel="noopener noreferrer"
                className="py-3 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-black text-sm flex items-center justify-center gap-2 shadow-md transition-all"
              >
                <FaPlay className="text-xs" /> Watch Urdu Dub
              </a>
            </div>
          </motion.div>
        )}

        {/* Quick Stats Strip (70% Dark Green / 30% White) */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-3.5 sm:gap-4 max-w-4xl mx-auto"
        >
          {quickStats.map((stat, index) => (
            <div 
              key={index}
              className="p-4 sm:p-5 rounded-2xl bg-gradient-to-b from-[#042e20]/95 to-[#021a12]/95 border border-white/20 hover:border-white/60 backdrop-blur-xl shadow-[0_15px_30px_rgba(0,0,0,0.6)] transition-all duration-300 hover:-translate-y-1 text-center group"
            >
              <div className="w-9 h-9 rounded-xl bg-white text-emerald-950 font-black shadow-md flex items-center justify-center mx-auto mb-2 text-sm border border-white/50 group-hover:scale-110 transition-transform">
                {stat.icon}
              </div>
              <div className="text-2xl sm:text-3xl font-black text-white mb-0.5 tracking-tight group-hover:text-emerald-300 transition-colors drop-shadow-sm">
                {stat.value}
              </div>
              <div className="text-[11px] sm:text-xs font-bold text-white/90 leading-tight">
                {stat.label}
              </div>
            </div>
          ))}
        </motion.div>

      </div>
    </section>
  );
};

export default Hero;
