import React, { useState, useCallback } from 'react';
import { useDropzone } from 'react-dropzone';
import axios from 'axios';
import { motion } from 'framer-motion';
import { FaUpload, FaImage, FaVideo, FaFileAlt, FaMusic, FaCalendar, FaTimes, FaCheck, FaLink, FaYoutube } from 'react-icons/fa';

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5001';

const MediaUpload = () => {
  const [entryMode, setEntryMode] = useState('upload');
  const [uploading, setUploading] = useState(false);
  const [progress, setProgress] = useState(0);
  const [uploadedFiles, setUploadedFiles] = useState([]);
  const [uploadSuccess, setUploadSuccess] = useState(false);
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    category: 'General',
    tags: '',
    date: new Date().toISOString().split('T')[0],
    featured: false,
    type: 'gallery',
    source: 'external',
    url: '',
    thumbnail: '',
    externalPlatform: 'other'
  });

  const onDrop = useCallback((acceptedFiles) => {
    const newFiles = acceptedFiles.map(file => ({
      file,
      preview: URL.createObjectURL(file),
      type: getFileType(file.type),
      status: 'pending'
    }));
    setUploadedFiles(prev => [...prev, ...newFiles]);
  }, []);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      'image/*': ['.png', '.jpg', '.jpeg', '.gif', '.webp'],
      'video/*': ['.mp4', '.webm', '.ogg'],
      'audio/*': ['.mp3', '.wav', '.ogg'],
      'application/pdf': ['.pdf']
    },
    multiple: true
  });

  const getFileType = (mimeType) => {
    if (mimeType.startsWith('image/')) return 'gallery';
    if (mimeType.startsWith('video/')) return 'videos';
    if (mimeType.startsWith('audio/')) return 'podcasts';
    if (mimeType === 'application/pdf') return 'news';
    return 'events';
  };

  const resetForm = () => {
    setUploadedFiles([]);
    setFormData({
      title: '',
      description: '',
      category: 'General',
      tags: '',
      date: new Date().toISOString().split('T')[0],
      featured: false,
      type: 'gallery',
      source: 'external',
      url: '',
      thumbnail: '',
      externalPlatform: 'other'
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setUploading(true);
    setUploadSuccess(false);

    try {
      let response;

      if (entryMode === 'upload') {
        if (uploadedFiles.length === 0) {
          alert('Please select at least one file to upload.');
          setUploading(false);
          return;
        }

        const formDataToSend = new FormData();
        formDataToSend.append('title', formData.title);
        formDataToSend.append('description', formData.description);
        formDataToSend.append('category', formData.category);
        formDataToSend.append('type', formData.type);
        formDataToSend.append('tags', formData.tags);
        formDataToSend.append('date', formData.date);
        formDataToSend.append('featured', formData.featured);
        uploadedFiles.forEach((fileObj) => {
          formDataToSend.append('files', fileObj.file);
        });

        response = await axios.post(`${API_BASE_URL}/api/media/upload`, formDataToSend, {
          headers: {
            'Content-Type': 'multipart/form-data'
          },
          onUploadProgress: (progressEvent) => {
            if (progressEvent.total) {
              const percent = Math.round((progressEvent.loaded * 100) / progressEvent.total);
              setProgress(percent);
            }
          }
        });
      } else {
        if (!formData.url.trim()) {
          alert('Please enter a valid URL.');
          setUploading(false);
          return;
        }

        response = await axios.post(`${API_BASE_URL}/api/media/manual`, {
          title: formData.title,
          description: formData.description,
          category: formData.category,
          type: formData.type,
          tags: formData.tags,
          date: formData.date,
          featured: formData.featured,
          url: formData.url,
          thumbnail: formData.thumbnail,
          source: formData.source,
          externalPlatform: formData.externalPlatform
        });
      }

      if (response?.data?.success) {
        setUploadSuccess(true);
        alert(
          entryMode === 'upload'
            ? `${response.data.count} file(s) uploaded successfully!`
            : 'Media link added successfully!'
        );
        resetForm();
        setTimeout(() => setUploadSuccess(false), 3000);
      }
    } catch (error) {
      console.error('Upload error:', error.response?.data || error.message);
      alert('Upload failed: ' + (error.response?.data?.error || error.message || 'Unknown error'));
    } finally {
      setUploading(false);
      setProgress(0);
    }
  };

  const removeFile = (index) => {
    setUploadedFiles(prev => {
      const newFiles = [...prev];
      // Revoke object URL to prevent memory leaks
      if (newFiles[index].preview) {
        URL.revokeObjectURL(newFiles[index].preview);
      }
      newFiles.splice(index, 1);
      return newFiles;
    });
  };

  const getFileIcon = (type) => {
    switch (type) {
      case 'gallery': return <FaImage className="text-blue-500" />;
      case 'videos': return <FaVideo className="text-red-500" />;
      case 'podcasts': return <FaMusic className="text-purple-500" />;
      case 'news': return <FaFileAlt className="text-green-500" />;
      default: return <FaCalendar className="text-yellow-500" />;
    }
  };

  // Clean up object URLs on unmount
  React.useEffect(() => {
    return () => {
      uploadedFiles.forEach(file => {
        if (file.preview) {
          URL.revokeObjectURL(file.preview);
        }
      });
    };
  }, [uploadedFiles]);

  return (
    <div className="max-w-4xl mx-auto p-6">
      <h2 className="text-3xl font-bold mb-6">Upload Media</h2>
      
      {uploadSuccess && (
        <div className="mb-6 p-4 bg-green-50 border border-green-200 rounded-lg">
          <div className="flex items-center text-green-700">
            <FaCheck className="mr-3" />
            <span className="font-medium">Files uploaded successfully!</span>
          </div>
        </div>
      )}
      
      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Form Fields */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium mb-2">Title *</label>
            <input
              type="text"
              required
              value={formData.title}
              onChange={(e) => setFormData({...formData, title: e.target.value})}
              className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              placeholder="Enter media title"
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium mb-2">Media Type</label>
            <select
              value={formData.type}
              onChange={(e) => setFormData({...formData, type: e.target.value})}
              className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            >
              <option value="gallery">Photo Gallery</option>
              <option value="events">Events</option>
              <option value="videos">Videos</option>
              <option value="news">News & Articles</option>
              <option value="podcasts">Podcasts</option>
              <option value="others">Others</option>
            </select>
          </div>
        </div>

        <div className="bg-gray-50 rounded-xl p-4">
          <label className="block text-sm font-medium mb-3">How do you want to add media?</label>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <button
              type="button"
              onClick={() => setEntryMode('upload')}
              className={`p-3 rounded-lg border font-medium transition ${
                entryMode === 'upload'
                  ? 'bg-blue-600 text-white border-blue-600'
                  : 'bg-white text-gray-700 border-gray-300 hover:border-blue-400'
              }`}
            >
              Upload files (images/videos/audio/docs)
            </button>
            <button
              type="button"
              onClick={() => setEntryMode('manual')}
              className={`p-3 rounded-lg border font-medium transition ${
                entryMode === 'manual'
                  ? 'bg-blue-600 text-white border-blue-600'
                  : 'bg-white text-gray-700 border-gray-300 hover:border-blue-400'
              }`}
            >
              Add media via link (YouTube/podcast/event/other)
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium mb-2">Category</label>
            <select
              value={formData.category}
              onChange={(e) => setFormData({...formData, category: e.target.value})}
              className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            >
              <option value="General">General</option>
              <option value="Summit">Summit</option>
              <option value="Workshop">Workshop</option>
              <option value="Event">Event</option>
              <option value="Training">Training</option>
              <option value="Interview">Interview</option>
              <option value="Awards">Awards</option>
              <option value="Team">Team</option>
              <option value="Service">Service</option>
              <option value="Entrepreneurship">Entrepreneurship</option>
              <option value="Culture">Culture</option>
            </select>
          </div>
          
          <div>
            <label className="block text-sm font-medium mb-2">Date</label>
            <input
              type="date"
              value={formData.date}
              onChange={(e) => setFormData({...formData, date: e.target.value})}
              className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            />
          </div>
        </div>
        
        <div>
          <label className="block text-sm font-medium mb-2">Description</label>
          <textarea
            value={formData.description}
            onChange={(e) => setFormData({...formData, description: e.target.value})}
            className="w-full p-3 border rounded-lg h-32 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            placeholder="Enter media description"
          />
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium mb-2">Tags (comma separated)</label>
            <input
              type="text"
              value={formData.tags}
              onChange={(e) => setFormData({...formData, tags: e.target.value})}
              className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              placeholder="tag1, tag2, tag3"
            />
            <p className="text-xs text-gray-500 mt-1">Separate tags with commas</p>
          </div>
          
          <div className="flex items-center justify-start md:justify-center">
            <div className="flex items-center">
              <input
                type="checkbox"
                id="featured"
                checked={formData.featured}
                onChange={(e) => setFormData({...formData, featured: e.target.checked})}
                className="mr-3 h-5 w-5 rounded focus:ring-2 focus:ring-blue-500"
              />
              <label htmlFor="featured" className="text-sm font-medium">
                Mark as Featured Media
              </label>
            </div>
          </div>
        </div>
        
        {entryMode === 'manual' && (
          <div className="bg-white border rounded-2xl p-6 space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium mb-2">Link Source</label>
                <select
                  value={formData.source}
                  onChange={(e) => {
                    const source = e.target.value;
                    setFormData((prev) => ({
                      ...prev,
                      source,
                      type: source === 'youtube' ? 'videos' : prev.type
                    }));
                  }}
                  className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                >
                  <option value="external">External Link</option>
                  <option value="youtube">YouTube Video</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">External Platform</label>
                <select
                  value={formData.externalPlatform}
                  onChange={(e) => setFormData({ ...formData, externalPlatform: e.target.value })}
                  className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  disabled={formData.source === 'youtube'}
                >
                  <option value="other">Other</option>
                  <option value="spotify">Spotify</option>
                  <option value="soundcloud">SoundCloud</option>
                  <option value="eventbrite">Eventbrite</option>
                  <option value="website">Website</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">
                {formData.source === 'youtube' ? (
                  <span className="inline-flex items-center gap-2"><FaYoutube /> YouTube URL *</span>
                ) : (
                  <span className="inline-flex items-center gap-2"><FaLink /> Media URL *</span>
                )}
              </label>
              <input
                type="url"
                required={entryMode === 'manual'}
                value={formData.url}
                onChange={(e) => setFormData({ ...formData, url: e.target.value })}
                className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                placeholder={formData.source === 'youtube' ? 'https://www.youtube.com/watch?v=...' : 'https://...'}
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">Thumbnail URL (optional)</label>
              <input
                type="url"
                value={formData.thumbnail}
                onChange={(e) => setFormData({ ...formData, thumbnail: e.target.value })}
                className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                placeholder="https://example.com/thumbnail.jpg"
              />
              <p className="text-xs text-gray-500 mt-1">If empty for YouTube, thumbnail is auto-generated.</p>
            </div>
          </div>
        )}

        {/* Dropzone */}
        {entryMode === 'upload' && (
          <div
            {...getRootProps()}
            className={`border-2 border-dashed rounded-2xl p-8 md:p-12 text-center cursor-pointer transition-all duration-300 ${
              isDragActive
                ? 'border-blue-500 bg-blue-50'
                : 'border-gray-300 hover:border-blue-400 hover:bg-gray-50'
            }`}
          >
            <input {...getInputProps()} />
            <div className="flex flex-col items-center">
              <div className={`p-4 rounded-full mb-4 ${isDragActive ? 'bg-blue-100' : 'bg-gray-100'}`}>
                <FaUpload className={`text-3xl ${isDragActive ? 'text-blue-500' : 'text-gray-400'}`} />
              </div>
              <p className="text-lg font-medium mb-2">
                {isDragActive ? 'Drop files here...' : 'Drag & drop files here'}
              </p>
              <p className="text-gray-500 mb-2">or click to select files</p>
              <p className="text-sm text-gray-400">
                Supports images (PNG, JPG, GIF, WebP), videos (MP4, WebM), audio (MP3, WAV), PDFs
              </p>
              <p className="text-xs text-gray-400 mt-2">Max 100MB per file</p>
            </div>
          </div>
        )}
        
        {/* Uploaded Files Preview */}
        {entryMode === 'upload' && uploadedFiles.length > 0 && (
          <div className="mt-6">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-lg font-medium">Selected Files ({uploadedFiles.length})</h3>
              <button
                type="button"
                onClick={() => {
                  uploadedFiles.forEach(file => {
                    if (file.preview) URL.revokeObjectURL(file.preview);
                  });
                  setUploadedFiles([]);
                }}
                className="text-sm text-red-600 hover:text-red-800"
              >
                Clear All
              </button>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
              {uploadedFiles.map((fileObj, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="relative bg-white border border-gray-200 rounded-xl p-3 shadow-sm hover:shadow-md transition-shadow"
                >
                  <button
                    type="button"
                    onClick={() => removeFile(index)}
                    className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full p-1 hover:bg-red-600 transition-colors"
                    title="Remove file"
                  >
                    <FaTimes size={12} />
                  </button>
                  
                  <div className="mb-3">
                    {fileObj.file.type.startsWith('image/') ? (
                      <img
                        src={fileObj.preview}
                        alt={fileObj.file.name}
                        className="w-full h-32 object-cover rounded-lg"
                        onLoad={() => URL.revokeObjectURL(fileObj.preview)}
                      />
                    ) : (
                      <div className="w-full h-32 bg-gray-100 rounded-lg flex flex-col items-center justify-center p-2">
                        <div className="text-2xl mb-2">
                          {getFileIcon(fileObj.type)}
                        </div>
                        <div className={`text-xs px-2 py-1 rounded-full ${
                          fileObj.type === 'gallery' ? 'bg-blue-100 text-blue-800' :
                          fileObj.type === 'videos' ? 'bg-red-100 text-red-800' :
                          fileObj.type === 'podcasts' ? 'bg-purple-100 text-purple-800' :
                          fileObj.type === 'news' ? 'bg-green-100 text-green-800' :
                          'bg-yellow-100 text-yellow-800'
                        }`}>
                          {fileObj.type}
                        </div>
                      </div>
                    )}
                  </div>
                  
                  <div>
                    <p className="text-xs font-medium truncate mb-1" title={fileObj.file.name}>
                      {fileObj.file.name}
                    </p>
                    <p className="text-xs text-gray-500">
                      {(fileObj.file.size / 1024 / 1024).toFixed(2)} MB
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        )}
        
        {/* Upload Button */}
        <div className="pt-6">
          <button
            type="submit"
            disabled={uploading || (entryMode === 'upload' && uploadedFiles.length === 0)}
            className="w-full py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-bold rounded-xl hover:from-blue-700 hover:to-purple-700 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center shadow-lg hover:shadow-xl transition-all duration-300"
          >
            {uploading ? (
              <>
                <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-white mr-3"></div>
                {entryMode === 'upload' ? `Uploading... ${progress}%` : 'Saving...'}
              </>
            ) : (
              <>
                <FaUpload className="mr-3" />
                {entryMode === 'upload'
                  ? `Upload ${uploadedFiles.length} File${uploadedFiles.length !== 1 ? 's' : ''}`
                  : 'Save Media Link'}
              </>
            )}
          </button>
          
          {entryMode === 'upload' && uploadedFiles.length === 0 && (
            <p className="text-sm text-gray-500 text-center mt-3">
              Add files to enable upload
            </p>
          )}
        </div>
      </form>
    </div>
  );
};

export default MediaUpload;