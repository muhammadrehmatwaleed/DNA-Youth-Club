import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FaSearch, FaQuestionCircle, FaUserPlus, FaGraduationCap, FaGlobe, FaHandshake, FaPhoneAlt, FaEnvelope, FaWhatsapp } from 'react-icons/fa';
import { Link } from 'react-router-dom';
import FAQItem from '../components/FAQ/FAQItem';
import { faqs } from '../utils/constants';

const FAQPage = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [activeCategory, setActiveCategory] = useState('all');

  const categories = [
    { id: 'all', label: 'All Questions', count: faqs.length },
    { id: 'general', label: 'General', count: 5 },
    { id: 'membership', label: 'Membership', count: 6 },
    { id: 'programs', label: 'Programs', count: 5 },
    { id: 'vision', label: 'Vision & Mission', count: 3 },
    { id: 'partnerships', label: 'Partnerships', count: 2 }
  ];

  const filteredFAQs = faqs.filter(faq => {
    const matchesSearch = faq.question.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         faq.answer.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = activeCategory === 'all' || faq.category === activeCategory;
    return matchesSearch && matchesCategory;
  });

  const popularQuestions = [
    'What is DNA Youth Club?',
    'How can I join DNA Youth Club?',
    'Is it free to join?',
    'What kind of projects can I work on?',
    'Will I get a certificate?',
    'Do you offer online courses?'
  ];

  return (
    <div className="bg-[#021a12] text-white">
      {/* Hero Section */}
      <section className="py-20 bg-[#01140e] border-b border-emerald-500/20 relative overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center opacity-60 scale-105 pointer-events-none"
          style={{ backgroundImage: 'url(/images/faq1.jpeg)' }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#01140e]/85 via-[#021a12]/80 to-[#021a12] pointer-events-none"></div>
        <div className="absolute top-0 right-1/4 w-96 h-96 bg-emerald-500/20 rounded-full blur-3xl pointer-events-none"></div>
        <div className="container-custom px-4 relative z-10 text-center max-w-4xl mx-auto">
          <span className="badge-white mb-4 inline-flex shadow-[0_0_20px_rgba(255,255,255,0.3)]">
            💬 Knowledge & Support Base
          </span>
          <h1 className="text-4xl sm:text-6xl font-black text-white tracking-tight mb-6 drop-shadow-md">
            Frequently Asked <span className="gradient-text">Questions</span>
          </h1>
          <p className="text-base sm:text-xl text-white/90 leading-relaxed font-medium">
            Everything you need to know about joining, co-creating, earning, and building with DNA Youth Club.
          </p>

          {/* Search Box */}
          <div className="mt-8 max-w-2xl mx-auto relative">
            <FaSearch className="absolute left-5 top-1/2 transform -translate-y-1/2 text-emerald-400 text-sm" />
            <input
              type="text"
              placeholder="Search by keywords (e.g. membership, earning, certificate)..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-12 pr-6 py-4 bg-[#01140e] border border-emerald-500/30 rounded-2xl text-xs sm:text-sm text-white placeholder-emerald-100/40 focus:border-emerald-400 outline-none shadow-2xl"
            />
          </div>
        </div>
      </section>

      {/* Category Pills */}
      <section className="py-6 bg-[#01140e] border-b border-emerald-500/20 sticky top-20 z-20 backdrop-blur-xl bg-[#01140e]/95">
        <div className="container-custom px-4">
          <div className="flex items-center gap-2 overflow-x-auto justify-start md:justify-center pb-2 md:pb-0 scrollbar-thin">
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => setActiveCategory(category.id)}
                className={`px-4 py-2 rounded-xl text-xs font-black whitespace-nowrap transition-all duration-300 ${
                  activeCategory === category.id
                    ? 'bg-white text-emerald-950 shadow-[0_0_15px_rgba(255,255,255,0.35)]'
                    : 'bg-[#021a12] text-emerald-100/80 hover:text-white border border-emerald-500/20 hover:border-emerald-400/40'
                }`}
              >
                {category.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Popular Question Chips */}
      <section className="py-10 bg-[#021a12] border-b border-emerald-500/20">
        <div className="container-custom px-4 max-w-5xl mx-auto">
          <h3 className="text-xs font-black uppercase tracking-wider text-emerald-300 mb-4 text-center">
            Common Inquiries
          </h3>
          <div className="flex flex-wrap gap-2 justify-center">
            {popularQuestions.map((q, idx) => (
              <button
                key={idx}
                onClick={() => setSearchTerm(q)}
                className="px-3.5 py-1.5 rounded-full bg-[#01140e] border border-emerald-500/20 hover:border-emerald-400 text-xs text-emerald-100/90 hover:text-white transition-all text-left"
              >
                {q}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Questions Accordion List */}
      <section className="section-padding bg-[#021a12] relative overflow-hidden">
        <div className="container-custom px-4 max-w-4xl mx-auto relative z-10">
          
          <div className="flex justify-between items-center mb-8 pb-3 border-b border-emerald-500/20">
            <div>
              <h2 className="text-xl font-bold text-white">Questions & Answers</h2>
              <p className="text-xs text-emerald-100/70 mt-0.5">Showing {filteredFAQs.length} matching answers</p>
            </div>
            {searchTerm && (
              <button
                onClick={() => setSearchTerm('')}
                className="text-xs text-emerald-400 hover:text-white font-bold"
              >
                Clear Search
              </button>
            )}
          </div>

          {filteredFAQs.length === 0 ? (
            <div className="text-center py-16 bg-[#01140e] rounded-3xl border border-emerald-500/20 p-8">
              <div className="text-5xl mb-3">🔍</div>
              <h3 className="text-xl font-black text-white mb-1.5">No questions matched</h3>
              <p className="text-xs text-emerald-100/70 mb-4">Try different search keywords or select 'All Questions'.</p>
              <button
                onClick={() => { setSearchTerm(''); setActiveCategory('all'); }}
                className="px-4 py-2 bg-white text-emerald-950 font-black rounded-xl text-xs"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="space-y-4">
              {filteredFAQs.map((faq, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: index * 0.03 }}
                  viewport={{ once: true }}
                >
                  <FAQItem question={faq.question} answer={faq.answer} />
                </motion.div>
              ))}
            </div>
          )}

        </div>
      </section>

      {/* Live Support Strip */}
      <section className="section-padding bg-[#01140e] border-t border-emerald-500/20">
        <div className="container-custom px-4 max-w-5xl mx-auto text-center">
          <span className="badge-emerald mb-3 inline-flex">Direct Support</span>
          <h2 className="text-3xl sm:text-4xl font-black text-white mb-3">Still Have Questions?</h2>
          <p className="text-xs sm:text-sm text-emerald-100/80 mb-12 max-w-2xl mx-auto">
            Our member coordination desk is available across official channels to assist you with registration or partnerships.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-6 rounded-2xl bg-[#021a12] border border-emerald-500/20 text-center">
              <div className="w-12 h-12 rounded-2xl bg-[#01140e] border border-emerald-400/30 flex items-center justify-center text-emerald-400 text-xl mx-auto mb-4">
                <FaWhatsapp />
              </div>
              <h3 className="text-base font-bold text-white mb-1">WhatsApp Desk</h3>
              <p className="text-xs text-emerald-100/75 mb-4">+92 310 9585555</p>
              <a
                href="https://wa.me/923109585555"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-2.5 bg-emerald-500/20 hover:bg-emerald-500/30 text-emerald-300 font-bold rounded-xl text-xs inline-block transition-colors"
              >
                Chat on WhatsApp
              </a>
            </div>

            <div className="p-6 rounded-2xl bg-[#021a12] border border-emerald-500/20 text-center">
              <div className="w-12 h-12 rounded-2xl bg-[#01140e] border border-emerald-400/30 flex items-center justify-center text-emerald-400 text-xl mx-auto mb-4">
                <FaEnvelope />
              </div>
              <h3 className="text-base font-bold text-white mb-1">Email Helpline</h3>
              <p className="text-xs text-emerald-100/75 mb-4">info@dnayouthclub.com</p>
              <a
                href="mailto:info@dnayouthclub.com"
                className="w-full py-2.5 bg-emerald-500/20 hover:bg-emerald-500/30 text-emerald-300 font-bold rounded-xl text-xs inline-block transition-colors"
              >
                Send an Email
              </a>
            </div>

            <div className="p-6 rounded-2xl bg-[#021a12] border border-emerald-500/20 text-center">
              <div className="w-12 h-12 rounded-2xl bg-[#01140e] border border-emerald-400/30 flex items-center justify-center text-emerald-400 text-xl mx-auto mb-4">
                <FaPhoneAlt />
              </div>
              <h3 className="text-base font-bold text-white mb-1">Official Inquiry Form</h3>
              <p className="text-xs text-emerald-100/75 mb-4">Immediate ticket routing</p>
              <Link
                to="/contact"
                className="w-full py-2.5 bg-white text-emerald-950 hover:bg-emerald-50 font-black rounded-xl text-xs inline-block transition-colors shadow-sm"
              >
                Submit Inquiry →
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default FAQPage;