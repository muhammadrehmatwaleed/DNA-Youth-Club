import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { 
  FaUpload, FaImages, FaUsers, FaChartBar, 
  FaCog, FaSignOutAlt, FaNewspaper, FaVideo,
  FaCalendar, FaPodcast, FaHome, FaShieldAlt, FaDownload, FaShare, FaArrowRight
} from 'react-icons/fa';

const AdminDashboard = () => {
  const [adminName, setAdminName] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    const isAdmin = localStorage.getItem('isAdmin') === 'true';
    if (!isAdmin) {
      navigate('/admin/login');
    } else {
      setAdminName(localStorage.getItem('adminUsername') || 'Admin');
    }
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem('isAdmin');
    localStorage.removeItem('adminUsername');
    navigate('/admin/login');
  };

  const adminCards = [
    {
      title: 'Upload Media',
      description: 'Upload photos, videos, podcasts, and event galleries',
      icon: <FaUpload className="text-xl text-emerald-400" />,
      link: '/admin/media/upload',
      count: 'Upload'
    },
    {
      title: 'Manage Media Files',
      description: 'View, categorize, edit, or archive media assets',
      icon: <FaImages className="text-xl text-emerald-400" />,
      link: '/admin/media/manage',
      count: 'Library'
    },
    {
      title: 'Media Analytics',
      description: 'Review asset view metrics, downloads, and shares',
      icon: <FaChartBar className="text-xl text-emerald-400" />,
      link: '/admin/media/stats',
      count: 'Analytics'
    },
    {
      title: 'Access Control',
      description: 'Manage admin credentials and session permissions',
      icon: <FaUsers className="text-xl text-emerald-400" />,
      link: '/admin/users',
      count: 'Security'
    },
    {
      title: 'Portal Settings',
      description: 'Configure global metadata and operational rules',
      icon: <FaCog className="text-xl text-emerald-400" />,
      link: '/admin/settings',
      count: 'Config'
    },
    {
      title: 'Audit Logs',
      description: 'Monitor recent actions and security checkpoints',
      icon: <FaShieldAlt className="text-xl text-emerald-400" />,
      link: '/admin/security',
      count: 'Audit'
    }
  ];

  const recentActivities = [
    { id: 1, action: 'New photo album uploaded', time: '5 min ago', user: 'admin' },
    { id: 2, action: 'Video entry indexed', time: '1 hour ago', user: 'mediaadmin' },
    { id: 3, action: 'Podcast masterclass published', time: '3 hours ago', user: 'admin' },
    { id: 4, action: 'Admin session authenticated', time: '5 hours ago', user: 'dnaadmin' },
  ];

  return (
    <div className="min-h-screen bg-[#021a12] text-white">
      {/* Admin Top Bar */}
      <header className="bg-[#01140e] border-b border-emerald-500/20 py-4 px-6 sticky top-0 z-30 backdrop-blur-xl">
        <div className="container-custom flex justify-between items-center">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-white text-emerald-950 font-black flex items-center justify-center shadow-md">
              DNA
            </div>
            <div>
              <h1 className="text-base font-black text-white">Administrative Command</h1>
              <p className="text-[11px] text-emerald-300">Logged in as {adminName}</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <Link
              to="/"
              className="px-3.5 py-1.5 rounded-xl bg-[#021a12] border border-emerald-500/30 text-xs font-bold text-emerald-100 hover:text-white transition-colors"
            >
              Public Site →
            </Link>
            <button
              onClick={handleLogout}
              className="px-3.5 py-1.5 rounded-xl bg-white text-emerald-950 hover:bg-emerald-50 text-xs font-black flex items-center gap-1.5 transition-colors shadow-sm"
            >
              <FaSignOutAlt className="text-[10px]" />
              <span>Logout</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Container */}
      <div className="container-custom px-4 py-8">
        
        {/* KPI Strip */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          {[
            { label: 'Indexed Media', value: '248+', icon: <FaImages className="text-emerald-400" /> },
            { label: 'Total Downloads', value: '1,248+', icon: <FaDownload className="text-emerald-400" /> },
            { label: 'Resource Shares', value: '524+', icon: <FaShare className="text-emerald-400" /> },
            { label: 'Authorized Admins', value: '3 Active', icon: <FaUsers className="text-emerald-400" /> }
          ].map((stat, idx) => (
            <div key={idx} className="p-5 rounded-2xl bg-[#01140e] border border-emerald-500/20 flex items-center gap-4">
              <div className="w-12 h-12 rounded-2xl bg-[#021a12] border border-emerald-500/20 flex items-center justify-center text-xl shadow-inner">
                {stat.icon}
              </div>
              <div>
                <p className="text-[11px] font-semibold text-emerald-100/60 uppercase">{stat.label}</p>
                <h3 className="text-xl font-black text-white mt-0.5">{stat.value}</h3>
              </div>
            </div>
          ))}
        </div>

        {/* Quick Actions */}
        <div className="mb-10">
          <h2 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
            <span>Core Administration Modules</span>
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {adminCards.map((card, index) => (
              <Link
                key={index}
                to={card.link}
                className="p-6 rounded-3xl bg-gradient-to-b from-[#042e20]/90 to-[#021a12]/95 border border-emerald-500/25 hover:border-emerald-400/50 backdrop-blur-xl shadow-[0_15px_35px_rgba(0,15,10,0.5)] transition-all duration-300 group flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-10 h-10 rounded-xl bg-[#01140e] border border-emerald-400/30 flex items-center justify-center shadow-inner group-hover:scale-105 transition-transform">
                      {card.icon}
                    </div>
                    <span className="text-[10px] font-black px-2.5 py-0.5 bg-white/10 text-white rounded-lg">
                      {card.count}
                    </span>
                  </div>
                  <h3 className="text-base font-bold text-white mb-1 group-hover:text-emerald-300 transition-colors">
                    {card.title}
                  </h3>
                  <p className="text-xs text-emerald-100/75 leading-relaxed">{card.description}</p>
                </div>

                <div className="mt-5 pt-3 border-t border-emerald-500/15 flex items-center justify-between text-xs font-bold text-emerald-300 group-hover:text-white">
                  <span>Open Console</span>
                  <FaArrowRight className="text-[10px] transform group-hover:translate-x-1 transition-transform" />
                </div>
              </Link>
            ))}
          </div>
        </div>

        {/* Bottom Sections: Activity & Direct Links */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          
          {/* Recent Activity */}
          <div className="lg:col-span-2 p-6 rounded-3xl bg-[#01140e] border border-emerald-500/20">
            <h3 className="text-sm font-bold text-white mb-4">Recent Audit Activity</h3>
            <div className="space-y-3">
              {recentActivities.map((act) => (
                <div key={act.id} className="p-3.5 rounded-2xl bg-[#021a12] border border-emerald-500/15 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center text-xs">
                      <FaShieldAlt />
                    </div>
                    <div>
                      <h4 className="text-xs font-bold text-white">{act.action}</h4>
                      <p className="text-[10px] text-emerald-100/60 mt-0.5">by {act.user} • {act.time}</p>
                    </div>
                  </div>
                  <span className="text-[10px] font-bold text-emerald-400">Verified</span>
                </div>
              ))}
            </div>
          </div>

          {/* Direct Links */}
          <div className="p-6 rounded-3xl bg-[#01140e] border border-emerald-500/20">
            <h3 className="text-sm font-bold text-white mb-4">Public Media Channels</h3>
            <div className="space-y-2">
              {[
                { label: 'Public Media Gallery', path: '/media' },
                { label: 'Events & Summits Archive', path: '/media?tab=events' },
                { label: 'Official YouTube Vault', path: '/media?tab=videos' },
                { label: 'DNA Podcasts Stream', path: '/media?tab=podcasts' }
              ].map((link, idx) => (
                <Link
                  key={idx}
                  to={link.path}
                  className="p-3 rounded-xl bg-[#021a12] border border-emerald-500/15 hover:border-emerald-400/40 text-xs text-emerald-100/80 hover:text-white font-bold flex items-center justify-between transition-all"
                >
                  <span>{link.label}</span>
                  <span className="text-[10px] text-emerald-400">→</span>
                </Link>
              ))}
            </div>
          </div>

        </div>

      </div>
    </div>
  );
};

export default AdminDashboard;