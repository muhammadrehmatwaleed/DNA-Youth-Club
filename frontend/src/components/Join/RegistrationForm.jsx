import React, { useState } from 'react';
import axios from 'axios';
import { toast } from 'react-toastify';
import { FaCheckCircle, FaSpinner } from 'react-icons/fa';
import { provinces, cities, educationLevels, passions } from '../../utils/constants';
import API_CONFIG from '../../config/api';

const RegistrationForm = () => {
  const [formData, setFormData] = useState({
    name: '',
    age: '',
    province: '',
    city: '',
    educationLevel: '',
    institution: '',
    whatsapp: '',
    email: '',
    passions: [],
    readyToWork: false,
    socialMedia: {
      facebook: '',
      youtube: '',
      instagram: '',
      tiktok: ''
    }
  });

  const [loading, setLoading] = useState(false);
  const [selectedCities, setSelectedCities] = useState([]);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    
    if (name === 'province') {
      setSelectedCities(cities[value] || []);
      setFormData({
        ...formData,
        [name]: value,
        city: ''
      });
    } else if (name.includes('socialMedia.')) {
      const socialField = name.replace('socialMedia.', '');
      setFormData({
        ...formData,
        socialMedia: {
          ...formData.socialMedia,
          [socialField]: value
        }
      });
    } else {
      setFormData({
        ...formData,
        [name]: type === 'checkbox' ? checked : value
      });
    }
  };

  const handlePassionChange = (passion) => {
    if (formData.passions.includes(passion)) {
      setFormData({
        ...formData,
        passions: formData.passions.filter(p => p !== passion)
      });
    } else if (formData.passions.length < 3) {
      setFormData({
        ...formData,
        passions: [...formData.passions, passion]
      });
    } else {
      toast.warning('You can select up to 3 passions only');
    }
  };

  // Validation function
  const validateForm = () => {
    const errors = [];
    
    if (!formData.name.trim()) errors.push('Full name is required');
    if (!formData.age || formData.age < 13 || formData.age > 35) errors.push('Age must be between 13-35 years');
    if (!formData.province) errors.push('Province is required');
    if (!formData.city) errors.push('City is required');
    if (!formData.educationLevel) errors.push('Education level is required');
    if (!formData.institution.trim()) errors.push('Institution name is required');
    
    // Validate WhatsApp
    const whatsappDigits = formData.whatsapp.replace(/\s/g, '');
    if (!whatsappDigits || !/^3\d{9}$/.test(whatsappDigits)) {
      errors.push('Valid WhatsApp number is required (10 digits starting with 3)');
    }
    
    if (!formData.email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      errors.push('Valid email address is required');
    }
    if (formData.passions.length === 0) errors.push('Select at least one passion area');
    if (!formData.readyToWork) errors.push('You must agree to work with the team');
    
    return errors;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    const validationErrors = validateForm();
    if (validationErrors.length > 0) {
      validationErrors.forEach(error => toast.error(error));
      return;
    }
    
    setLoading(true);

    try {
      const dataToSend = {
        name: formData.name.trim(),
        age: parseInt(formData.age),
        province: formData.province,
        city: formData.city,
        educationLevel: formData.educationLevel,
        institution: formData.institution.trim(),
        whatsapp: formData.whatsapp.replace(/\s/g, ''),
        email: formData.email.trim().toLowerCase(),
        passions: formData.passions,
        readyToWork: formData.readyToWork,
        socialMedia: {
          facebook: formData.socialMedia.facebook.trim() || '',
          youtube: formData.socialMedia.youtube.trim() || '',
          instagram: formData.socialMedia.instagram.trim() || '',
          tiktok: formData.socialMedia.tiktok.trim() || ''
        },
        status: 'pending',
        registrationDate: new Date().toISOString()
      };
      
      const response = await axios.post(
        `${API_CONFIG.BASE_URL}${API_CONFIG.ENDPOINTS.MEMBERS}`,
        dataToSend,
        {
          headers: {
            'Content-Type': 'application/json'
          }
        }
      );
      
      if (response.data.success) {
        toast.success('Registration successful! Check your WhatsApp/Email soon.');
        
        // Reset form
        setFormData({
          name: '',
          age: '',
          province: '',
          city: '',
          educationLevel: '',
          institution: '',
          whatsapp: '',
          email: '',
          passions: [],
          readyToWork: false,
          socialMedia: {
            facebook: '',
            youtube: '',
            instagram: '',
            tiktok: ''
          }
        });
        setSelectedCities([]);
      } else {
        toast.error(response.data.message || 'Registration failed. Please try again.');
      }
    } catch (error) {
      console.error('Registration error:', error);
      if (error.response) {
        toast.error(error.response.data.message || error.response.data.error || 'Server error.');
      } else if (error.request) {
        toast.error('Cannot connect to server. Please check your network or try again.');
      } else {
        toast.error('Error: ' + error.message);
      }
    } finally {
      setLoading(false);
    }
  };

  const handleWhatsAppChange = (e) => {
    let value = e.target.value.replace(/\D/g, '');
    if (value.length > 3) {
      value = value.slice(0, 3) + ' ' + value.slice(3, 10);
    }
    setFormData({
      ...formData,
      whatsapp: value
    });
  };

  return (
    <div className="rounded-3xl bg-gradient-to-b from-[#042e20]/95 to-[#021a12]/95 border border-emerald-500/30 backdrop-blur-xl shadow-[0_20px_50px_rgba(0,15,10,0.6)] overflow-hidden">
      {/* Header */}
      <div className="p-8 bg-[#01140e] border-b border-emerald-500/20">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-white text-emerald-950 font-black flex items-center justify-center shadow-md">
            DNA
          </div>
          <div>
            <h3 className="text-xl font-bold text-white">Membership Application</h3>
            <p className="text-xs text-emerald-100/70">Join Pakistan’s premier youth innovation movement</p>
          </div>
        </div>
      </div>

      {/* Form Fields */}
      <form onSubmit={handleSubmit} className="p-8 sm:p-10 space-y-8">
        
        {/* Step 1: Personal Profile */}
        <div>
          <div className="flex items-center gap-2 mb-4 pb-2 border-b border-emerald-500/20">
            <span className="text-xs font-black text-emerald-400">01.</span>
            <h4 className="text-sm font-bold text-white uppercase tracking-wider">Personal Profile</h4>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-emerald-100/80 mb-1.5">Full Name *</label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                className="w-full px-4 py-3 bg-[#01140e] border border-emerald-500/30 rounded-xl text-xs sm:text-sm text-white placeholder-emerald-100/30 focus:border-emerald-400 outline-none transition-colors"
                required
                placeholder="Muhammad Ali"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-emerald-100/80 mb-1.5">Age (13 - 35) *</label>
              <input
                type="number"
                name="age"
                value={formData.age}
                onChange={handleChange}
                className="w-full px-4 py-3 bg-[#01140e] border border-emerald-500/30 rounded-xl text-xs sm:text-sm text-white placeholder-emerald-100/30 focus:border-emerald-400 outline-none transition-colors"
                min="13"
                max="35"
                required
                placeholder="e.g. 21"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-emerald-100/80 mb-1.5">Province *</label>
              <select
                name="province"
                value={formData.province}
                onChange={handleChange}
                className="w-full px-4 py-3 bg-[#01140e] border border-emerald-500/30 rounded-xl text-xs sm:text-sm text-white focus:border-emerald-400 outline-none transition-colors"
                required
              >
                <option value="">Select Province</option>
                {provinces.map((province) => (
                  <option key={province} value={province} className="bg-[#021a12] text-white">{province}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-emerald-100/80 mb-1.5">City *</label>
              <select
                name="city"
                value={formData.city}
                onChange={handleChange}
                className="w-full px-4 py-3 bg-[#01140e] border border-emerald-500/30 rounded-xl text-xs sm:text-sm text-white focus:border-emerald-400 outline-none transition-colors"
                required
                disabled={!formData.province}
              >
                <option value="">Select City</option>
                {selectedCities.map((city) => (
                  <option key={city} value={city} className="bg-[#021a12] text-white">{city}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-emerald-100/80 mb-1.5">Education Level *</label>
              <select
                name="educationLevel"
                value={formData.educationLevel}
                onChange={handleChange}
                className="w-full px-4 py-3 bg-[#01140e] border border-emerald-500/30 rounded-xl text-xs sm:text-sm text-white focus:border-emerald-400 outline-none transition-colors"
                required
              >
                <option value="">Select Education Level</option>
                {educationLevels.map((level) => (
                  <option key={level} value={level} className="bg-[#021a12] text-white">{level}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-emerald-100/80 mb-1.5">Institution / University *</label>
              <input
                type="text"
                name="institution"
                value={formData.institution}
                onChange={handleChange}
                className="w-full px-4 py-3 bg-[#01140e] border border-emerald-500/30 rounded-xl text-xs sm:text-sm text-white placeholder-emerald-100/30 focus:border-emerald-400 outline-none transition-colors"
                required
                placeholder="University / College name"
              />
            </div>
          </div>
        </div>

        {/* Step 2: Contact Details */}
        <div>
          <div className="flex items-center gap-2 mb-4 pb-2 border-b border-emerald-500/20">
            <span className="text-xs font-black text-emerald-400">02.</span>
            <h4 className="text-sm font-bold text-white uppercase tracking-wider">Contact & Verification</h4>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-emerald-100/80 mb-1.5">WhatsApp Number *</label>
              <div className="flex">
                <span className="inline-flex items-center px-3 rounded-l-xl border border-r-0 border-emerald-500/30 bg-[#01140e] text-emerald-300 font-bold text-xs">
                  +92
                </span>
                <input
                  type="tel"
                  name="whatsapp"
                  value={formData.whatsapp}
                  onChange={handleWhatsAppChange}
                  className="w-full px-4 py-3 bg-[#01140e] border border-emerald-500/30 rounded-r-xl text-xs sm:text-sm text-white placeholder-emerald-100/30 focus:border-emerald-400 outline-none transition-colors"
                  required
                  placeholder="300 1234567"
                  maxLength="11"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-emerald-100/80 mb-1.5">Email Address *</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                className="w-full px-4 py-3 bg-[#01140e] border border-emerald-500/30 rounded-xl text-xs sm:text-sm text-white placeholder-emerald-100/30 focus:border-emerald-400 outline-none transition-colors"
                required
                placeholder="yourname@gmail.com"
              />
            </div>
          </div>
        </div>

        {/* Step 3: Passions */}
        <div>
          <div className="flex items-center justify-between mb-4 pb-2 border-b border-emerald-500/20">
            <div className="flex items-center gap-2">
              <span className="text-xs font-black text-emerald-400">03.</span>
              <h4 className="text-sm font-bold text-white uppercase tracking-wider">Select Passions (Up to 3) *</h4>
            </div>
            <span className="text-xs font-bold text-emerald-300">
              {formData.passions.length}/3 selected
            </span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2.5">
            {passions.map((passion) => {
              const isSelected = formData.passions.includes(passion);
              return (
                <button
                  key={passion}
                  type="button"
                  onClick={() => handlePassionChange(passion)}
                  className={`p-3 rounded-xl border text-left text-xs font-bold transition-all duration-200 flex items-center justify-between ${
                    isSelected
                      ? 'bg-white text-emerald-950 border-white shadow-md'
                      : 'bg-[#01140e] text-emerald-100/80 border-emerald-500/20 hover:border-emerald-400/50'
                  }`}
                >
                  <span className="truncate">{passion}</span>
                  {isSelected && <span className="text-emerald-950 font-black">✓</span>}
                </button>
              );
            })}
          </div>
        </div>

        {/* Step 4: Pledge */}
        <div className="p-4 rounded-2xl bg-[#01140e] border border-emerald-500/20">
          <label className="flex items-start gap-3 cursor-pointer">
            <input
              type="checkbox"
              id="readyToWork"
              name="readyToWork"
              checked={formData.readyToWork}
              onChange={handleChange}
              className="mt-1 w-4 h-4 rounded border-emerald-500/30 text-emerald-500 focus:ring-emerald-400"
            />
            <div className="text-xs text-emerald-100/85 leading-relaxed">
              <span className="font-bold text-white">I commit to active team participation and mutual learning.</span>
              <p className="mt-0.5 text-[11px] text-emerald-100/60">
                I agree to adhere to DNA's ethical conduct, community values, and cooperative model.
              </p>
            </div>
          </label>
        </div>

        {/* Submit Action */}
        <div className="text-center pt-2">
          <button
            type="submit"
            disabled={loading || formData.passions.length === 0 || !formData.readyToWork}
            className={`w-full py-4 bg-white text-emerald-950 hover:bg-emerald-50 font-black rounded-2xl text-sm transition-all duration-300 shadow-[0_0_25px_rgba(255,255,255,0.4)] hover:scale-[1.01] ${
              (loading || formData.passions.length === 0 || !formData.readyToWork)
                ? 'opacity-50 cursor-not-allowed'
                : ''
            }`}
          >
            {loading ? (
              <span className="flex items-center justify-center gap-2">
                <FaSpinner className="animate-spin text-sm" />
                <span>Processing Registration...</span>
              </span>
            ) : (
              'Complete Registration & Join Free →'
            )}
          </button>
          <p className="mt-3 text-[11px] text-emerald-100/60">
            Free forever • Instant WhatsApp onboarding within 24 hours
          </p>
        </div>

      </form>
    </div>
  );
};

export default RegistrationForm;