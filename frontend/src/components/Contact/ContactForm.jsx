import React, { useState } from 'react';
import axios from 'axios';
import { toast } from 'react-toastify';
import { FaUser, FaEnvelope, FaPhone, FaPen, FaPaperPlane, FaSpinner } from 'react-icons/fa';
import API_CONFIG from '../../config/api';

const ContactForm = ({ onSuccess }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  });

  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value
    });
    
    if (errors[name]) {
      setErrors({
        ...errors,
        [name]: ''
      });
    }
  };

  const validateForm = () => {
    const newErrors = {};
    
    if (!formData.name.trim()) newErrors.name = 'Name is required';
    if (!formData.email.trim()) newErrors.email = 'Email is required';
    else if (!/\S+@\S+\.\S+/.test(formData.email)) newErrors.email = 'Email is invalid';
    
    if (!formData.phone.trim()) newErrors.phone = 'Phone number is required';
    else if (!/^[0-9+]{10,15}$/.test(formData.phone.replace(/\s/g, ''))) newErrors.phone = 'Phone number is invalid';
    
    if (!formData.subject.trim()) newErrors.subject = 'Subject is required';
    if (!formData.message.trim()) newErrors.message = 'Message is required';
    else if (formData.message.length < 10) newErrors.message = 'Message must be at least 10 characters';
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) {
      toast.error('Please complete all required fields correctly');
      return;
    }

    setLoading(true);

    try {
      const response = await axios.post(`${API_CONFIG.BASE_URL}/api/contact`, formData);
      
      toast.success(response.data.message || 'Message sent successfully!');
      
      setFormData({
        name: '',
        email: '',
        phone: '',
        subject: '',
        message: ''
      });
      
      if (onSuccess) {
        onSuccess();
      }
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to send message. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {/* Name */}
      <div>
        <label className="block text-xs font-bold text-emerald-100/80 mb-1">Full Name *</label>
        <input
          type="text"
          name="name"
          value={formData.name}
          onChange={handleChange}
          className={`w-full px-4 py-3 bg-[#01140e] border ${errors.name ? 'border-red-400' : 'border-emerald-500/30'} rounded-xl text-xs sm:text-sm text-white placeholder-emerald-100/30 focus:border-emerald-400 outline-none transition-colors`}
          placeholder="Your full name"
        />
        {errors.name && <p className="text-[11px] text-red-400 mt-1">{errors.name}</p>}
      </div>

      {/* Email & Phone */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-bold text-emerald-100/80 mb-1">Email Address *</label>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            className={`w-full px-4 py-3 bg-[#01140e] border ${errors.email ? 'border-red-400' : 'border-emerald-500/30'} rounded-xl text-xs sm:text-sm text-white placeholder-emerald-100/30 focus:border-emerald-400 outline-none transition-colors`}
            placeholder="yourname@domain.com"
          />
          {errors.email && <p className="text-[11px] text-red-400 mt-1">{errors.email}</p>}
        </div>

        <div>
          <label className="block text-xs font-bold text-emerald-100/80 mb-1">WhatsApp / Phone *</label>
          <input
            type="tel"
            name="phone"
            value={formData.phone}
            onChange={handleChange}
            className={`w-full px-4 py-3 bg-[#01140e] border ${errors.phone ? 'border-red-400' : 'border-emerald-500/30'} rounded-xl text-xs sm:text-sm text-white placeholder-emerald-100/30 focus:border-emerald-400 outline-none transition-colors`}
            placeholder="+92 300 1234567"
          />
          {errors.phone && <p className="text-[11px] text-red-400 mt-1">{errors.phone}</p>}
        </div>
      </div>

      {/* Subject */}
      <div>
        <label className="block text-xs font-bold text-emerald-100/80 mb-1">Inquiry Subject *</label>
        <select
          name="subject"
          value={formData.subject}
          onChange={handleChange}
          className={`w-full px-4 py-3 bg-[#01140e] border ${errors.subject ? 'border-red-400' : 'border-emerald-500/30'} rounded-xl text-xs sm:text-sm text-white focus:border-emerald-400 outline-none transition-colors`}
        >
          <option value="">Select subject</option>
          <option value="Membership Inquiry" className="bg-[#021a12] text-white">Membership Inquiry</option>
          <option value="Program Information" className="bg-[#021a12] text-white">Program Information</option>
          <option value="Partnership Proposal" className="bg-[#021a12] text-white">Partnership / MoU Proposal</option>
          <option value="Venture Pitch" className="bg-[#021a12] text-white">Pitch a Startup / Project Idea</option>
          <option value="Media & Press" className="bg-[#021a12] text-white">Media & Press Inquiry</option>
          <option value="Other" className="bg-[#021a12] text-white">Other</option>
        </select>
        {errors.subject && <p className="text-[11px] text-red-400 mt-1">{errors.subject}</p>}
      </div>

      {/* Message */}
      <div>
        <label className="block text-xs font-bold text-emerald-100/80 mb-1">Your Message *</label>
        <textarea
          name="message"
          value={formData.message}
          onChange={handleChange}
          rows="4"
          className={`w-full px-4 py-3 bg-[#01140e] border ${errors.message ? 'border-red-400' : 'border-emerald-500/30'} rounded-xl text-xs sm:text-sm text-white placeholder-emerald-100/30 focus:border-emerald-400 outline-none transition-colors resize-none`}
          placeholder="Please describe how we can assist you..."
        />
        {errors.message && <p className="text-[11px] text-red-400 mt-1">{errors.message}</p>}
      </div>

      {/* Submit Button */}
      <button
        type="submit"
        disabled={loading}
        className={`w-full py-3.5 bg-white text-emerald-950 hover:bg-emerald-50 font-black rounded-2xl text-xs sm:text-sm transition-all duration-300 shadow-[0_0_20px_rgba(255,255,255,0.35)] hover:scale-[1.01] flex items-center justify-center gap-2 ${
          loading ? 'opacity-50 cursor-not-allowed' : ''
        }`}
      >
        {loading ? (
          <>
            <FaSpinner className="animate-spin text-xs" />
            <span>Sending Inquiry...</span>
          </>
        ) : (
          <>
            <span>Transmit Message</span>
            <FaPaperPlane className="text-[11px]" />
          </>
        )}
      </button>
    </form>
  );
};

export default ContactForm;