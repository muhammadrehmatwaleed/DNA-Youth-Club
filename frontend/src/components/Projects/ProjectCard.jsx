import React from 'react';
import { motion } from 'framer-motion';
import { FaExternalLinkAlt, FaUsers, FaCalendar, FaChartLine, FaLightbulb, FaArrowRight } from 'react-icons/fa';
import { Link } from 'react-router-dom';

const ProjectCard = ({ project }) => {
  const getIndustryIcon = (industry) => {
    switch(industry) {
      case 'Education': return '📚';
      case 'Psychology & Wellness': return '❤️';
      case 'Media / YouTube Channel': return '🎥';
      case 'E-commerce': return '🛒';
      case 'Travel & Tourism': return '✈️';
      case 'Media Production': return '🎬';
      case 'Social Welfare': return '🤝';
      default: return '🚀';
    }
  };

  return (
    <motion.div
      whileHover={{ y: -6 }}
      className="rounded-3xl bg-gradient-to-b from-[#042e20]/90 to-[#021a12]/95 border border-emerald-500/25 hover:border-emerald-400/50 backdrop-blur-xl shadow-[0_15px_35px_rgba(0,15,10,0.5)] transition-all duration-300 h-full flex flex-col justify-between overflow-hidden group"
    >
      {/* Header */}
      <div className="p-7 pb-4">
        <div className="flex items-start justify-between gap-3 mb-4">
          <div className="w-14 h-14 rounded-2xl bg-[#01140e] border border-emerald-400/30 flex items-center justify-center text-3xl shadow-inner group-hover:scale-110 transition-transform duration-300">
            {getIndustryIcon(project.industry)}
          </div>
          <span className="text-[10px] font-black uppercase tracking-wider px-3 py-1 bg-emerald-400/15 rounded-full text-emerald-300 border border-emerald-400/30">
            {project.status}
          </span>
        </div>

        <h3 className="text-xl font-bold text-white mb-2 group-hover:text-emerald-300 transition-colors">
          {project.name}
        </h3>
        <p className="text-xs sm:text-sm text-emerald-100/75 leading-relaxed line-clamp-2 mb-4">
          {project.description}
        </p>

        <span className="text-[11px] font-extrabold px-3 py-1 rounded-lg bg-[#01140e] border border-emerald-500/20 text-emerald-300 inline-block">
          {project.industry}
        </span>
      </div>

      {/* Features */}
      <div className="px-7 py-2 flex-grow">
        <h4 className="text-xs font-black uppercase tracking-wider text-emerald-300 mb-2.5">Key Deliverables</h4>
        <div className="space-y-1.5 mb-4">
          {project.features?.slice(0, 3).map((feature, index) => (
            <div key={index} className="flex items-center gap-2 text-xs text-emerald-100/80">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>
              <span className="truncate">{feature}</span>
            </div>
          ))}
        </div>

        {/* Small stats strip */}
        <div className="grid grid-cols-2 gap-3 py-3 border-t border-emerald-500/15">
          <div className="p-2.5 rounded-xl bg-[#01140e] border border-emerald-500/15 text-center">
            <div className="text-[10px] font-semibold text-emerald-100/60 uppercase">Team Size</div>
            <div className="text-xs font-black text-white mt-0.5">20+ DNAnians</div>
          </div>
          <div className="p-2.5 rounded-xl bg-[#01140e] border border-emerald-500/15 text-center">
            <div className="text-[10px] font-semibold text-emerald-100/60 uppercase">Venture Status</div>
            <div className="text-xs font-black text-emerald-300 mt-0.5">Co-Creator Pod</div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="p-7 pt-3">
        <Link
          to="/join"
          className="w-full py-3 bg-white text-emerald-950 hover:bg-emerald-50 font-black rounded-2xl text-xs flex items-center justify-center gap-2 transition-all duration-300 shadow-[0_0_15px_rgba(255,255,255,0.3)] hover:scale-[1.02]"
        >
          <span>Join This Venture</span>
          <FaArrowRight className="text-[10px]" />
        </Link>
      </div>
    </motion.div>
  );
};

export default ProjectCard;