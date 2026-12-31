import { useState, useEffect, useCallback } from 'react';
import axios from 'axios';
import { motion, AnimatePresence } from 'framer-motion';
import { FaTimes, FaChevronLeft, FaChevronRight, FaDownload, FaShare, FaPlay, FaEye, FaSpinner, FaExternalLinkAlt } from 'react-icons/fa';

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5001';

const MediaGallery = ({ type = 'gallery' }) => {
  const [selectedMedia, setSelectedMedia] = useState(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [media, setMedia] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [categories, setCategories] = useState(['All']);
  const [selectedCategory, setSelectedCategory] = useState('All');

  const resolveMediaUrl = (url) => {
    if (!url) return '';
    return /^https?:\/\//i.test(url) ? url : `${API_BASE_URL}${url}`;
  };

  const isImageUrl = (url) => /\.(jpg|jpeg|png|gif|webp)$/i.test(url || '');

  const isImageItem = (mediaItem) => {
    if (!mediaItem) return false;
    if (mediaItem.metadata?.mimeType?.startsWith('image/')) return true;
    if (mediaItem.type === 'gallery') return true;
    if (mediaItem.url && isImageUrl(mediaItem.url)) return true;
    return false;
  };

  const fetchMedia = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      
      console.log(`Fetching media: type=${type}, category=${selectedCategory}`);
      
      const response = await axios.get(`${API_BASE_URL}/api/media/${type}`, {
        params: { 
          category: selectedCategory === 'All' ? '' : selectedCategory 
        }
      });
      
      console.log('API Response:', response.data);
      
      if (response.data.success) {
        setMedia(response.data.data || []);
        
        // Extract unique categories
        const uniqueCategories = ['All'];
        response.data.data.forEach(item => {
          if (item.category && !uniqueCategories.includes(item.category)) {
            uniqueCategories.push(item.category);
          }
        });
        setCategories(uniqueCategories);
      } else {
        setError('Failed to load media');
      }
    } catch (error) {
      console.error('Error fetching media:', error);
      setError('Error loading media: ' + error.message);
      setMedia([]);
    } finally {
      setLoading(false);
    }
  }, [type, selectedCategory]);

  useEffect(() => {
    fetchMedia();
  }, [fetchMedia]);

  const handleDownload = async (mediaItem) => {
    try {
      const response = await axios.post(`${API_BASE_URL}/api/media/${mediaItem._id}/download`);
      if (response.data.success) {
        // Create download link
        const link = document.createElement('a');
        link.href = resolveMediaUrl(response.data.downloadUrl);
        link.download = '';
        link.target = '_blank';
        link.rel = 'noopener noreferrer';
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        
        // Update local state
        setMedia(prev => prev.map(m => 
          m._id === mediaItem._id
            ? { ...m, downloadCount: response.data.downloadCount }
            : m
        ));
      }
    } catch (error) {
      console.error('Download failed:', error);
      alert('Download failed: ' + error.message);
    }
  };

  const handleShare = async (mediaItem) => {
    try {
      const response = await axios.post(`${API_BASE_URL}/api/media/${mediaItem._id}/share`);
      
      if (navigator.share) {
        await navigator.share({
          title: mediaItem.title,
          text: mediaItem.description,
          url: response.data.shareUrl
        });
      } else {
        await navigator.clipboard.writeText(response.data.shareUrl);
        alert('Link copied to clipboard!');
      }
      
      // Update local state
      setMedia(prev => prev.map(m => 
        m._id === mediaItem._id 
          ? { ...m, shareCount: response.data.shareCount }
          : m
      ));
    } catch (error) {
      console.error('Share failed:', error);
      alert('Share failed: ' + error.message);
    }
  };

  const openLightbox = (mediaItem, index) => {
    setSelectedMedia(mediaItem);
    setCurrentIndex(index);
  };

  const closeLightbox = () => {
    setSelectedMedia(null);
  };

  const navigate = (direction) => {
    let newIndex = currentIndex + direction;
    if (newIndex < 0) newIndex = media.length - 1;
    if (newIndex >= media.length) newIndex = 0;
    
    setCurrentIndex(newIndex);
    setSelectedMedia(media[newIndex]);
  };

  const getMediaPreview = (mediaItem) => {
    if (mediaItem.thumbnail) {
      return (
        <img
          src={resolveMediaUrl(mediaItem.thumbnail)}
          alt={mediaItem.title}
          className="w-full h-64 object-cover"
          onError={(e) => {
            e.target.src = `https://via.placeholder.com/300x200/0F766E/FFFFFF?text=${encodeURIComponent(mediaItem.title)}`;
          }}
        />
      );
    }

    if (mediaItem.source === 'youtube' || mediaItem.youtubeVideoId) {
      return (
        <div className="relative">
          <div className="w-full h-64 bg-gradient-to-br from-red-500 to-red-700 flex items-center justify-center">
            <FaPlay className="text-white text-4xl" />
          </div>
          <div className="absolute bottom-2 right-2 bg-black/70 text-white px-2 py-1 rounded text-sm">
            YouTube
          </div>
        </div>
      );
    }

    if (mediaItem.type === 'videos') {
      return (
        <div className="relative">
          <div className="w-full h-64 bg-gradient-to-br from-red-500 to-red-700 flex items-center justify-center">
            <FaPlay className="text-white text-4xl" />
          </div>
          <div className="absolute bottom-2 right-2 bg-black/70 text-white px-2 py-1 rounded text-sm">
            Video
          </div>
        </div>
      );
    } else if (mediaItem.type === 'podcasts') {
      return (
        <div className="w-full h-64 bg-gradient-to-br from-purple-500 to-pink-600 flex items-center justify-center">
          <FaPlay className="text-white text-4xl" />
        </div>
      );
    } else if (isImageItem(mediaItem)) {
      return (
        <img
          src={resolveMediaUrl(mediaItem.url)}
          alt={mediaItem.title}
          className="w-full h-64 object-cover"
          onError={(e) => {
            e.target.src = `https://via.placeholder.com/300x200/0F766E/FFFFFF?text=${encodeURIComponent(mediaItem.title)}`;
          }}
        />
      );
    } else {
      return (
        <div className="w-full h-64 bg-gradient-to-br from-blue-500 to-blue-700 flex items-center justify-center">
          <div className="text-white text-center">
            <div className="text-4xl mb-2">📄</div>
            <div className="text-sm">{mediaItem.type}</div>
          </div>
        </div>
      );
    }
  };

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center h-64">
        <FaSpinner className="animate-spin text-4xl text-primary-600 mb-4" />
        <p className="text-gray-600">Loading media...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="text-center p-8">
        <div className="text-red-500 text-xl mb-4">⚠️ {error}</div>
        <button 
          onClick={fetchMedia}
          className="px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700"
        >
          Retry
        </button>
        <div className="mt-4 text-sm text-gray-600">
          <p>Backend URL: {API_BASE_URL}</p>
          <p>Endpoint: /api/media/{type}</p>
        </div>
      </div>
    );
  }

  return (
    <div>
      {/* Debug Info */}
      <div className="mb-4 p-3 bg-gradient-to-r from-green-800 to-gray-900 rounded-lg text-sm drop-shadow-lg">
        <p>Showing {media.length} items • Type: {type} • Category: {selectedCategory}</p>
        <button 
          onClick={() => console.log('Media data:', media)}
          className="text-xs text-white hover:text-green-300"
        >
          📋 Console Log Data
        </button>
        <button 
          onClick={fetchMedia}
          className="ml-4 text-xs text-white hover:text-green-300"
        >
          🔄 Refresh
        </button>
      </div>

      {/* Category Filter */}
      <div className="flex flex-wrap gap-2 justify-center mb-10">
        {categories.map((category) => (
          <button
            key={category}
            onClick={() => setSelectedCategory(category)}
            className={`px-4 py-2 rounded-xl text-xs font-black transition-all duration-300 ${
              selectedCategory === category
                ? 'bg-white text-emerald-950 shadow-[0_0_15px_rgba(255,255,255,0.35)] scale-105'
                : 'bg-[#01140e] text-emerald-100/80 hover:text-white border border-emerald-500/20 hover:border-emerald-400/40'
            }`}
          >
            {category}
            {category !== 'All' && (
              <span className="ml-1.5 px-1.5 py-0.5 text-[10px] bg-emerald-500/20 text-emerald-300 rounded-full">
                {media.filter(m => m.category === category).length}
              </span>
            )}
          </button>
        ))}
      </div>

      {/* Media Grid */}
      {media.length === 0 ? (
        <div className="text-center py-16 bg-[#01140e] rounded-3xl border border-emerald-500/20 p-8 max-w-lg mx-auto">
          <div className="text-5xl mb-3">📭</div>
          <h3 className="text-xl font-black text-white mb-1.5">No Media Found</h3>
          <p className="text-xs text-emerald-100/70 mb-5">No media entries have been published under this category yet.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {media.map((item, index) => (
            <motion.div
              key={item._id}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.3, delay: index * 0.04 }}
              viewport={{ once: true }}
              className="rounded-3xl bg-gradient-to-b from-[#042e20]/90 to-[#021a12]/95 border border-emerald-500/25 hover:border-emerald-400/50 backdrop-blur-xl shadow-[0_15px_35px_rgba(0,15,10,0.5)] transition-all duration-300 h-full flex flex-col justify-between overflow-hidden group cursor-pointer hover:-translate-y-1.5"
            >
              {/* Card Click opens Lightbox */}
              <div onClick={() => openLightbox(item, index)} className="flex-grow flex flex-col">
                <div className="overflow-hidden relative bg-[#01140e]">
                  {getMediaPreview(item)}
                  <div className="absolute inset-0 bg-black/20 group-hover:bg-black/0 transition-colors duration-300" />
                </div>
                
                <div className="p-6 flex-grow flex flex-col justify-between">
                  <div>
                    <h3 className="text-lg font-bold mb-1.5 text-white group-hover:text-emerald-300 transition-colors duration-300 line-clamp-1">
                      {item.title}
                    </h3>
                    <p className="text-xs text-emerald-100/75 mb-4 line-clamp-2 leading-relaxed">{item.description}</p>
                  </div>
                  
                  <div className="flex items-center justify-between pt-3 border-t border-emerald-500/15">
                    <span className="text-[10px] font-black uppercase tracking-wider px-2.5 py-1 bg-white/10 rounded-full text-white border border-white/15">
                      {item.category || item.type}
                    </span>
                    
                    <div className="flex items-center space-x-2 text-emerald-300 text-xs font-semibold">
                      <span className="flex items-center gap-1">
                        <FaEye className="text-emerald-400 text-[11px]" /> {item.downloadCount || 0}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
              
              {/* Action Buttons */}
              <div className="px-6 pb-5 pt-2 flex justify-between border-t border-emerald-500/15 mt-auto">
                <button
                  onClick={(e) => { e.stopPropagation(); handleDownload(item); }}
                  className="flex items-center gap-1.5 text-xs text-emerald-100/80 hover:text-white transition-colors font-bold"
                >
                  <FaDownload className="text-emerald-400 text-xs" />
                  <span>Download</span>
                </button>
                <button
                  onClick={(e) => { e.stopPropagation(); handleShare(item); }}
                  className="flex items-center gap-1.5 text-xs text-emerald-100/80 hover:text-white transition-colors font-bold"
                >
                  <FaShare className="text-emerald-400 text-xs" />
                  <span>Share</span>
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      )}

      {/* Lightbox */}
      <AnimatePresence>
        {selectedMedia && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4"
            onClick={closeLightbox}
          >
            <div className="relative max-w-6xl w-full max-h-[90vh]" onClick={(e) => e.stopPropagation()}>
              {/* Close Button */}
              <button
                onClick={closeLightbox}
                className="absolute top-4 right-4 text-white text-3xl z-10 bg-black/50 rounded-full p-2 hover:bg-black/70"
              >
                <FaTimes />
              </button>

              {/* Navigation Buttons */}
              {media.length > 1 && (
                <>
                  <button
                    onClick={() => navigate(-1)}
                    className="absolute left-4 top-1/2 transform -translate-y-1/2 text-white text-3xl z-10 bg-black/50 rounded-full p-2 hover:bg-black/70"
                  >
                    <FaChevronLeft />
                  </button>
                  <button
                    onClick={() => navigate(1)}
                    className="absolute right-4 top-1/2 transform -translate-y-1/2 text-white text-3xl z-10 bg-black/50 rounded-full p-2 hover:bg-black/70"
                  >
                    <FaChevronRight />
                  </button>
                </>
              )}

              {/* Media Container */}
              <div className="bg-black rounded-2xl overflow-hidden drop-shadow-lg">
                {selectedMedia.source === 'youtube' && selectedMedia.youtubeVideoId ? (
                  <div className="p-8">
                    <div className="aspect-video">
                      <iframe
                        className="w-full h-full rounded-xl"
                        src={`https://www.youtube.com/embed/${selectedMedia.youtubeVideoId}`}
                        title={selectedMedia.title}
                        frameBorder="0"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        allowFullScreen
                      />
                    </div>
                  </div>
                ) : selectedMedia.type === 'videos' ? (
                  <div className="p-8">
                    <video
                      controls
                      className="w-full max-h-[60vh]"
                      poster={selectedMedia.thumbnail}
                    >
                      <source src={resolveMediaUrl(selectedMedia.url)} type="video/mp4" />
                      Your browser does not support the video tag.
                    </video>
                  </div>
                ) : selectedMedia.type === 'podcasts' ? (
                  <div className="p-8">
                    {selectedMedia.thumbnail && (
                      <img
                        src={resolveMediaUrl(selectedMedia.thumbnail)}
                        alt={selectedMedia.title}
                        className="w-full max-h-72 object-cover rounded-xl mb-6"
                      />
                    )}
                    <audio
                      controls
                      className="w-full"
                    >
                      <source src={resolveMediaUrl(selectedMedia.url)} type="audio/mpeg" />
                      Your browser does not support the audio element.
                    </audio>
                  </div>
                ) : !isImageItem(selectedMedia) ? (
                  <div className="p-10 text-center text-white">
                    <p className="text-xl mb-4">This file cannot be previewed in the browser or is a document.</p>
                    <a
                      href={resolveMediaUrl(selectedMedia.url)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-green-700 hover:bg-green-600"
                    >
                      <FaExternalLinkAlt />
                      Open / Download File
                    </a>
                  </div>
                ) : (
                  <div className="flex items-center justify-center p-8">
                    <img
                      src={resolveMediaUrl(selectedMedia.url)}
                      alt={selectedMedia.title}
                      className="max-w-full max-h-[70vh] object-contain"
                      onError={(e) => {
                        e.target.src = `https://via.placeholder.com/800x600/0F766E/FFFFFF?text=${encodeURIComponent(selectedMedia.title)}`;
                      }}
                    />
                  </div>
                )}
              </div>

              {/* Media Info */}
              <div className="mt-6 bg-white rounded-2xl p-8">
                <div className="flex justify-between items-start mb-6">
                  <div className="flex-1">
                    <h3 className="text-3xl font-bold text-gray-900 mb-2">{selectedMedia.title}</h3>
                    <p className="text-gray-600 text-lg">{selectedMedia.description}</p>
                  </div>
                  <div className="flex space-x-4 ml-4">
                    <button 
                      onClick={() => handleDownload(selectedMedia)}
                      className="p-3 bg-gray-100 rounded-full hover:bg-gray-200 transition-colors duration-200"
                      title="Download"
                    >
                      <FaDownload className="text-gray-700" />
                    </button>
                    <button 
                      onClick={() => handleShare(selectedMedia)}
                      className="p-3 bg-gray-100 rounded-full hover:bg-gray-200 transition-colors duration-200"
                      title="Share"
                    >
                      <FaShare className="text-gray-700" />
                    </button>
                  </div>
                </div>
                
                <div className="flex flex-col md:flex-row md:items-center justify-between">
                  <div className="flex flex-wrap items-center gap-4 mb-4 md:mb-0">
                    <span className="px-4 py-2 bg-primary-100 text-primary-700 rounded-full font-semibold">
                      {selectedMedia.type}
                    </span>
                    {selectedMedia.category && (
                      <span className="px-4 py-2 bg-gray-100 text-gray-700 rounded-full">
                        {selectedMedia.category}
                      </span>
                    )}
                    <span className="text-gray-600">
                      {new Date(selectedMedia.date).toLocaleDateString()}
                    </span>
                    <div className="flex items-center space-x-4">
                      <span className="text-gray-600 flex items-center">
                        <FaDownload className="mr-2" /> {selectedMedia.downloadCount || 0} downloads
                      </span>
                      <span className="text-gray-600 flex items-center">
                        <FaShare className="mr-2" /> {selectedMedia.shareCount || 0} shares
                      </span>
                    </div>
                  </div>
                  {media.length > 1 && (
                    <div className="text-gray-600">
                      {currentIndex + 1} of {media.length}
                    </div>
                  )}
                </div>
              </div>

              {/* Thumbnail Strip */}
              {media.length > 1 && (
                <div className="flex overflow-x-auto space-x-4 mt-6 p-2">
                  {media.map((item, index) => (
                    <button
                      key={item._id}
                      onClick={() => {
                        setSelectedMedia(item);
                        setCurrentIndex(index);
                      }}
                      className={`flex-shrink-0 w-20 h-20 rounded-xl overflow-hidden ${
                        currentIndex === index ? 'ring-4 ring-primary-500' : 'opacity-70 hover:opacity-100'
                      }`}
                    >
                      {item.type === 'videos' ? (
                        <div className="w-full h-full bg-gradient-to-br from-red-500 to-red-700 flex items-center justify-center">
                          <FaPlay className="text-white" />
                        </div>
                      ) : item.type === 'podcasts' ? (
                        <div className="w-full h-full bg-gradient-to-br from-purple-500 to-pink-600 flex items-center justify-center">
                          <FaPlay className="text-white" />
                        </div>
                      ) : item.thumbnail ? (
                        <img
                          src={resolveMediaUrl(item.thumbnail)}
                          alt={item.title}
                          className="w-full h-full object-cover"
                        />
                      ) : isImageItem(item) ? (
                        <img
                          src={resolveMediaUrl(item.url)}
                          alt={item.title}
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <div className="w-full h-full bg-gradient-to-br from-blue-500 to-blue-700 flex items-center justify-center text-white">
                          📄
                        </div>
                      )}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default MediaGallery;