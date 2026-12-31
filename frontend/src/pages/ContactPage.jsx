import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FaMapMarkerAlt, FaPhoneAlt, FaEnvelope, FaClock, FaWhatsapp, FaFacebook, FaInstagram, FaTwitter, FaLinkedin, FaCheckCircle, FaDirections } from 'react-icons/fa';
import ContactForm from '../components/Contact/ContactForm';

const ContactPage = () => {
  const [formSubmitted, setFormSubmitted] = useState(false);

  const contactInfo = [
    {
      icon: <FaMapMarkerAlt className="text-2xl text-emerald-400" />,
      title: 'Headquarters & Labs',
      details: ['17km Ferozepur Road, Lahore (Near Ring Road)', 'Jhang Road, Near Children Hospital, Faisalabad']
    },
    {
      icon: <FaPhoneAlt className="text-2xl text-emerald-400" />,
      title: 'Direct Helplines',
      details: ['+92 310 9585555 (Official WhatsApp)', '+92 322 8585555 (Desk)']
    },
    {
      icon: <FaEnvelope className="text-2xl text-emerald-400" />,
      title: 'Official Mailboxes',
      details: ['info@dnayouthclub.com', 'dnayouthclub@gmail.com']
    },
    {
      icon: <FaClock className="text-2xl text-emerald-400" />,
      title: 'Desk Operating Hours',
      details: ['Mon - Fri: 9:00 AM - 7:00 PM', 'Sat: 10:00 AM - 4:00 PM']
    }
  ];

  const socialMedia = [
    { icon: <FaWhatsapp />, name: 'WhatsApp', url: 'https://wa.me/923109585555' },
    { icon: <FaFacebook />, name: 'Facebook', url: 'https://www.facebook.com/share/1CLZFo56g8/' },
    { icon: <FaInstagram />, name: 'Instagram', url: 'https://www.instagram.com/dnayouthclub?igsh=MXB0Y3RjczMxNzMxNA==' },
    { icon: <FaTwitter />, name: 'Twitter', url: 'https://twitter.com/DNAYouthClub' },
    { icon: <FaLinkedin />, name: 'LinkedIn', url: 'https://linkedin.com/company/dnayouthclub' }
  ];

  return (
    <div className="bg-[#021a12] text-white">
      {/* Hero Section with Contact1 Background Image */}
      <section className="py-20 bg-[#01140e] border-b border-emerald-500/20 relative overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center opacity-60 scale-105 pointer-events-none"
          style={{ backgroundImage: 'url(/images/contact1.jpeg)' }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#01140e]/85 via-[#021a12]/80 to-[#021a12] pointer-events-none"></div>
        <div className="absolute top-0 right-1/4 w-96 h-96 bg-emerald-500/20 rounded-full blur-3xl pointer-events-none"></div>
        <div className="container-custom px-4 relative z-10 text-center max-w-4xl mx-auto">
          <span className="badge-white mb-4 inline-flex shadow-[0_0_20px_rgba(255,255,255,0.3)]">
            📬 Member & Partner Secretariat
          </span>
          <h1 className="text-4xl sm:text-6xl font-black text-white tracking-tight mb-6 drop-shadow-md">
            Get in <span className="gradient-text">Touch</span>
          </h1>
          <p className="text-base sm:text-xl text-white/90 leading-relaxed font-medium">
            Reach out for institutional partnerships, startup pitches, student onboarding support, or press relations.
          </p>
        </div>
      </section>

      {/* Contact Cards Grid (70% Dark Green / 30% White) */}
      <section className="section-padding bg-[#021a12] border-b border-emerald-500/20">
        <div className="container-custom px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            {contactInfo.map((info, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35, delay: index * 0.05 }}
                viewport={{ once: true }}
                className="p-6 rounded-3xl bg-gradient-to-b from-[#042e20]/95 to-[#021a12]/95 border border-white/20 hover:border-white/60 backdrop-blur-xl shadow-[0_15px_35px_rgba(0,0,0,0.6)]"
              >
                <div className="w-12 h-12 rounded-2xl bg-white text-emerald-950 border border-white/60 flex items-center justify-center mb-5 shadow-md">
                  {info.icon}
                </div>
                <h3 className="text-base font-bold text-white mb-2 drop-shadow-sm">{info.title}</h3>
                <div className="space-y-1">
                  {info.details.map((detail, idx) => (
                    <p key={idx} className="text-xs text-white/80 leading-relaxed">{detail}</p>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>

          {/* Social Channels Strip */}
          <div className="p-6 rounded-3xl bg-[#01140e] border border-emerald-500/20 flex flex-col sm:flex-row items-center justify-between gap-4">
            <span className="text-xs font-black uppercase tracking-wider text-emerald-300">
              Connect With Official Social Channels
            </span>
            <div className="flex items-center gap-3">
              {socialMedia.map((social, index) => (
                <a
                  key={index}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-xl bg-[#021a12] border border-emerald-500/25 hover:border-emerald-400 text-emerald-300 hover:text-white flex items-center justify-center text-sm transition-all hover:scale-110"
                  aria-label={social.name}
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Main Contact Form, Office Map & SLA */}
      <section className="section-padding bg-[#01140e] relative overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center opacity-15 mix-blend-overlay pointer-events-none"
          style={{ backgroundImage: 'url(/images/contact2.jpeg)' }}
        />
        <div className="container-custom px-4 max-w-6xl mx-auto relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-start">
            
            {/* Form Side */}
            <div className="p-8 sm:p-10 rounded-3xl bg-gradient-to-b from-[#042e20]/95 to-[#021a12]/95 border border-emerald-500/30 backdrop-blur-xl shadow-[0_20px_45px_rgba(0,15,10,0.6)]">
              <div className="mb-6 pb-4 border-b border-emerald-500/20">
                <span className="badge-emerald mb-2 inline-flex">Direct Dispatch</span>
                <h2 className="text-2xl sm:text-3xl font-black text-white">Send Us a Direct Message</h2>
                <p className="text-xs text-emerald-100/75 mt-1">Our secretariat logs every message and routes it to the concerned pod.</p>
              </div>

              {formSubmitted ? (
                <div className="text-center py-12">
                  <div className="w-16 h-16 rounded-full bg-white text-emerald-950 flex items-center justify-center text-2xl mx-auto mb-4 font-black shadow-lg">
                    ✓
                  </div>
                  <h3 className="text-xl font-bold text-white mb-2">Message Dispatched!</h3>
                  <p className="text-xs text-emerald-100/80 mb-6 max-w-sm mx-auto">
                    Thank you for reaching out. A representative will contact you via email or WhatsApp within 24 hours.
                  </p>
                  <button
                    onClick={() => setFormSubmitted(false)}
                    className="px-6 py-2.5 bg-white text-emerald-950 font-black rounded-xl text-xs"
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <ContactForm onSuccess={() => setFormSubmitted(true)} />
              )}
            </div>

            {/* Right Column: Office Location Map & WhatsApp */}
            <div className="space-y-6">
              
              {/* Office Location & Map Preview */}
              <div className="rounded-3xl bg-gradient-to-b from-[#042e20]/90 to-[#021a12]/95 border border-emerald-500/25 backdrop-blur-xl overflow-hidden shadow-xl">
                <div className="relative h-44 overflow-hidden border-b border-emerald-500/20">
                  <img 
                    src="/images/map.png" 
                    alt="DNA Youth Club Headquarters Map" 
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#021a12] via-transparent to-transparent"></div>
                  <div className="absolute bottom-3 left-4 flex items-center gap-2">
                    <span className="px-3 py-1 rounded-lg bg-[#01140e]/90 border border-emerald-400/40 text-emerald-300 text-[11px] font-black backdrop-blur-md">
                      📍 Lahore Main Campus
                    </span>
                  </div>
                </div>
                <div className="p-6">
                  <h4 className="text-base font-bold text-white mb-1.5">Visit Our Headquarters</h4>
                  <p className="text-xs text-emerald-100/75 mb-4 leading-relaxed">
                    17km Ferozepur Road, Lahore (Near Ring Road Interchange), Punjab, Pakistan.
                  </p>
                  <a
                    href="https://maps.google.com/?q=17km+Ferozepur+Road+Lahore+Pakistan"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full py-2.5 bg-[#01140e] border border-emerald-500/30 hover:border-emerald-400 text-white rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-2"
                  >
                    <FaDirections className="text-emerald-400" />
                    <span>Open in Google Maps</span>
                  </a>
                </div>
              </div>

              {/* Priority WhatsApp */}
              <div className="p-6 rounded-3xl bg-gradient-to-b from-[#042e20]/90 to-[#021a12]/95 border border-emerald-500/25 backdrop-blur-xl">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-10 h-10 rounded-2xl bg-emerald-500/20 text-emerald-300 flex items-center justify-center text-xl">
                    <FaWhatsapp />
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-white">Priority WhatsApp Desk</h3>
                    <p className="text-[11px] text-emerald-300">Instant direct assistance</p>
                  </div>
                </div>
                <a
                  href="https://wa.me/923109585555"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-3 bg-white text-emerald-950 hover:bg-emerald-50 font-black rounded-2xl text-xs flex items-center justify-center gap-2 transition-all shadow-[0_0_15px_rgba(255,255,255,0.3)]"
                >
                  <FaWhatsapp className="text-sm text-emerald-800" />
                  <span>Start WhatsApp Chat (+92 310 9585555)</span>
                </a>
              </div>

              {/* Service Level Agreement (SLA) */}
              <div className="p-6 rounded-3xl bg-[#01140e] border border-emerald-500/20">
                <h3 className="text-xs font-bold text-white mb-3 uppercase tracking-wider text-emerald-300">
                  Response Time Benchmarks
                </h3>
                <div className="space-y-2.5">
                  {[
                    { channel: 'WhatsApp Messages', time: 'Under 1 Hour', badge: 'Active' },
                    { channel: 'General Email Queries', time: 'Within 24 Hours', badge: 'Standard' },
                    { channel: 'Institutional MoU Proposals', time: 'Within 48 Hours', badge: 'Executive' }
                  ].map((sla, idx) => (
                    <div key={idx} className="p-2.5 rounded-xl bg-[#021a12] border border-emerald-500/15 flex items-center justify-between text-xs">
                      <div>
                        <span className="font-bold text-white">{sla.channel}</span>
                        <p className="text-[10px] text-emerald-300 mt-0.5">{sla.time}</p>
                      </div>
                      <span className="text-[9px] font-black px-2 py-0.5 bg-emerald-500/20 text-emerald-300 rounded-lg">
                        {sla.badge}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

            </div>

          </div>
        </div>
      </section>

      {/* Department Routing Directory */}
      <section className="section-padding bg-[#021a12] border-t border-emerald-500/20 relative overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center opacity-10 mix-blend-overlay pointer-events-none"
          style={{ backgroundImage: 'url(/images/contact2.jpeg)' }}
        />
        <div className="container-custom px-4 relative z-10">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="badge-emerald mb-3 inline-flex">Routing Directory</span>
            <h2 className="text-3xl font-black text-white mb-2">Departmental Desks</h2>
            <p className="text-xs sm:text-sm text-emerald-100/75">
              Contact specific units directly for streamlined resolution.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { title: 'Membership & Registrations', email: 'membership@dnayouthclub.com', desc: 'Queries regarding verified onboarding and cards.' },
              { title: 'Programs & Academy', email: 'programs@dnayouthclub.com', desc: 'Bootcamp curriculum, cohort schedules, and badges.' },
              { title: 'Partnerships & MoUs', email: 'partnerships@dnayouthclub.com', desc: 'University alliances and corporate CSR integrations.' },
              { title: 'Ventures Incubation', email: 'ventures@dnayouthclub.com', desc: 'Pitching startup concepts and equity co-creation.' },
              { title: 'Media & PR Relations', email: 'media@dnayouthclub.com', desc: 'Press interviews, event coverage, and broadcast kits.' },
              { title: 'PsyConnect Wellness Pod', email: 'psyconnect@dnayouthclub.com', desc: 'Confidential peer wellness sessions and support.' }
            ].map((dept, index) => (
              <div
                key={index}
                className="p-6 rounded-3xl bg-[#01140e] border border-emerald-500/20 hover:border-emerald-400/40 transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  <h3 className="text-base font-bold text-white mb-1.5">{dept.title}</h3>
                  <p className="text-xs text-emerald-100/70 mb-4 leading-relaxed">{dept.desc}</p>
                </div>
                <div className="pt-3 border-t border-emerald-500/15">
                  <a
                    href={`mailto:${dept.email}`}
                    className="text-xs font-bold text-emerald-300 hover:text-white transition-colors"
                  >
                    {dept.email} →
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default ContactPage;