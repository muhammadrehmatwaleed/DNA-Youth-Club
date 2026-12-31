import { motion } from 'framer-motion';
import { FaStar, FaQuoteLeft, FaCheckCircle, FaInstagram } from 'react-icons/fa';

const Testimonials = () => {
  const testimonials = [
    {
      name: 'Ali Raza',
      role: 'Full-Stack Developer & Freelancer',
      university: 'University of the Punjab',
      text: 'DNA Youth Club completely reshaped my trajectory. I mastered modern web development within a team pod and started earning over $1,200/mo while still in university.',
      rating: 5,
      city: 'Lahore'
    },
    {
      name: 'Fatima Khan',
      role: 'Founder, PsyConnect Chapter',
      university: 'GC University Faisalabad',
      text: 'The mental wellness support, structured peer community, and executive mentorship helped me build self-confidence and lead national youth initiatives.',
      rating: 5,
      city: 'Faisalabad'
    },
    {
      name: 'Ahmed Hassan',
      role: 'Startup Co-Creator & CEO',
      university: 'LUMS Graduate',
      text: 'I launched my first venture through DNA’s zero-employee co-creator pipeline. The ecosystem provided legal structure, technical team members, and real market traction!',
      rating: 5,
      city: 'Islamabad'
    }
  ];

  return (
    <section className="section-padding bg-[#021a12] relative overflow-hidden">
      {/* Background ambient picture & lighting */}
      <div 
        className="absolute inset-0 bg-cover bg-center opacity-55 scale-105 pointer-events-none"
        style={{ backgroundImage: 'url(/images/photos.jpeg)' }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-[#021a12]/85 via-[#01140e]/80 to-[#021a12]/95 pointer-events-none"></div>
      <div className="absolute -top-32 right-1/4 w-96 h-96 bg-emerald-500/15 rounded-full blur-3xl pointer-events-none"></div>

      <div className="container-custom px-4 relative z-10">
        
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <span className="badge-white mb-4 inline-flex shadow-[0_0_20px_rgba(255,255,255,0.3)]">
            🌟 Verified Impact
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-white tracking-tight mb-5 drop-shadow-md">
            What Our <span className="gradient-text">DNAnians</span> Say
          </h2>
          <p className="text-base sm:text-lg text-white/90 leading-relaxed font-medium">
            Real stories from young achievers who transformed their aspirations into sustainable careers.
          </p>
        </motion.div>

        {/* Testimonial Cards (70% Dark Green / 30% White) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.15 }}
              viewport={{ once: true }}
              className="p-8 rounded-3xl bg-gradient-to-b from-[#042e20]/95 to-[#021a12]/95 border border-white/20 hover:border-white/60 backdrop-blur-xl shadow-[0_20px_45px_rgba(0,0,0,0.6)] transition-all duration-300 hover:-translate-y-2 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-6">
                  {/* Avatar Initials Ring */}
                  <div className="w-14 h-14 rounded-2xl bg-white text-emerald-950 flex items-center justify-center font-black text-xl shadow-[0_0_20px_rgba(255,255,255,0.4)] border border-white/60">
                    {testimonial.name.split(' ').map(n => n[0]).join('')}
                  </div>
                  
                  {/* Rating Stars */}
                  <div className="flex items-center gap-1 bg-[#01140e] px-3 py-1.5 rounded-full border border-white/20">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <FaStar key={i} className="text-emerald-400 text-xs" />
                    ))}
                  </div>
                </div>

                <FaQuoteLeft className="text-2xl text-white/40 mb-4" />
                
                <p className="text-sm sm:text-base text-white leading-relaxed italic mb-6 font-medium">
                  "{testimonial.text}"
                </p>
              </div>

              {/* Author Details */}
              <div className="pt-5 border-t border-white/15 flex items-center justify-between">
                <div>
                  <h4 className="text-base font-black text-white flex items-center gap-1.5">
                    {testimonial.name}
                    <FaCheckCircle className="text-emerald-400 text-xs" title="Verified Member" />
                  </h4>
                  <p className="text-xs text-emerald-300 font-bold mt-0.5">{testimonial.role}</p>
                  <p className="text-[11px] text-white/70">{testimonial.university}</p>
                </div>
                <span className="text-[10px] font-black px-3 py-1 bg-white text-emerald-950 rounded-lg shadow-sm border border-white">
                  {testimonial.city}
                </span>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Live Community Banner */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3 }}
          viewport={{ once: true }}
          className="mt-16 p-8 sm:p-10 rounded-3xl bg-gradient-to-r from-[#032318] via-[#043323] to-[#032318] border border-emerald-400/30 shadow-[0_20px_50px_rgba(0,0,0,0.6)] backdrop-blur-2xl flex flex-col md:flex-row items-center justify-between gap-6"
        >
          <div className="flex items-center gap-5">
            <div className="w-16 h-16 rounded-2xl bg-white text-emerald-950 flex items-center justify-center text-3xl shadow-[0_0_25px_rgba(255,255,255,0.4)] flex-shrink-0">
              <FaInstagram />
            </div>
            <div>
              <h3 className="text-xl sm:text-2xl font-black text-white">Join 15,000+ Followers on Instagram</h3>
              <p className="text-xs sm:text-sm text-emerald-100/80 mt-1">Daily youth motivations, venture announcements, and live workshop recaps.</p>
            </div>
          </div>

          <a
            href="https://www.instagram.com/dnayouthclub?igsh=MXB0Y3RjczMxNzMxNA=="
            target="_blank"
            rel="noopener noreferrer"
            className="px-6 py-3.5 bg-white text-emerald-950 hover:bg-emerald-50 rounded-2xl text-xs sm:text-sm font-black transition-all duration-300 shadow-[0_0_20px_rgba(255,255,255,0.35)] whitespace-nowrap hover:scale-105"
          >
            Follow @dnayouthclub →
          </a>
        </motion.div>

      </div>
    </section>
  );
};

export default Testimonials;
