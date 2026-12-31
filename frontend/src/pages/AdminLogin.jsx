import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { FaLock, FaUser, FaEye, FaEyeSlash, FaShieldAlt } from 'react-icons/fa';

const AdminLogin = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      const validCredentials = [
        { username: 'admin', password: 'admin123' },
        { username: 'dnaadmin', password: 'dna@2025' },
        { username: 'mediaadmin', password: 'media@dna' }
      ];

      const isValid = validCredentials.some(
        cred => cred.username === username && cred.password === password
      );

      if (isValid) {
        localStorage.setItem('isAdmin', 'true');
        localStorage.setItem('adminUsername', username);
        navigate('/admin/dashboard');
      } else {
        alert('Invalid username or password. Please try again.');
      }
    } catch (error) {
      alert('Login failed. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-[85vh] flex items-center justify-center py-16 px-4 bg-[#021a12] relative overflow-hidden">
      <div 
        className="absolute inset-0 bg-cover bg-center opacity-55 scale-105 pointer-events-none"
        style={{ backgroundImage: 'url(/images/adminlogin.jpeg)' }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-[#01140e]/85 via-[#021a12]/80 to-[#01140e] pointer-events-none"></div>
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-emerald-500/20 rounded-full blur-3xl pointer-events-none"></div>

      <div className="rounded-3xl bg-gradient-to-b from-[#042e20]/95 to-[#021a12]/95 border border-white/30 backdrop-blur-2xl shadow-[0_20px_50px_rgba(0,0,0,0.8)] w-full max-w-md overflow-hidden relative z-10">
        
        {/* Header */}
        <div className="p-8 pb-6 bg-[#01140e] border-b border-white/15 text-center">
          <div className="w-14 h-14 rounded-2xl bg-white text-emerald-950 flex items-center justify-center mx-auto mb-4 font-black shadow-[0_0_25px_rgba(255,255,255,0.4)] border border-white/60">
            <FaShieldAlt className="text-xl" />
          </div>
          <h2 className="text-2xl font-black text-white drop-shadow-sm">Staff & Admin Access</h2>
          <p className="text-xs text-white/80 mt-1">DNA Youth Club Management Console</p>
        </div>

        {/* Login Form */}
        <form onSubmit={handleLogin} className="p-8 space-y-5">
          {/* Username */}
          <div>
            <label className="block text-xs font-bold text-emerald-100/80 mb-1.5">
              Username
            </label>
            <div className="relative">
              <FaUser className="absolute left-4 top-1/2 -translate-y-1/2 text-emerald-400 text-xs" />
              <input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="w-full pl-10 pr-4 py-3 bg-[#01140e] border border-emerald-500/30 rounded-xl text-xs sm:text-sm text-white placeholder-emerald-100/30 focus:border-emerald-400 outline-none transition-colors"
                placeholder="Enter administrator username" 
                required
                disabled={isLoading}
              />
            </div>
          </div>

          {/* Password */}
          <div>
            <label className="block text-xs font-bold text-emerald-100/80 mb-1.5">
              Password
            </label>
            <div className="relative">
              <FaLock className="absolute left-4 top-1/2 -translate-y-1/2 text-emerald-400 text-xs" />
              <input
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full pl-10 pr-11 py-3 bg-[#01140e] border border-emerald-500/30 rounded-xl text-xs sm:text-sm text-white placeholder-emerald-100/30 focus:border-emerald-400 outline-none transition-colors"
                placeholder="Enter password"
                required
                disabled={isLoading}
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3.5 top-1/2 -translate-y-1/2 text-emerald-400 hover:text-white"
              >
                {showPassword ? <FaEyeSlash className="text-xs" /> : <FaEye className="text-xs" />}
              </button>
            </div>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={isLoading}
            className="w-full py-3.5 bg-white text-emerald-950 hover:bg-emerald-50 font-black rounded-xl text-xs sm:text-sm transition-all duration-300 shadow-[0_0_20px_rgba(255,255,255,0.35)] hover:scale-[1.01] flex items-center justify-center disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isLoading ? 'Verifying Session...' : 'Authenticate & Sign In →'}
          </button>

          {/* Back to Home */}
          <div className="pt-2 text-center">
            <Link
              to="/"
              className="text-xs font-bold text-emerald-300 hover:text-white transition-colors"
            >
              ← Return to Main Portal
            </Link>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AdminLogin;