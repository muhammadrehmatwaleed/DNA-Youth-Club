import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { 
  FaUsers, FaUserCheck, FaUserClock, FaUserTimes, 
  FaSearch, FaEye, 
  FaTrash, FaPhone, FaEnvelope, 
  FaMapMarkerAlt, FaGraduationCap, FaHeart,
  FaCheckCircle, FaTimesCircle, FaSpinner,
  FaSync, FaFileExport, FaCalendarAlt
} from 'react-icons/fa';
import axios from 'axios';
import { toast } from 'react-toastify';
import API_CONFIG from '../../config/api'; // FIXED: Correct path

const MembersDashboard = () => {
  const [members, setMembers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');
  const [filterProvince, setFilterProvince] = useState('all');
  const [selectedMember, setSelectedMember] = useState(null);
  const [exporting, setExporting] = useState(false);
  const [stats, setStats] = useState({
    total: 0,
    active: 0,
    pending: 0,
    inactive: 0,
    today: 0
  });

  useEffect(() => {
    fetchMembers();
    
    // Auto refresh every 30 seconds
    const interval = setInterval(() => {
      fetchMembers();
    }, 30000);
    
    return () => clearInterval(interval);
  }, []);

  const fetchMembers = async () => {
    try {
      setLoading(true);
      setError(null);
      
      console.log('Fetching members from:', `${API_CONFIG.BASE_URL}${API_CONFIG.ENDPOINTS.MEMBERS}`);
      
      const response = await axios.get(`${API_CONFIG.BASE_URL}${API_CONFIG.ENDPOINTS.MEMBERS}`);
      console.log('Members fetched:', response.data);
      
      if (response.data.success) {
        const membersData = response.data.data || [];
        setMembers(membersData);
        
        // Calculate stats
        const today = new Date().toDateString();
        
        setStats({
          total: membersData.length,
          active: membersData.filter(m => m.status === 'active').length,
          pending: membersData.filter(m => m.status === 'pending').length,
          inactive: membersData.filter(m => m.status === 'inactive' || m.status === 'rejected').length,
          today: membersData.filter(m => {
            const regDate = new Date(m.createdAt || m.registrationDate || m.registeredAt);
            return regDate.toDateString() === today;
          }).length
        });
      } else {
        setError('Failed to fetch members data');
      }
    } catch (err) {
      console.error('Error fetching members:', err);
      
      if (err.code === 'ECONNREFUSED' || err.message.includes('Network Error')) {
        setError('Cannot connect to server. Please make sure the backend server is running on port 5001.');
      } else if (err.response) {
        setError(`Server error: ${err.response.status} - ${err.response.data.message || err.response.statusText}`);
      } else {
        setError(err.message);
      }
    } finally {
      setLoading(false);
    }
  };

  const updateMemberStatus = async (memberId, status) => {
    try {
      const response = await axios.put(
        `${API_CONFIG.BASE_URL}${API_CONFIG.ENDPOINTS.MEMBER_STATUS(memberId)}`, 
        { status }
      );
      
      if (response.data.success) {
        toast.success(`Member status updated to ${status}`);
        fetchMembers(); // Refresh the list
      }
    } catch (err) {
      console.error('Error updating status:', err);
      toast.error('Failed to update status');
    }
  };

 const deleteMember = async (memberId) => {
  if (!window.confirm('Are you sure you want to delete this member?')) return;
  
  try {
    // Log the exact URL being called
    const url = `${API_CONFIG.BASE_URL}${API_CONFIG.ENDPOINTS.MEMBER_DELETE(memberId)}`;
    console.log('========== DELETE DEBUG INFO ==========');
    console.log('1. Member ID:', memberId);
    console.log('2. BASE_URL:', API_CONFIG.BASE_URL);
    console.log('3. ENDPOINT function:', API_CONFIG.ENDPOINTS.MEMBER_DELETE);
    console.log('4. ENDPOINT result:', API_CONFIG.ENDPOINTS.MEMBER_DELETE(memberId));
    console.log('5. Full URL:', url);
    console.log('6. Request method: DELETE');
    console.log('=======================================');
    
    const response = await axios.delete(url);
    
    console.log('Delete response:', response.data);
    console.log('Response status:', response.status);
    
    if (response.data.success) {
      toast.success('Member deleted successfully');
      fetchMembers(); // Refresh the list
    } else {
      toast.error(response.data.message || 'Failed to delete member');
    }
  } catch (err) {
    console.error('========== DELETE ERROR ==========');
    console.error('1. Error name:', err.name);
    console.error('2. Error message:', err.message);
    console.error('3. Error code:', err.code);
    
    if (err.response) {
      // The request was made and the server responded with a status code
      console.error('4. Response status:', err.response.status);
      console.error('5. Response status text:', err.response.statusText);
      console.error('6. Response data:', err.response.data);
      console.error('7. Response headers:', err.response.headers);
      
      toast.error(`Server error: ${err.response.status} - ${err.response.data.message || err.response.statusText}`);
    } else if (err.request) {
      // The request was made but no response was received
      console.error('4. Request made but no response received');
      console.error('5. Request:', err.request);
      toast.error('No response from server. Is the backend running?');
    } else {
      // Something happened in setting up the request
      console.error('4. Request setup error:', err.message);
      toast.error('Error: ' + err.message);
    }
    
    console.error('5. Full error object:', err);
    console.error('==================================');
  }
};
  const handleExport = async () => {
    try {
      setExporting(true);
      const response = await axios.get(
        `${API_CONFIG.BASE_URL}${API_CONFIG.ENDPOINTS.EXPORT_CSV}`, 
        {
          responseType: 'blob'
        }
      );
      
      const url = window.URL.createObjectURL(new Blob([response.data]));
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', `dna-members-${new Date().toISOString().split('T')[0]}.csv`);
      document.body.appendChild(link);
      link.click();
      link.remove();
      
      toast.success('Export completed successfully');
    } catch (err) {
      console.error('Export error:', err);
      toast.error('Failed to export data');
    } finally {
      setExporting(false);
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'active': return 'bg-green-100 text-green-800';
      case 'pending': return 'bg-yellow-100 text-yellow-800';
      case 'inactive': return 'bg-gray-100 text-gray-800';
      case 'rejected': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'active': return <FaCheckCircle className="text-green-500" />;
      case 'pending': return <FaUserClock className="text-yellow-500" />;
      case 'inactive': return <FaUserTimes className="text-gray-500" />;
      case 'rejected': return <FaTimesCircle className="text-red-500" />;
      default: return <FaUsers className="text-gray-500" />;
    }
  };

  const filteredMembers = members.filter(member => {
    const matchesSearch = 
      (member.name?.toLowerCase() || '').includes(searchTerm.toLowerCase()) ||
      (member.email?.toLowerCase() || '').includes(searchTerm.toLowerCase()) ||
      (member.whatsapp || '').includes(searchTerm) ||
      (member.city?.toLowerCase() || '').includes(searchTerm.toLowerCase());
    
    const matchesStatus = filterStatus === 'all' || member.status === filterStatus;
    const matchesProvince = filterProvince === 'all' || member.province === filterProvince;
    
    return matchesSearch && matchesStatus && matchesProvince;
  });

  const provinces = [...new Set(members.map(m => m.province).filter(Boolean))];

  // Test API connection
  const testAPIConnection = async () => {
    try {
      const response = await axios.get(`${API_CONFIG.BASE_URL}${API_CONFIG.ENDPOINTS.MEMBERS}`);
      console.log('API Test - Members:', response.data);
      toast.success(`Found ${response.data.data?.length || 0} members`);
    } catch (err) {
      console.error('API Test - Error:', err);
      toast.error('Error: ' + err.message);
    }
  };

  if (loading && members.length === 0) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50">
        <div className="w-20 h-20 border-4 border-primary-200 border-t-primary-600 rounded-full animate-spin mb-6"></div>
        <p className="text-xl text-gray-600">Loading members data...</p>
        <button
          onClick={testAPIConnection}
          className="mt-4 px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700"
        >
          Test API Connection
        </button>
      </div>
    );
  }

  return (
    <div className="bg-gray-50 min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-primary-700 to-primary-900 text-white py-12">
        <div className="container-custom px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              Members <span className="text-yellow-300">Dashboard</span>
            </h1>
            <p className="text-xl max-w-3xl">
              Manage all registered DNA Youth Club members
            </p>
          </motion.div>
        </div>
      </section>

      {/* Stats Cards */}
      <section className="py-10">
        <div className="container-custom px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
            {[
              { label: 'Total Members', value: stats.total, icon: <FaUsers className="text-2xl" />, color: 'bg-blue-500' },
              { label: 'Active', value: stats.active, icon: <FaUserCheck className="text-2xl" />, color: 'bg-green-500' },
              { label: 'Pending', value: stats.pending, icon: <FaUserClock className="text-2xl" />, color: 'bg-yellow-500' },
              { label: 'Inactive', value: stats.inactive, icon: <FaUserTimes className="text-2xl" />, color: 'bg-gray-500' },
              { label: "Today's", value: stats.today, icon: <FaCalendarAlt className="text-2xl" />, color: 'bg-purple-500' }
            ].map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300"
              >
                <div className="flex items-center">
                  <div className={`w-14 h-14 ${stat.color} bg-opacity-10 rounded-xl flex items-center justify-center mr-4`}>
                    <div className={`text-${stat.color.replace('bg-', '')}`}>{stat.icon}</div>
                  </div>
                  <div>
                    <p className="text-gray-600 text-sm">{stat.label}</p>
                    <p className="text-3xl font-bold text-gray-900">{stat.value}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="pb-20">
        <div className="container-custom px-4">
          {/* Filters and Actions */}
          <div className="bg-white rounded-2xl p-6 shadow-lg mb-8">
            <div className="flex flex-col lg:flex-row justify-between gap-6">
              <div className="flex-1">
                <div className="relative">
                  <FaSearch className="absolute left-4 top-4 text-gray-400" />
                  <input
                    type="text"
                    placeholder="Search by name, email, phone, city..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full pl-12 pr-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                  />
                </div>
              </div>
              
              <div className="flex flex-wrap gap-4">
                <select
                  value={filterStatus}
                  onChange={(e) => setFilterStatus(e.target.value)}
                  className="px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-primary-500"
                >
                  <option value="all">All Status</option>
                  <option value="pending">Pending</option>
                  <option value="active">Active</option>
                  <option value="inactive">Inactive</option>
                  <option value="rejected">Rejected</option>
                </select>

                <select
                  value={filterProvince}
                  onChange={(e) => setFilterProvince(e.target.value)}
                  className="px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-primary-500"
                >
                  <option value="all">All Provinces</option>
                  {provinces.map(province => (
                    <option key={province} value={province}>{province}</option>
                  ))}
                </select>

                <button
                  onClick={fetchMembers}
                  className="px-6 py-3 bg-primary-600 text-white rounded-xl hover:bg-primary-700 transition-all duration-300 flex items-center gap-2"
                >
                  <FaSync /> Refresh
                </button>

                <button
                  onClick={handleExport}
                  disabled={exporting}
                  className="px-6 py-3 bg-green-600 text-white rounded-xl hover:bg-green-700 transition-all duration-300 flex items-center gap-2 disabled:opacity-50"
                >
                  {exporting ? <FaSpinner className="animate-spin" /> : <FaFileExport />}
                  Export CSV
                </button>

                <button
                  onClick={testAPIConnection}
                  className="px-6 py-3 bg-purple-600 text-white rounded-xl hover:bg-purple-700 transition-all duration-300"
                >
                  Test API
                </button>
              </div>
            </div>

            {/* Results Summary */}
            <div className="mt-4 text-sm text-gray-600">
              Showing {filteredMembers.length} of {members.length} members
              {searchTerm && ` matching "${searchTerm}"`}
            </div>
          </div>

          {/* Members Grid */}
          {error ? (
            <div className="bg-red-50 border border-red-200 rounded-2xl p-12 text-center">
              <FaTimesCircle className="text-5xl text-red-500 mx-auto mb-4" />
              <h3 className="text-2xl font-bold text-gray-900 mb-2">Error Loading Members</h3>
              <p className="text-gray-600 mb-4">{error}</p>
              <p className="text-sm text-gray-500 mb-6">
                Make sure your backend server is running on {API_CONFIG.BASE_URL}
              </p>
              <div className="flex gap-4 justify-center">
                <button
                  onClick={fetchMembers}
                  className="px-6 py-3 bg-primary-600 text-white rounded-xl hover:bg-primary-700"
                >
                  Try Again
                </button>
                <button
                  onClick={testAPIConnection}
                  className="px-6 py-3 bg-purple-600 text-white rounded-xl hover:bg-purple-700"
                >
                  Test Connection
                </button>
              </div>
            </div>
          ) : filteredMembers.length === 0 ? (
            <div className="bg-white rounded-2xl p-16 text-center shadow-lg">
              <div className="text-6xl mb-4">👤</div>
              <h3 className="text-2xl font-bold text-gray-900 mb-2">No Members Found</h3>
              <p className="text-gray-600 mb-8">
                {searchTerm || filterStatus !== 'all' || filterProvince !== 'all'
                  ? 'Try adjusting your search or filters'
                  : 'No members have registered yet'}
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredMembers.map((member, index) => (
                <motion.div
                  key={member._id || member.id || index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.05 }}
                  className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden"
                >
                  {/* Status Bar */}
                  <div className={`h-2 ${
                    member.status === 'active' ? 'bg-green-500' :
                    member.status === 'pending' ? 'bg-yellow-500' :
                    member.status === 'rejected' ? 'bg-red-500' :
                    'bg-gray-500'
                  }`}></div>

                  <div className="p-6">
                    {/* Header */}
                    <div className="flex justify-between items-start mb-4">
                      <div>
                        <h3 className="text-xl font-bold text-gray-900">{member.name}</h3>
                        <p className="text-sm text-gray-600">Age: {member.age} years</p>
                      </div>
                      <div className={`px-3 py-1 rounded-full text-xs font-medium flex items-center gap-2 ${getStatusColor(member.status)}`}>
                        {getStatusIcon(member.status)}
                        <span className="capitalize">{member.status || 'pending'}</span>
                      </div>
                    </div>

                    {/* Contact Info */}
                    <div className="space-y-3 mb-4">
                      <div className="flex items-center text-sm">
                        <FaPhone className="text-gray-400 mr-3 w-4" />
                        <a href={`https://wa.me/92${member.whatsapp?.replace(/\s/g, '')}`} 
                           target="_blank" 
                           rel="noopener noreferrer"
                           className="text-primary-600 hover:text-primary-700">
                          +92 {member.whatsapp}
                        </a>
                      </div>
                      <div className="flex items-center text-sm">
                        <FaEnvelope className="text-gray-400 mr-3 w-4" />
                        <a href={`mailto:${member.email}`} className="text-gray-600 hover:text-primary-600">
                          {member.email}
                        </a>
                      </div>
                      <div className="flex items-center text-sm">
                        <FaMapMarkerAlt className="text-gray-400 mr-3 w-4" />
                        <span className="text-gray-600">{member.city}, {member.province}</span>
                      </div>
                      <div className="flex items-center text-sm">
                        <FaGraduationCap className="text-gray-400 mr-3 w-4" />
                        <span className="text-gray-600">{member.institution}</span>
                      </div>
                    </div>

                    {/* Passions */}
                    <div className="mb-4">
                      <div className="flex items-center mb-2">
                        <FaHeart className="text-red-400 mr-2" />
                        <span className="text-sm font-medium text-gray-700">Passions:</span>
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {(member.passions || []).map((passion, idx) => (
                          <span key={idx} className="px-3 py-1 bg-primary-50 text-primary-700 rounded-full text-xs font-medium">
                            {passion}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Registration Date */}
                    <div className="text-xs text-gray-400 mb-4">
                      Joined: {new Date(member.createdAt || member.registrationDate || member.registeredAt).toLocaleDateString('en-US', {
                        year: 'numeric',
                        month: 'short',
                        day: 'numeric'
                      })}
                    </div>

                    {/* Actions */}
                    <div className="flex justify-between pt-4 border-t border-gray-100">
                      <div className="flex gap-2">
                        <button
                          onClick={() => setSelectedMember(member)}
                          className="p-2 bg-blue-100 text-blue-600 rounded-lg hover:bg-blue-200 transition-colors"
                          title="View Details"
                        >
                          <FaEye />
                        </button>
                        <button
                          onClick={() => window.open(`https://wa.me/92${member.whatsapp?.replace(/\s/g, '')}`, '_blank')}
                          className="p-2 bg-green-100 text-green-600 rounded-lg hover:bg-green-200 transition-colors"
                          title="Message on WhatsApp"
                        >
                          <FaPhone />
                        </button>
                      </div>
                      <div className="flex gap-2">
                        <select
                          onChange={(e) => updateMemberStatus(member._id, e.target.value)}
                          value={member.status || 'pending'}
                          className="px-2 py-1 border border-gray-200 rounded-lg text-xs"
                        >
                          <option value="pending">Pending</option>
                          <option value="active">Active</option>
                          <option value="inactive">Inactive</option>
                          <option value="rejected">Rejected</option>
                        </select>
                        <button
                          onClick={() => deleteMember(member._id)}
                          className="p-2 bg-red-100 text-red-600 rounded-lg hover:bg-red-200 transition-colors"
                          title="Delete"
                        >
                          <FaTrash />
                        </button>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Member Details Modal */}
      {selectedMember && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="sticky top-0 bg-white border-b p-6 flex justify-between items-center">
              <h3 className="text-2xl font-bold text-gray-900">Member Details</h3>
              <button
                onClick={() => setSelectedMember(null)}
                className="text-gray-400 hover:text-gray-600 text-2xl"
              >
                ×
              </button>
            </div>
            
            <div className="p-6 space-y-6">
              {/* Personal Info */}
              <div>
                <h4 className="text-lg font-bold mb-4 pb-2 border-b">Personal Information</h4>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-sm text-gray-500">Full Name</p>
                    <p className="font-medium text-gray-900">{selectedMember.name}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Age</p>
                    <p className="font-medium text-gray-900">{selectedMember.age} years</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Province</p>
                    <p className="font-medium text-gray-900">{selectedMember.province}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">City</p>
                    <p className="font-medium text-gray-900">{selectedMember.city}</p>
                  </div>
                </div>
              </div>

              {/* Contact Info */}
              <div>
                <h4 className="text-lg font-bold mb-4 pb-2 border-b">Contact Information</h4>
                <div className="space-y-3">
                  <div className="flex">
                    <span className="w-24 text-gray-500">WhatsApp:</span>
                    <a href={`https://wa.me/92${selectedMember.whatsapp?.replace(/\s/g, '')}`} 
                       target="_blank" 
                       rel="noopener noreferrer"
                       className="text-primary-600 hover:text-primary-700 font-medium">
                      +92 {selectedMember.whatsapp}
                    </a>
                  </div>
                  <div className="flex">
                    <span className="w-24 text-gray-500">Email:</span>
                    <a href={`mailto:${selectedMember.email}`} className="text-primary-600 hover:text-primary-700">
                      {selectedMember.email}
                    </a>
                  </div>
                </div>
              </div>

              {/* Education */}
              <div>
                <h4 className="text-lg font-bold mb-4 pb-2 border-b">Education</h4>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-sm text-gray-500">Education Level</p>
                    <p className="font-medium text-gray-900">{selectedMember.educationLevel}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Institution</p>
                    <p className="font-medium text-gray-900">{selectedMember.institution}</p>
                  </div>
                </div>
              </div>

              {/* Passions */}
              <div>
                <h4 className="text-lg font-bold mb-4 pb-2 border-b">Passions</h4>
                <div className="flex flex-wrap gap-2">
                  {(selectedMember.passions || []).map((passion, idx) => (
                    <span key={idx} className="px-4 py-2 bg-primary-50 text-primary-700 rounded-lg">
                      {passion}
                    </span>
                  ))}
                </div>
              </div>

              {/* Social Media */}
              {selectedMember.socialMedia && Object.values(selectedMember.socialMedia).some(v => v) && (
                <div>
                  <h4 className="text-lg font-bold mb-4 pb-2 border-b">Social Media</h4>
                  <div className="space-y-2">
                    {Object.entries(selectedMember.socialMedia).map(([platform, handle]) => (
                      handle && (
                        <div key={platform} className="flex">
                          <span className="w-24 text-gray-500 capitalize">{platform}:</span>
                          <span className="text-gray-900">{handle}</span>
                        </div>
                      )
                    ))}
                  </div>
                </div>
              )}

              {/* Status */}
              <div>
                <h4 className="text-lg font-bold mb-4 pb-2 border-b">Status</h4>
                <div className="flex items-center gap-4">
                  <span className={`px-4 py-2 rounded-full text-sm font-medium ${getStatusColor(selectedMember.status)}`}>
                    {selectedMember.status || 'pending'}
                  </span>
                  <span className="text-sm text-gray-500">
                    Ready to Work: {selectedMember.readyToWork ? '✅ Yes' : '❌ No'}
                  </span>
                </div>
              </div>

              {/* Dates */}
              <div>
                <h4 className="text-lg font-bold mb-4 pb-2 border-b">Important Dates</h4>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-sm text-gray-500">Registration Date</p>
                    <p className="font-medium">
                      {new Date(selectedMember.createdAt || selectedMember.registrationDate || selectedMember.registeredAt).toLocaleString()}
                    </p>
                  </div>
                  {selectedMember.lastContacted && (
                    <div>
                      <p className="text-sm text-gray-500">Last Contacted</p>
                      <p className="font-medium">{new Date(selectedMember.lastContacted).toLocaleString()}</p>
                    </div>
                  )}
                </div>
              </div>
            </div>

            <div className="border-t p-6 flex justify-end gap-4">
              <button
                onClick={() => window.open(`https://wa.me/92${selectedMember.whatsapp?.replace(/\s/g, '')}`, '_blank')}
                className="px-6 py-3 bg-green-600 text-white rounded-xl hover:bg-green-700 transition-all duration-300 flex items-center gap-2"
              >
                <FaPhone /> WhatsApp
              </button>
              <button
                onClick={() => setSelectedMember(null)}
                className="px-6 py-3 bg-gray-100 text-gray-700 rounded-xl hover:bg-gray-200 transition-all duration-300"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default MembersDashboard;