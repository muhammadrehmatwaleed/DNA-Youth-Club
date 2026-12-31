import React from 'react';
import Navbar from './Navbar';
import Footer from './Footer';
import BackendCheck from '../Common/BackendCheck'; // Add this
import AIAssistant from '../Common/AIAssistant';

const Layout = ({ children }) => {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-grow">{children}</main>
      <Footer />
      <BackendCheck /> {/* Add this line */}
      <AIAssistant />
    </div>
  );
};

export default Layout;