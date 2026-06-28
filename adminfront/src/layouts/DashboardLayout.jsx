import React from 'react';
import { Outlet } from 'react-router-dom';
import Sidebar from '../components/layout/Sidebar';
import Navbar from '../components/layout/Navbar';
import Breadcrumb from '../components/layout/Breadcrumb';
import Footer from '../components/layout/Footer';

export const DashboardLayout = () => {
  return (
    <div className="min-h-screen flex flex-col md:flex-row bg-bg-main text-text-main transition-colors duration-200">
      {/* Collapsible Sidebar */}
      <Sidebar />

      {/* Main Panel Frame */}
      <div className="flex-1 flex flex-col min-h-screen w-full overflow-hidden">
        {/* Top Navbar */}
        <Navbar />

        {/* Main Content Grid */}
        <main className="flex-1 p-5 md:p-6 flex flex-col overflow-y-auto w-full">
          {/* Breadcrumb links */}
          <Breadcrumb />

          {/* Subpage routes */}
          <div className="flex-grow">
            <Outlet />
          </div>
        </main>

        {/* Footer elements */}
        <Footer />
      </div>
    </div>
  );
};

export default DashboardLayout;
