import React, { useMemo, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageCircle, X, Send, Bot } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import API_CONFIG from '../../config/api';

const quickPrompts = [
  'How can I join?',
  'Show programs',
  'How to contact?',
  'Explore ventures',
];

const routes = {
  join: '/join',
  programs: '/programs',
  contact: '/contact',
  media: '/media',
  about: '/about',
  faq: '/faqs',
  projects: '/projects',
  partnerships: '/partnerships',
};

const getAssistantReply = (text, pathname) => {
  const q = text.toLowerCase();

  if (q.includes('join') || q.includes('register') || q.includes('membership')) {
    return {
      text: 'You can join DNA Youth Club with 100% free lifetime membership on our registration portal.',
      route: routes.join,
      cta: 'Join DNA Free →',
    };
  }

  if (q.includes('program') || q.includes('training') || q.includes('learn') || q.includes('course')) {
    return {
      text: 'Explore our 5 flagship pods: House of Wisdom, PsyConnect, Video Pod, Digital Commerce, and Tourism Pod.',
      route: routes.programs,
      cta: 'View All Programs →',
    };
  }

  if (q.includes('contact') || q.includes('email') || q.includes('reach') || q.includes('whatsapp')) {
    return {
      text: 'Our secretariat operates 24/7. You can connect with our team directly via WhatsApp or email.',
      route: routes.contact,
      cta: 'Open Contact Desk →',
    };
  }

  if (q.includes('media') || q.includes('photos') || q.includes('gallery') || q.includes('video')) {
    return {
      text: 'Browse our official media archives, photo galleries, podcast episodes, and event highlights.',
      route: routes.media,
      cta: 'Open Media Vault →',
    };
  }

  if (q.includes('about') || q.includes('story') || q.includes('vision') || q.includes('team') || q.includes('founder')) {
    return {
      text: 'Read the founding manifesto, Quaid & Iqbal philosophy, and executive team behind DNA Youth Club.',
      route: routes.about,
      cta: 'About Our Vision →',
    };
  }

  if (q.includes('faq') || q.includes('question') || q.includes('help')) {
    return {
      text: 'We have compiled direct answers for common questions regarding onboarding, equity, and credentials.',
      route: routes.faq,
      cta: 'Browse All FAQs →',
    };
  }

  if (q.includes('project') || q.includes('venture') || q.includes('startup')) {
    return {
      text: 'Explore real youth-led commercial startups and co-creator enterprises in our live portfolio.',
      route: routes.projects,
      cta: 'Explore Portfolio →',
    };
  }

  if (q.includes('partner') || q.includes('collab') || q.includes('mou')) {
    return {
      text: 'Over 200+ universities and enterprises partner with DNA for student placements and research.',
      route: routes.partnerships,
      cta: 'Institutional Alliances →',
    };
  }

  return {
    text: 'I am here to guide you through DNA Youth Club. Try asking about joining, programs, ventures, or partnerships.',
    route: null,
    cta: null,
  };
};

