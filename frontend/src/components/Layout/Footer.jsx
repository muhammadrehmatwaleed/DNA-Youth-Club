import { Link } from 'react-router-dom';
import { 
  FaFacebook, FaTwitter, FaInstagram, FaYoutube, 
  FaLinkedin, FaWhatsapp, FaMapMarkerAlt, FaPhone, FaEnvelope,
  FaArrowUp, FaPaperPlane
} from 'react-icons/fa';

const Footer = () => {
  const quickLinks = [
    { name: 'Home', path: '/' },
    { name: 'About Us', path: '/about' },
    { name: 'What is DNA', path: '/what-is-dna' },
    { name: 'Focus Areas', path: '/programs' },
    { name: 'Impact Partners', path: '/partnerships' },
    { name: 'Our Ventures', path: '/projects' },
    { name: 'Media Hub', path: '/media' },
    { name: 'FAQs', path: '/faqs' },
    { name: 'Join Club', path: '/join' },
    { name: 'Contact', path: '/contact' }
  ];

  const focusAreas = [
    'Entrepreneurship & Startups',
    'AI & Emerging Technology',
    'Media & Communication',
    'Affordable Skill Learning',
    'Mental Wellness (PsyConnect)',
    'Global Youth Network',
    'Creative Arts & Design',
    'E-Commerce & Digital Growth'
  ];

  const socialLinks = [
    { icon: <FaFacebook />, name: 'Facebook', url: 'https://www.facebook.com/share/1CLZFo56g8/' },
    { icon: <FaInstagram />, name: 'Instagram', url: 'https://www.instagram.com/dnayouthclub?igsh=MXB0Y3RjczMxNzMxNA==' },
    { icon: <FaTwitter />, name: 'Twitter', url: '#' },
    { icon: <FaYoutube />, name: 'YouTube', url: 'https://youtube.com/@toppakistanmedia?si=FT4AMavoKLQxQlW5' },
    { icon: <FaLinkedin />, name: 'LinkedIn', url: '#' },
    { icon: <FaWhatsapp />, name: 'WhatsApp', url: 'https://wa.me/923109585555' }
  ];

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#01140e] text-white border-t border-emerald-500/20 relative overflow-hidden">
      {/* Subtle top ambient emerald glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 h-1 bg-gradient-to-r from-transparent via-emerald-400/60 to-transparent"></div>
      
      {/* Background ambient lighting */}
      <div className="absolute -bottom-32 -left-32 w-96 h-96 bg-emerald-600/10 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute -top-32 -right-32 w-96 h-96 bg-emerald-400/5 rounded-full blur-3xl pointer-events-none"></div>

      {/* Main Footer Content */}
      <div className="container-custom px-4 py-16 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
          
          {/* Column 1: Brand & Identity (4 cols) */}
          <div className="lg:col-span-4 space-y-5">
            <Link to="/" className="flex items-center space-x-3 group inline-flex">
              <div className="h-12 w-12 flex items-center justify-center rounded-2xl bg-white p-2 shadow-[0_0_20px_rgba(16,185,129,0.35)]">
                <img 
                  src="/images/dnalogo.png" 
                  alt="DNA Youth Club" 
                  className="h-full w-full object-contain"
                />
              </div>
              <div>
                <h3 className="text-2xl font-black text-white tracking-tight">DNA Youth Club</h3>
                <p className="text-xs font-extrabold text-emerald-300 tracking-widest uppercase">Dream N Achieve 🌟</p>
              </div>
            </Link>

            <p className="text-emerald-100/80 text-sm leading-relaxed max-w-sm">
              Pakistan's #1 Passion-Based Youth Movement. Empowering 100,000+ students and young innovators to turn passions into high-growth ventures and sustainable careers.
            </p>

            {/* Social Icons */}
            <div className="pt-2 flex flex-wrap gap-2.5">
              {socialLinks.map((social, index) => (
                <a
                  key={index}
                  href={social.url}
                  className="w-10 h-10 rounded-xl bg-[#032318] border border-emerald-500/30 flex items-center justify-center text-emerald-300 hover:text-white hover:bg-emerald-600 hover:border-emerald-400 hover:shadow-[0_0_15px_rgba(16,185,129,0.5)] hover:-translate-y-1 transition-all duration-300 text-base"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.name}
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Column 2: Quick Links (2.5 cols) */}
          <div className="lg:col-span-3 space-y-4">
            <h4 className="text-sm font-extrabold tracking-wider uppercase text-white flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-emerald-400"></span> Quick Links
            </h4>
            <div className="grid grid-cols-2 gap-2.5">
              {quickLinks.map((link, index) => (
                <Link
                  key={index}
                  to={link.path}
                  className="text-emerald-100/75 hover:text-white hover:translate-x-1 transition-all text-xs font-semibold block py-1"
                >
                  → {link.name}
                </Link>
              ))}
            </div>
          </div>

          {/* Column 3: Focus Areas (2.5 cols) */}
          <div className="lg:col-span-2 space-y-4">
            <h4 className="text-sm font-extrabold tracking-wider uppercase text-white flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-emerald-400"></span> Focus Areas
            </h4>
            <div className="space-y-2">
              {focusAreas.slice(0, 5).map((area, index) => (
                <div key={index} className="text-emerald-100/75 text-xs font-medium">
                  • {area}
                </div>
              ))}
            </div>
          </div>

          {/* Column 4: Newsletter & Contact (3 cols) */}
          <div className="lg:col-span-3 space-y-4">
            <h4 className="text-sm font-extrabold tracking-wider uppercase text-white flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-emerald-400"></span> Contact HQ
            </h4>
            
            <div className="space-y-2.5 text-xs text-emerald-100/80">
              <div className="flex items-start gap-2.5">
                <FaMapMarkerAlt className="text-emerald-400 text-sm mt-0.5 flex-shrink-0" />
                <span>17km Ferozepur Road, Lahore, Pakistan</span>
              </div>
              <div className="flex items-center gap-2.5">
                <FaPhone className="text-emerald-400 flex-shrink-0" />
                <a href="tel:+923109585555" className="hover:text-white font-bold text-emerald-200">+92 310 9585555</a>
              </div>
              <div className="flex items-center gap-2.5">
                <FaEnvelope className="text-emerald-400 flex-shrink-0" />
                <a href="mailto:dnayouthclub@gmail.com" className="hover:text-white">dnayouthclub@gmail.com</a>
              </div>
            </div>

            {/* Newsletter Subscription */}
            <div className="pt-3">
              <p className="text-xs font-bold text-white mb-2">Join Our Newsletter</p>
              <form 
                onSubmit={(e) => {
                  e.preventDefault();
                  alert('Thank you for subscribing to DNA Youth Club updates!');
                }}
                className="flex items-center gap-1.5"
              >
                <input
                  type="email"
                  placeholder="Enter email..."
                  required
                  className="w-full px-3 py-2 bg-[#022318] border border-emerald-500/30 rounded-xl text-xs text-white placeholder-emerald-200/40 focus:outline-none focus:border-emerald-400"
                />
                <button 
                  type="submit"
                  className="px-3.5 py-2 bg-white text-emerald-950 hover:bg-emerald-50 rounded-xl text-xs font-black transition-all shadow-[0_0_15px_rgba(255,255,255,0.3)] flex-shrink-0"
                >
                  <FaPaperPlane />
                </button>
              </form>
            </div>

          </div>

        </div>
      </div>

      {/* Bottom Bar with 80% Dark / 20% White Harmony */}
      <div className="border-t border-emerald-500/15 bg-[#010f0b]">
        <div className="container-custom px-4 py-5">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-xs font-medium text-emerald-100/70">
            <p className="text-center md:text-left">
              © {new Date().getFullYear()} <span className="text-white font-bold">DNA Youth Club</span>. All rights reserved. Dream Big. Achieve Together.
            </p>
            <div className="flex space-x-6">
              <Link to="/about" className="hover:text-white transition-colors">
                About DNA
              </Link>
              <Link to="/what-is-dna" className="hover:text-white transition-colors">
                Roadmap
              </Link>
              <Link to="/contact" className="hover:text-white transition-colors">
                Support
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Back to Top Floating Button */}
      <button
        onClick={scrollToTop}
        className="fixed bottom-6 right-6 w-11 h-11 bg-white text-emerald-950 rounded-2xl flex items-center justify-center shadow-[0_0_25px_rgba(255,255,255,0.4)] hover:scale-110 transition-all duration-300 z-40 font-black border border-emerald-200"
        title="Back to Top"
        aria-label="Scroll to top"
      >
        <FaArrowUp className="text-sm" />
      </button>
    </footer>
  );
};

export default Footer;
