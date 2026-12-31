import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaChevronDown, FaChevronUp, FaShare, FaCopy, FaCheck } from 'react-icons/fa';

const FAQItem = ({ question, answer }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [copied, setCopied] = useState(false);

  const copyToClipboard = () => {
    const text = `Q: ${question}\nA: ${answer}`;
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const shareQuestion = () => {
    if (navigator.share) {
      navigator.share({
        title: question,
        text: answer,
        url: window.location.href
      });
    } else {
      copyToClipboard();
    }
  };

  return (
    <div className="rounded-2xl bg-gradient-to-b from-[#042e20]/90 to-[#021a12]/95 border border-emerald-500/25 hover:border-emerald-400/40 backdrop-blur-xl transition-all duration-300 overflow-hidden shadow-[0_10px_30px_rgba(0,15,10,0.4)]">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full text-left p-6 sm:p-7 flex justify-between items-center focus:outline-none gap-4 group"
      >
        <div className="flex items-center gap-4">
          <div className="w-9 h-9 rounded-xl bg-[#01140e] border border-emerald-400/30 flex items-center justify-center text-emerald-400 text-xs font-black flex-shrink-0 shadow-inner group-hover:scale-105 transition-transform">
            Q
          </div>
          <h3 className="text-base sm:text-lg font-bold text-white group-hover:text-emerald-300 transition-colors">
            {question}
          </h3>
        </div>
        <div className="w-8 h-8 rounded-xl bg-white/10 flex items-center justify-center text-white text-xs flex-shrink-0 group-hover:bg-white group-hover:text-emerald-950 transition-all">
          {isOpen ? <FaChevronUp /> : <FaChevronDown />}
        </div>
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="overflow-hidden"
          >
            <div className="px-6 sm:px-7 pb-6 sm:pb-7 pt-0 border-t border-emerald-500/15">
              <div className="pt-4 flex items-start gap-4">
                <div className="w-9 h-9 rounded-xl bg-white text-emerald-950 flex items-center justify-center text-xs font-black flex-shrink-0 shadow-md">
                  A
                </div>
                <div className="flex-grow">
                  <p className="text-xs sm:text-sm text-emerald-100/90 leading-relaxed">{answer}</p>
                  
                  {/* Action Buttons */}
                  <div className="flex items-center gap-4 mt-5 pt-4 border-t border-emerald-500/15">
                    <button
                      onClick={shareQuestion}
                      className="flex items-center gap-1.5 text-xs text-emerald-100/70 hover:text-white font-bold transition-colors"
                    >
                      <FaShare className="text-[11px] text-emerald-400" />
                      <span>Share</span>
                    </button>
                    <button
                      onClick={copyToClipboard}
                      className="flex items-center gap-1.5 text-xs text-emerald-100/70 hover:text-white font-bold transition-colors"
                    >
                      {copied ? <FaCheck className="text-[11px] text-emerald-400" /> : <FaCopy className="text-[11px] text-emerald-400" />}
                      <span>{copied ? 'Copied!' : 'Copy'}</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default FAQItem;