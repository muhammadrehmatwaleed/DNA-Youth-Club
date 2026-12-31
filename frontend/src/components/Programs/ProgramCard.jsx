import React from 'react';
import { motion } from 'framer-motion';
import { FaUsers, FaCalendar, FaArrowRight, FaCheckCircle } from 'react-icons/fa';
import { Link } from 'react-router-dom';

const ProgramCard = ({ program }) => {
  return (
    <motion.div
      whileHover={{ y: -6 }}
      className="rounded-3xl bg-gradient-to-b from-[#042e20]/95 to-[#021a12]/95 border border-white/20 hover:border-white/60 backdrop-blur-xl shadow-[0_15px_35px_rgba(0,0,0,0.6)] transition-all duration-300 h-full flex flex-col justify-between overflow-hidden group"
    >
      {/* Header */}
      <div className="p-7 pb-4">
        <div className="flex items-start justify-between gap-3 mb-4">
          <div className="w-14 h-14 rounded-2xl bg-white text-emerald-950 border border-white/60 flex items-center justify-center text-3xl shadow-md group-hover:scale-110 transition-transform duration-300">
            {program.icon}
          </div>
          <span className="text-[10px] font-black uppercase tracking-wider px-3 py-1 bg-white text-emerald-950 rounded-full border border-white shadow-sm">
            {program.category || 'Featured'}
          </span>
        </div>

        <h3 className="text-xl font-bold text-white mb-2 group-hover:text-emerald-300 transition-colors">
          {program.title}
        </h3>
        <p className="text-xs sm:text-sm text-emerald-100/75 leading-relaxed line-clamp-2 mb-4">
          {program.description}
        </p>
      </div>

      {/* Body: Skills / Modules */}
      <div className="px-7 py-2 flex-grow">
        <h4 className="text-xs font-black uppercase tracking-wider text-emerald-300 mb-3">Core Focus Modules</h4>
        <ul className="space-y-2 mb-5">
          {program.items?.slice(0, 3).map((item, index) => (
            <li key={index} className="flex items-start gap-2 text-xs text-emerald-100/85">
              <FaCheckCircle className="text-emerald-400 text-xs mt-0.5 flex-shrink-0" />
              <span className="leading-snug">{item}</span>
            </li>
          ))}
        </ul>

        {/* Stats strip */}
        <div className="flex items-center justify-between text-[11px] text-emerald-100/70 py-3 border-t border-emerald-500/15">
          <div className="flex items-center gap-1.5">
            <FaUsers className="text-emerald-400" />
            <span>150+ Cohort Seats</span>
          </div>
          <div className="flex items-center gap-1.5">
            <FaCalendar className="text-emerald-400" />
            <span>Weekly Pod Labs</span>
          </div>
        </div>
      </div>

      {/* Footer CTA */}
      <div className="p-7 pt-3">
        <Link
          to="/join"
          className="w-full py-3 bg-white text-emerald-950 hover:bg-emerald-50 font-black rounded-2xl text-xs flex items-center justify-center gap-2 transition-all duration-300 shadow-[0_0_15px_rgba(255,255,255,0.3)] hover:scale-[1.02]"
        >
          <span>Apply for This Pod</span>
          <FaArrowRight className="text-[10px]" />
        </Link>
      </div>
    </motion.div>
  );
};

export default ProgramCard;