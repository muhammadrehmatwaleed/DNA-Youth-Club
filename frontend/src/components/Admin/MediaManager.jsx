import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { motion } from 'framer-motion';
import { 
  FaEdit, FaTrash, FaSearch, FaDownload, FaShare, FaCalendar,
  FaImage, FaVideo, FaFileAlt, FaMusic, FaSpinner,
  FaExternalLinkAlt
} from 'react-icons/fa';

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5001';

const MediaManager = () => {
  const [media, setMedia] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState('all');
  const [selectedItems, setSelectedItems] = useState([]);
  const [deleteLoading, setDeleteLoading] = useState(false);
  const [refreshKey, setRefreshKey] = useState(0);

  useEffect(() => {
    fetchMedia();
  }, [refreshKey]);

  const fetchMedia = async () => {
    try {
      setLoading(true);
      const response = await axios.get(`${API_BASE_URL}/api/media`);
      console.log('Media data fetched:', response.data);
      setMedia(response.data.data || []);
    } catch (error) {
      console.error('Error fetching media:', error);
      setMedia([]);
      alert('Failed to load media: ' + error.message);
    } finally {
      setLoading(false);
    }
  };

  const deleteMedia = async (id) => {
    if (!window.confirm('Are you sure you want to delete this media?')) return;
    
    setDeleteLoading(true);
    try {
      const response = await axios.delete(`${API_BASE_URL}/api/media/${id}`);
      if (response.data.success) {
        alert('Media deleted successfully');
        setRefreshKey(prev => prev + 1); // Refresh the list
      }
    } catch (error) {
      console.error('Delete error:', error);
      alert('Failed to delete media: ' + (error.response?.data?.error || error.message));
    } finally {
      setDeleteLoading(false);
    }
  };

  const bulkDelete = async () => {
    if (selectedItems.length === 0) {
      alert('No items selected');
      return;
    }

    if (!window.confirm(`Delete ${selectedItems.length} selected items?`)) return;
    
    setDeleteLoading(true);
    try {
      const deletePromises = selectedItems.map(id => 
        axios.delete(`${API_BASE_URL}/api/media/${id}`)
      );
      
      await Promise.all(deletePromises);
      setSelectedItems([]);
      setRefreshKey(prev => prev + 1);
      alert('Selected media deleted successfully');
    } catch (error) {
      console.error('Bulk delete failed:', error);
      alert('Bulk delete failed: ' + error.message);
    } finally {
      setDeleteLoading(false);
    }
  };

  const toggleSelect = (id) => {
    setSelectedItems(prev => 
      prev.includes(id) 
        ? prev.filter(item => item !== id)
        : [...prev, id]
    );
  };

  const getIconByType = (type) => {
    switch (type) {
      case 'gallery': return <FaImage className="text-blue-500 text-xl" />;
      case 'videos': return <FaVideo className="text-red-500 text-xl" />;
      case 'podcasts': return <FaMusic className="text-purple-500 text-xl" />;
      case 'news': return <FaFileAlt className="text-green-500 text-xl" />;
      case 'events': return <FaCalendar className="text-yellow-500 text-xl" />;
      case 'others': return <FaFileAlt className="text-gray-500 text-xl" />;
      default: return <FaFileAlt />;
    }
  };

  const getTypeBadgeColor = (type) => {
    switch (type) {
      case 'events': return 'bg-yellow-100 text-yellow-800';
      case 'gallery': return 'bg-blue-100 text-blue-800';
      case 'videos': return 'bg-red-100 text-red-800';
      case 'news': return 'bg-green-100 text-green-800';
      case 'podcasts': return 'bg-purple-100 text-purple-800';
      case 'others': return 'bg-gray-100 text-gray-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const formatFileSize = (bytes) => {
    if (!bytes) return 'N/A';
    if (bytes < 1024) return bytes + ' B';
    if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + ' KB';
    return (bytes / (1024 * 1024)).toFixed(1) + ' MB';
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  const filteredMedia = media.filter(item => {
    const matchesSearch = item.title?.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         item.description?.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         item.tags?.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()));
    
    const matchesType = filterType === 'all' || item.type === filterType;
    
    return matchesSearch && matchesType;
  });

  const handleViewMedia = (url) => {
    const target = /^https?:\/\//i.test(url) ? url : `${API_BASE_URL}${url}`;
    window.open(target, '_blank');
  };

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center h-64">
        <FaSpinner className="animate-spin text-4xl text-blue-600 mb-4" />
        <p className="text-gray-600">Loading media...</p>
      </div>
    );
  }

  return (
    <div className="p-6">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Media Manager</h1>
          <p className="text-gray-600">Manage all uploaded media files ({media.length} total)</p>
        </div>
        <div className="flex flex-wrap gap-3">
          {selectedItems.length > 0 && (
            <button
              onClick={bulkDelete}
              disabled={deleteLoading}
              className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 disabled:opacity-50 flex items-center gap-2"
            >
              {deleteLoading ? (
                <FaSpinner className="animate-spin" />
              ) : (
                <FaTrash />
              )}
              Delete Selected ({selectedItems.length})
            </button>
          )}
          <button
            onClick={fetchMedia}
            className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 flex items-center gap-2"
          >
            <FaSearch />
            Refresh
          </button>
          <a
            href="/admin/media/upload"
            className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 flex items-center gap-2"
          >
            <FaEdit />
            Upload New
          </a>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-xl p-6 mb-6 shadow">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label className="block text-sm font-medium mb-2">Search</label>
            <div className="relative">
              <FaSearch className="absolute left-3 top-3 text-gray-400" />
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search by title, description, tags..."
                className="w-full pl-10 p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              />
            </div>
          </div>
          
          <div>
            <label className="block text-sm font-medium mb-2">Filter by Type</label>
            <select
              value={filterType}
              onChange={(e) => setFilterType(e.target.value)}
              className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            >
              <option value="all">All Types</option>
              <option value="events">Events</option>
              <option value="gallery">Gallery</option>
              <option value="videos">Videos</option>
              <option value="news">News</option>
              <option value="podcasts">Podcasts</option>
              <option value="others">Others</option>
            </select>
          </div>
          
          <div>
            <label className="block text-sm font-medium mb-2">Stats</label>
            <div className="bg-gray-50 p-3 rounded-lg">
              <div className="flex items-center justify-between">
                <span className="font-semibold">{filteredMedia.length}</span> items found
                {selectedItems.length > 0 && (
                  <span className="text-blue-600 font-medium">
                    ({selectedItems.length} selected)
                  </span>
                )}
              </div>
              <div className="text-xs text-gray-500 mt-1">
                Showing {filteredMedia.length} of {media.length} total
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Media Table */}
      <div className="bg-white rounded-xl shadow overflow-hidden">
        {filteredMedia.length === 0 ? (
          <div className="p-12 text-center">
            <div className="text-6xl mb-4">📭</div>
            <h3 className="text-xl font-bold mb-2">No Media Found</h3>
            <p className="text-gray-600 mb-6">
              {searchTerm || filterType !== 'all' 
                ? 'Try changing your search or filter' 
                : 'Upload some media files to get started'}
            </p>
            <a 
              href="/admin/media/upload"
              className="inline-block px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
            >
              Upload Media
            </a>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left">
                    <input
                      type="checkbox"
                      checked={selectedItems.length === filteredMedia.length && filteredMedia.length > 0}
                      onChange={() => {
                        if (selectedItems.length === filteredMedia.length) {
                          setSelectedItems([]);
                        } else {
                          setSelectedItems(filteredMedia.map(item => item._id));
                        }
                      }}
                      className="rounded h-4 w-4 text-blue-600 focus:ring-blue-500"
                    />
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Media
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Type & Category
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Stats
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Date
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {filteredMedia.map((item) => (
                  <motion.tr 
                    key={item._id} 
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="hover:bg-gray-50"
                  >
                    <td className="px-6 py-4">
                      <input
                        type="checkbox"
                        checked={selectedItems.includes(item._id)}
                        onChange={() => toggleSelect(item._id)}
                        className="rounded h-4 w-4 text-blue-600 focus:ring-blue-500"
                      />
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center">
                        <div className="flex-shrink-0 h-12 w-12 bg-gray-100 rounded-lg flex items-center justify-center mr-4">
                          {getIconByType(item.type)}
                        </div>
                        <div className="min-w-0">
                          <div className="font-medium text-gray-900 truncate max-w-xs" title={item.title}>
                            {item.title}
                          </div>
                          <div className="text-sm text-gray-500 truncate max-w-xs" title={item.description}>
                            {item.description || 'No description'}
                          </div>
                          <div className="text-xs text-gray-400 mt-1">
                            {item.source === 'upload'
                              ? item.metadata?.originalName || 'Uploaded file'
                              : 'External link'}
                          </div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="space-y-2">
                        <span className={`px-3 py-1 rounded-full text-sm font-medium ${getTypeBadgeColor(item.type)}`}>
                          {item.type}
                        </span>
                        {item.category && item.category !== 'General' && (
                          <div className="text-sm text-gray-600">
                            Category: {item.category}
                          </div>
                        )}
                        {item.featured && (
                          <div className="text-xs text-yellow-600 font-medium">
                            ⭐ Featured
                          </div>
                        )}
                        {item.source && item.source !== 'upload' && (
                          <div className="text-xs text-blue-600 font-medium uppercase">
                            {item.source}
                          </div>
                        )}
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="space-y-1">
                        <div className="text-sm flex items-center gap-2">
                          <FaDownload className="text-gray-400" />
                          {item.downloadCount || 0} downloads
                        </div>
                        <div className="text-sm flex items-center gap-2">
                          <FaShare className="text-gray-400" />
                          {item.shareCount || 0} shares
                        </div>
                        {item.metadata?.fileSize && (
                          <div className="text-xs text-gray-500">
                            Size: {formatFileSize(item.metadata.fileSize)}
                          </div>
                        )}
                      </div>
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-500">
                      {formatDate(item.createdAt || item.date)}
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex space-x-2">
                        <button
                          onClick={() => handleViewMedia(item.url)}
                          className="p-2 bg-blue-100 text-blue-600 rounded-lg hover:bg-blue-200 transition-colors"
                          title="View Media"
                        >
                          <FaExternalLinkAlt />
                        </button>
                        <a
                          href={/^https?:\/\//i.test(item.url) ? item.url : `${API_BASE_URL}${item.url}`}
                          download
                          target="_blank"
                          rel="noopener noreferrer"
                          className="p-2 bg-green-100 text-green-600 rounded-lg hover:bg-green-200 transition-colors"
                          title="Download"
                        >
                          <FaDownload />
                        </a>
                        <button
                          onClick={() => deleteMedia(item._id)}
                          disabled={deleteLoading}
                          className="p-2 bg-red-100 text-red-600 rounded-lg hover:bg-red-200 transition-colors disabled:opacity-50"
                          title="Delete"
                        >
                          {deleteLoading ? <FaSpinner className="animate-spin" /> : <FaTrash />}
                        </button>
                      </div>
                    </td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Debug Info (remove in production) */}
      <div className="mt-8 p-4 bg-gray-50 rounded-lg text-sm">
        <details>
          <summary className="cursor-pointer font-medium">Debug Information</summary>
          <div className="mt-2 space-y-2">
            <div>Total Media: {media.length}</div>
            <div>Filtered: {filteredMedia.length}</div>
            <div>Selected: {selectedItems.length}</div>
            <button 
              onClick={() => console.log('Media data:', media)}
              className="text-blue-600 hover:text-blue-800"
            >
              Log Data to Console
            </button>
          </div>
        </details>
      </div>
    </div>
  );
};

export default MediaManager;