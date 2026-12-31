import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import 'aos/dist/aos.css';
import AOS from 'aos';

// Components
import Layout from './components/Layout/Layout';

// Pages
import HomePage from './pages/HomePage';
import AboutPage from './pages/AboutPage';
import DNARoadmapPage from './pages/DNARoadmapPage';
import ProgramsPage from './pages/ProgramsPage';
import PartnershipsPage from './pages/PartnershipsPage';
import ProjectsPage from './pages/ProjectsPage';
import MediaPage from './pages/MediaPage';
import FAQPage from './pages/FAQPage';
import JoinPage from './pages/JoinPage';
import ContactPage from './pages/ContactPage';
import AdminRoute from './components/Admin/AdminRoute';
import MediaUpload from './components/Admin/MediaUpload';
import MediaManager from './components/Admin/MediaManager';
import AdminLogin from './pages/AdminLogin';
import AdminDashboard from './pages/AdminDashboard';
import MembersDashboard from './components/Admin/MembersDashboard';
import Story from './components/About/Story';
import Team from './components/About/Team';
import VisionMission from './components/About/VisionMission';
import FounderMessage from './components/About/FounderMessage';
// Initialize AOS
AOS.init({
  duration: 1000,
  once: true,
  offset: 100,
});

function App() {
  return (
    <Router future={{
      v7_startTransition: true,
      v7_relativeSplatPath: true // Add this to fix the warning
    }}>
      <Layout>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/what-is-dna" element={<DNARoadmapPage />} />
          <Route path="/programs" element={<ProgramsPage />} />
          <Route path="/partnerships" element={<PartnershipsPage />} />
          <Route path="/projects" element={<ProjectsPage />} />
          <Route path="/media" element={<MediaPage />} />
          <Route path="/faqs" element={<FAQPage />} />
          <Route path="/join" element={<JoinPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/admin/media/upload" element={<AdminRoute><MediaUpload /></AdminRoute>} />
          <Route path="/admin/media/manage" element={<AdminRoute><MediaManager /></AdminRoute>} />
          <Route path="/admin/login" element={<AdminLogin />} />
          <Route path="/admin/dashboard" element={<AdminRoute><AdminDashboard /></AdminRoute>} />
          <Route path="/admin/members" element={<MembersDashboard />} />
          <Route path="/about/story" element={<Story />} />
          <Route path="/about/team" element={<Team />} />
          <Route path="/about/visionmission" element={<VisionMission />} />
          <Route path="/about/foundermessage" element={<FounderMessage />} />
        
         


        </Routes>
        <ToastContainer 
          position="top-right"
          autoClose={3000}
          hideProgressBar={false}
          newestOnTop={false}
          closeOnClick
          rtl={false}
          pauseOnFocusLoss
          draggable
          pauseOnHover
        />
      </Layout>
    </Router>
  );
}

export default App;