const getRemoteAssistantReply = async (text) => {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), API_CONFIG.TIMEOUT || 15000);

  try {
    const response = await fetch(`${API_CONFIG.BASE_URL}${API_CONFIG.ENDPOINTS.AI_CHAT}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ message: text }),
      signal: controller.signal,
    });

    if (!response.ok) {
      return null;
    }

    const data = await response.json();
    if (data?.success && data?.source === 'huggingface' && data?.text) {
      return {
        text: data.text,
        route: null,
        cta: null,
      };
    }

    return null;
  } catch (error) {
    return null;
  } finally {
    clearTimeout(timer);
  }
};

const AIAssistant = () => {
  const { pathname } = useLocation();
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState('');
  const [typing, setTyping] = useState(false);
  const [messages, setMessages] = useState([
    {
      role: 'assistant',
      text: 'Assalam-o-Alaikum! I am your DNA ecosystem concierge. How can I assist your journey today?',
      route: null,
      cta: null,
    },
  ]);
  const scrollRef = useRef(null);

  const canSend = useMemo(() => input.trim().length > 0 && !typing, [input, typing]);

  const scrollToBottom = () => {
    if (scrollRef.current) {
      requestAnimationFrame(() => {
        scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
      });
    }
  };

  const sendMessage = async (text) => {
    const userText = (text || input).trim();
    if (!userText || typing) return;

    setMessages((prev) => [...prev, { role: 'user', text: userText }]);
    setInput('');
    setTyping(true);
    scrollToBottom();

    const remoteReply = await getRemoteAssistantReply(userText);
    const reply = remoteReply || getAssistantReply(userText, pathname);

    setTimeout(() => {
      setMessages((prev) => [...prev, { role: 'assistant', ...reply }]);
      setTyping(false);
      scrollToBottom();
    }, remoteReply ? 250 : 500);
  };

  return (
    <>
      <motion.button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="fixed bottom-5 right-5 z-[70] inline-flex h-14 w-14 items-center justify-center rounded-2xl border border-white/20 bg-white text-emerald-950 shadow-[0_0_25px_rgba(255,255,255,0.4)] backdrop-blur-md hover:scale-105 transition-transform"
        whileHover={{ scale: 1.08, y: -2 }}
        whileTap={{ scale: 0.95 }}
        aria-label="Toggle AI assistant"
      >
        {open ? <X size={22} className="font-black" /> : <MessageCircle size={22} className="font-black" />}
      </motion.button>

      <AnimatePresence>
        {open && (
          <motion.section
            initial={{ opacity: 0, y: 18, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.22, ease: 'easeOut' }}
            className="fixed bottom-24 right-5 z-[70] w-[92vw] max-w-sm overflow-hidden rounded-3xl border border-emerald-500/30 bg-[#021a12]/95 shadow-[0_20px_50px_rgba(0,15,10,0.8)] backdrop-blur-2xl"
          >
            {/* Header */}
            <header className="flex items-center justify-between border-b border-emerald-500/20 bg-[#01140e] px-4 py-3.5">
              <div className="flex items-center gap-2.5">
                <div className="rounded-xl bg-white text-emerald-950 p-1.5 font-black shadow-sm">
                  <Bot size={16} />
                </div>
                <div>
                  <p className="text-xs font-black text-white">DNA AI Concierge</p>
                  <p className="text-[10px] font-semibold text-emerald-300">Live Ecosystem Intelligence</p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="rounded-lg p-1 text-emerald-100/70 transition hover:bg-white/10 hover:text-white"
                aria-label="Close AI assistant"
              >
                <X size={16} />
              </button>
            </header>

            {/* Chat Body */}
            <div ref={scrollRef} className="max-h-[340px] space-y-3 overflow-y-auto px-4 py-4 scrollbar-thin">
              {messages.map((msg, idx) => (
                <motion.div
                  key={`${msg.role}-${idx}`}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.2 }}
                  className={`max-w-[88%] rounded-2xl px-3.5 py-2.5 text-xs leading-relaxed ${
                    msg.role === 'assistant'
                      ? 'mr-auto border border-emerald-500/25 bg-[#01140e] text-emerald-100/90 shadow-sm'
                      : 'ml-auto bg-white text-emerald-950 font-bold shadow-md'
                  }`}
                >
                  <p>{msg.text}</p>
                  {msg.route && msg.cta && (
                    <Link
                      to={msg.route}
                      className="mt-2.5 inline-block rounded-xl bg-emerald-500/20 border border-emerald-400/30 px-3 py-1.5 text-[11px] font-bold text-white transition hover:bg-emerald-500/30 hover:scale-105"
                      onClick={() => setOpen(false)}
                    >
                      {msg.cta}
                    </Link>
                  )}
                </motion.div>
              ))}

              {typing && (
                <div className="mr-auto inline-flex items-center gap-1.5 rounded-2xl border border-emerald-500/25 bg-[#01140e] px-3.5 py-2.5 text-xs text-emerald-300">
                  <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400"></span>
                  <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400 [animation-delay:120ms]"></span>
                  <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400 [animation-delay:220ms]"></span>
                </div>
              )}
            </div>

            {/* Footer Input */}
            <div className="border-t border-emerald-500/20 bg-[#01140e] px-3.5 pb-3.5 pt-2.5">
              <div className="mb-2.5 flex flex-wrap gap-1.5">
                {quickPrompts.map((prompt) => (
                  <button
                    key={prompt}
                    type="button"
                    onClick={() => sendMessage(prompt)}
                    className="rounded-lg border border-emerald-500/20 bg-[#021a12] px-2.5 py-1 text-[10px] font-bold text-emerald-100/80 transition hover:border-emerald-400/40 hover:text-white"
                  >
                    {prompt}
                  </button>
                ))}
              </div>
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  sendMessage();
                }}
                className="flex items-center gap-2"
              >
                <input
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Ask anything about DNA..."
                  className="min-w-0 flex-1 rounded-xl border border-emerald-500/30 bg-[#021a12] px-3 py-2 text-xs text-white placeholder:text-emerald-100/30 focus:border-emerald-400 outline-none"
                />
                <button
                  type="submit"
                  disabled={!canSend}
                  className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-white text-emerald-950 font-black transition hover:bg-emerald-50 disabled:cursor-not-allowed disabled:opacity-40 shadow-sm"
                  aria-label="Send message"
                >
                  <Send size={14} />
                </button>
              </form>
            </div>
          </motion.section>
        )}
      </AnimatePresence>
    </>
  );
};

export default AIAssistant;
