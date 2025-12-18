import React from 'react';
import Navbar from './Navbar';
import RightSidebar from './RightSidebar';

export default function MainLayout({ children }) {
  return (
    <div className="min-h-screen bg-slate-950 text-white font-sans selection:bg-cyan-500/30">
        
      {/* Background Mesh Gradient (Subtle) */}
      <div className="fixed inset-0 z-[-1] pointer-events-none overflow-hidden">
        <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-purple-900/10 rounded-full blur-[120px] opacity-30" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-cyan-900/10 rounded-full blur-[120px] opacity-30" />
      </div>

      <Navbar />

      <main className="max-w-7xl mx-auto px-4 md:px-6 py-8 pt-24">
        {/* Strict 12-Column Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 relative">
          
          {/* Left Column: Feed / Content (Span 8) */}
          <div className="lg:col-span-8 flex flex-col gap-6">
             {children}
          </div>

          {/* Right Column: Sidebar (Span 4) */}
          <RightSidebar />
          
        </div>
      </main>
    </div>
  );
}
