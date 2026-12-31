import { useState, useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { FaBars, FaTimes, FaFacebook, FaTwitter, FaInstagram, FaYoutube, FaWhatsapp, FaLock, FaSignOutAlt, FaUsers, FaTachometerAlt, FaUpload, FaFolderOpen, FaChevronDown, FaArrowRight } from 'react-icons/fa';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [isAdmin, setIsAdmin] = useState(false);
  const [openDropdown, setOpenDropdown] = useState(null);
  const [openMobileDropdown, setOpenMobileDropdown] = useState(null);
  const dropdownRef = useRef(null);
  const location = useLocation();

  useEffect(() => {
    const adminStatus = localStorage.getItem('isAdmin') === 'true';
    setIsAdmin(adminStatus);
  }, [location]);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 15);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setOpenDropdown(null);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  useEffect(() => {
    setOpenDropdown(null);
    setOpenMobileDropdown(null);
    setIsOpen(false);
  }, [location]);

  const handleAdminLogout = () => {
    localStorage.removeItem('isAdmin');
    localStorage.removeItem('adminUsername');
    setIsAdmin(false);
    window.location.href = '/';
    alert('Successfully logged out from admin panel');
  };

  const navItems = [
    { name: 'Home', path: '/' },
    { 
      name: 'About Us', 
      path: '/about',
      subItems: [
        { name: "Founder's Message", path: '/about/foundermessage' },
        { name: 'Our Team', path: '/about/team' },
        { name: 'Mission & Core Values', path: '/about/visionmission' },
        { name: 'Our Story', path: '/about/story' },
      ]
    },
    { name: 'About DNA', path: '/what-is-dna' },
    { name: 'Focus Areas', path: '/programs' },
    { name: 'Impact Partners', path: '/partnerships' },
    { name: 'Our Ventures', path: '/projects' },
    { name: 'Media', path: '/media' },
    { name: 'FAQs', path: '/faqs' },
    { name: 'Contact', path: '/contact' },
    { name: 'Join Club', path: '/join', highlighted: true },
  ];

  const socialLinks = [
    { icon: <FaFacebook />, url: 'https://www.facebook.com/share/1CLZFo56g8/' },
    { icon: <FaInstagram />, url: 'https://www.instagram.com/dnayouthclub?igsh=MXB0Y3RjczMxNzMxNA==' },
    { icon: <FaTwitter />, url: '#' },
    { icon: <FaYoutube />, url: 'https://youtube.com/@toppakistanmedia?si=FT4AMavoKLQxQlW5' },
    { icon: <FaWhatsapp />, url: 'https://wa.me/923109585555' },
  ];

  return (
    <>
      {/* Energetic Top Bar */}
      <div className="bg-[#01140e] border-b border-emerald-500/15 text-white py-2 text-xs select-none">
        <div className="container-custom px-4">
          <div className="flex justify-between items-center flex-wrap gap-2">
            <div className="flex items-center gap-2">
              <span className="flex h-2 w-2 relative">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
              <span className="font-bold tracking-wide text-white">
                Pakistan's #1 Passion-Based Youth Movement
              </span>
            </div>
            
            <div className="flex items-center space-x-4">
              <div className="hidden md:flex items-center space-x-3">
                {isAdmin && (
                  <span className="px-2.5 py-0.5 bg-emerald-500/20 text-emerald-300 rounded-full font-bold flex items-center border border-emerald-500/40">
                    <FaLock className="mr-1 text-emerald-400" /> ADMIN
                  </span>
                )}
                <span className="text-emerald-200/70 font-medium">Connect:</span>
                <div className="flex space-x-2.5">
                  {socialLinks.map((social, index) => (
                    <a
                      key={index}
                      href={social.url}
                      className="text-emerald-100/80 hover:text-white hover:scale-125 transition-all duration-300"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {social.icon}
                    </a>
                  ))}
                </div>
              </div>
              <a 
                href="https://wa.me/923109585555" 
                target="_blank" 
                rel="noopener noreferrer"
                className="bg-white/10 hover:bg-white/20 text-white px-3 py-1 rounded-full font-bold border border-white/20 transition-all duration-300 flex items-center gap-1.5"
              >
                <FaWhatsapp className="text-emerald-400" /> WhatsApp
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Main Glass Navigation Bar */}
      <nav 
        className={`sticky top-0 z-50 transition-all duration-300 ${
          scrolled 
            ? 'bg-[#021a12]/95 backdrop-blur-2xl shadow-[0_15px_35px_rgba(0,15,10,0.7)] border-b border-emerald-500/25 py-2.5' 
            : 'bg-[#021a12]/85 backdrop-blur-xl border-b border-emerald-500/15 py-3'
        }`}
      >
        <div className="container-custom px-4">
          <div className="flex justify-between items-center">
            {/* Logo */}
            <Link to="/" className="flex items-center space-x-3 group flex-shrink-0">
              <div className="h-11 w-11 sm:h-12 sm:w-12 flex items-center justify-center rounded-2xl bg-white/95 p-1.5 shadow-[0_0_20px_rgba(16,185,129,0.3)] group-hover:shadow-[0_0_25px_rgba(255,255,255,0.5)] transition-all duration-300 border border-emerald-300/40">
                <img
                  src="/images/dnalogo.png"
                  alt="DNA Youth Club"
                  className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-105"
                />
              </div>
              <div>
                <span className="text-xl sm:text-2xl font-black text-white tracking-tight flex items-center gap-1">
                  DNA <span className="text-emerald-400 font-extrabold text-sm sm:text-base">CLUB</span>
                </span>
                <p className="text-[10px] sm:text-xs font-bold text-emerald-200/90 tracking-widest uppercase -mt-1">
                  Dream N Achieve
                </p>
              </div>
            </Link>

            {/* Desktop Navigation Links */}
            <div className="hidden lg:flex items-center space-x-1" ref={dropdownRef}>
              {navItems.map((item) => (
                <div key={item.name} className="relative">
                  {item.subItems ? (
                    <>
                      <button
                        onClick={() => setOpenDropdown(openDropdown === item.name ? null : item.name)}
                        className={`px-3 py-2 rounded-xl font-bold text-xs xl:text-sm transition-all duration-200 whitespace-nowrap flex items-center gap-1.5 ${
                          location.pathname === item.path || item.subItems.some(sub => location.pathname === sub.path)
                            ? 'bg-emerald-500/20 text-white border border-emerald-400/40'
                            : 'text-emerald-100/90 hover:text-white hover:bg-white/10'
                        }`}
                      >
                        {item.name}
                        <FaChevronDown className={`text-[10px] transition-transform duration-300 ${openDropdown === item.name ? 'rotate-180 text-emerald-400' : ''}`} />
                      </button>

                      {/* Dropdown Menu */}
                      {openDropdown === item.name && (
                        <div className="absolute top-full left-0 mt-2.5 w-60 bg-[#032318] rounded-2xl shadow-[0_20px_50px_rgba(0,0,0,0.7)] border border-emerald-500/30 p-2 z-50 backdrop-blur-2xl animate-fade-in">
                          <Link
                            to={item.path}
                            onClick={() => setOpenDropdown(null)}
                            className={`block px-3.5 py-2.5 rounded-xl text-xs font-bold transition-all duration-200 ${
                              location.pathname === item.path
                                ? 'bg-emerald-500 text-white shadow-md'
                                : 'text-emerald-100 hover:bg-white/10 hover:text-white'
                            }`}
                          >
                            All {item.name}
                          </Link>
                          <div className="border-t border-emerald-500/20 my-1.5"></div>
                          {item.subItems.map((subItem) => (
                            <Link
                              key={subItem.name}
                              to={subItem.path}
                              onClick={() => setOpenDropdown(null)}
                              className={`block px-3.5 py-2 rounded-xl text-xs transition-all duration-200 ${
                                location.pathname === subItem.path
                                  ? 'bg-emerald-500/25 text-white font-bold border-l-2 border-emerald-400 pl-4'
                                  : 'text-emerald-100/80 hover:bg-white/10 hover:text-white hover:pl-4 font-medium'
                              }`}
                            >
                              {subItem.name}
                            </Link>
                          ))}
                        </div>
                      )}
                    </>
                  ) : item.highlighted ? (
                    <Link
                      to={item.path}
                      className="ml-2 px-5 py-2 rounded-xl font-extrabold text-xs xl:text-sm bg-white text-emerald-950 hover:bg-emerald-50 shadow-[0_0_20px_rgba(255,255,255,0.35)] hover:shadow-[0_0_30px_rgba(255,255,255,0.55)] transition-all duration-300 transform hover:-translate-y-0.5 flex items-center gap-1.5"
                    >
                      {item.name}
                      <FaArrowRight className="text-xs" />
                    </Link>
                  ) : (
                    <Link
                      to={item.path}
                      className={`px-3 py-2 rounded-xl font-bold text-xs xl:text-sm transition-all duration-200 whitespace-nowrap block ${
                        location.pathname === item.path
                          ? 'bg-emerald-500/20 text-white border border-emerald-400/40'
                          : 'text-emerald-100/90 hover:text-white hover:bg-white/10'
                      }`}
                    >
                      {item.name}
                    </Link>
                  )}
                </div>
              ))}

              {/* Admin Button */}
              {!isAdmin && (
                <Link
                  to="/admin/login"
                  className="ml-2 px-2.5 py-2 rounded-xl font-bold text-xs text-emerald-300/70 hover:text-white hover:bg-white/10 flex items-center gap-1"
                  title="Admin Portal"
                >
                  <FaLock className="text-[11px]" />
                </Link>
              )}
            </div>

            {/* Mobile Hamburger Button */}
            <div className="flex items-center gap-2 lg:hidden">
              <Link
                to="/join"
                className="px-3.5 py-1.5 rounded-xl font-black text-xs bg-white text-emerald-950 shadow-md shadow-emerald-950/50"
              >
                Join
              </Link>
              <button
                onClick={() => setIsOpen(!isOpen)}
                className="text-white focus:outline-none p-2 rounded-xl bg-white/10 hover:bg-white/20 transition-all border border-white/15"
                aria-label="Toggle menu"
              >
                {isOpen ? <FaTimes size={18} /> : <FaBars size={18} />}
              </button>
            </div>
          </div>

          {/* Mobile Drawer Navigation */}
          {isOpen && (
            <div className="lg:hidden mt-3 pt-3 pb-4 bg-[#032318] border border-emerald-500/30 rounded-2xl shadow-2xl backdrop-blur-2xl animate-fade-in">
              <div className="flex flex-col space-y-1 px-3">
                {navItems.map((item) => (
                  <div key={item.name}>
                    {item.subItems ? (
                      <>
                        <button
                          onClick={() => setOpenMobileDropdown(openMobileDropdown === item.name ? null : item.name)}
                          className={`w-full px-3.5 py-2.5 rounded-xl font-bold text-sm transition-all duration-200 flex items-center justify-between ${
                            location.pathname === item.path || item.subItems.some(sub => location.pathname === sub.path)
                              ? 'bg-emerald-500/25 text-white border-l-4 border-emerald-400'
                              : 'text-emerald-100 hover:bg-white/10'
                          }`}
                        >
                          <span>{item.name}</span>
                          <FaChevronDown className={`text-xs transition-transform duration-300 ${openMobileDropdown === item.name ? 'rotate-180 text-emerald-400' : ''}`} />
                        </button>

                        {openMobileDropdown === item.name && (
                          <div className="ml-4 mt-1 mb-2 space-y-1 border-l-2 border-emerald-400/30 pl-3">
                            <Link
                              to={item.path}
                              onClick={() => setIsOpen(false)}
                              className="block px-3 py-2 rounded-lg text-xs font-bold text-emerald-300 hover:bg-white/10"
                            >
                              All {item.name}
                            </Link>
                            {item.subItems.map((subItem) => (
                              <Link
                                key={subItem.name}
                                to={subItem.path}
                                onClick={() => setIsOpen(false)}
                                className={`block px-3 py-1.5 rounded-lg text-xs transition-all ${
                                  location.pathname === subItem.path
                                    ? 'bg-emerald-500/30 text-white font-bold'
                                    : 'text-emerald-100/80 hover:bg-white/10 hover:text-white'
                                }`}
                              >
                                {subItem.name}
                              </Link>
                            ))}
                          </div>
                        )}
                      </>
                    ) : item.highlighted ? (
                      <Link
                        to={item.path}
                        onClick={() => setIsOpen(false)}
                        className="mt-2 block w-full text-center py-3 rounded-xl font-extrabold text-sm bg-white text-emerald-950 shadow-[0_0_20px_rgba(255,255,255,0.4)]"
                      >
                        🚀 Join the Movement
                      </Link>
                    ) : (
                      <Link
                        to={item.path}
                        onClick={() => setIsOpen(false)}
                        className={`px-3.5 py-2.5 rounded-xl font-bold text-sm transition-all block ${
                          location.pathname === item.path
                            ? 'bg-emerald-500/25 text-white border-l-4 border-emerald-400'
                            : 'text-emerald-100 hover:bg-white/10'
                        }`}
                      >
                        {item.name}
                      </Link>
                    )}
                  </div>
                ))}

                <div className="flex justify-center space-x-5 pt-4 border-t border-emerald-500/20 mt-3">
                  {socialLinks.map((social, index) => (
                    <a
                      key={index}
                      href={social.url}
                      className="text-emerald-200 hover:text-white text-lg hover:scale-125 transition-all"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {social.icon}
                    </a>
                  ))}
                </div>

                {!isAdmin && (
                  <Link
                    to="/admin/login"
                    onClick={() => setIsOpen(false)}
                    className="px-3 py-2 rounded-xl text-xs font-bold text-emerald-300/70 hover:bg-white/10 flex items-center justify-center gap-2 mt-2"
                  >
                    <FaLock /> Admin Login
                  </Link>
                )}
              </div>
            </div>
          )}
        </div>
      </nav>

      {/* Admin Sub Navbar */}
      {isAdmin && (
        <div className="bg-[#032318] border-b border-emerald-500/30 sticky top-16 z-40 py-2">
          <div className="container-custom px-4">
            <div className="flex items-center justify-between overflow-x-auto gap-3">
              <span className="flex items-center gap-1.5 px-3 py-1.5 bg-emerald-500/20 text-emerald-300 rounded-lg font-extrabold text-xs border border-emerald-500/40 whitespace-nowrap">
                <FaLock className="text-emerald-400" /> ADMIN PANEL
              </span>
              <div className="flex items-center space-x-2">
                <Link
                  to="/admin/dashboard"
                  className={`px-3 py-1.5 rounded-lg font-bold text-xs transition-all flex items-center gap-1.5 whitespace-nowrap ${
                    location.pathname === '/admin/dashboard'
                      ? 'bg-white text-emerald-950 font-black shadow-md'
                      : 'bg-white/10 text-white hover:bg-white/20'
                  }`}
                >
                  <FaTachometerAlt /> Dashboard
                </Link>
                <Link
                  to="/admin/members"
                  className={`px-3 py-1.5 rounded-lg font-bold text-xs transition-all flex items-center gap-1.5 whitespace-nowrap ${
                    location.pathname === '/admin/members'
                      ? 'bg-white text-emerald-950 font-black shadow-md'
                      : 'bg-white/10 text-white hover:bg-white/20'
                  }`}
                >
                  <FaUsers /> Members
                </Link>
                <Link
                  to="/admin/media/upload"
                  className={`px-3 py-1.5 rounded-lg font-bold text-xs transition-all flex items-center gap-1.5 whitespace-nowrap ${
                    location.pathname === '/admin/media/upload'
                      ? 'bg-white text-emerald-950 font-black shadow-md'
                      : 'bg-white/10 text-white hover:bg-white/20'
                  }`}
                >
                  <FaUpload /> Upload
                </Link>
                <Link
                  to="/admin/media/manage"
                  className={`px-3 py-1.5 rounded-lg font-bold text-xs transition-all flex items-center gap-1.5 whitespace-nowrap ${
                    location.pathname === '/admin/media/manage'
                      ? 'bg-white text-emerald-950 font-black shadow-md'
                      : 'bg-white/10 text-white hover:bg-white/20'
                  }`}
                >
                  <FaFolderOpen /> Manage
                </Link>
                <button
                  onClick={handleAdminLogout}
                  className="px-3 py-1.5 rounded-lg font-bold text-xs bg-red-500/20 text-red-300 hover:bg-red-500/30 flex items-center gap-1.5 border border-red-500/30 whitespace-nowrap"
                >
                  <FaSignOutAlt /> Logout
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Navbar;
