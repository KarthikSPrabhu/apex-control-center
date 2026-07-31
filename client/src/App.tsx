import React, { useState } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import Sidebar from './components/layout/Sidebar';
import Navbar from './components/layout/Navbar';
import DashboardPage from './features/dashboard/DashboardPage';
import ServicesPage from './features/services/ServicesPage';
import SystemPage from './features/system/SystemPage';
import DockerPage from './features/docker/DockerPage';
import SshPage from './features/ssh/SshPage';
import LogsPage from './features/logs/LogsPage';
import SettingsPage from './features/settings/SettingsPage';
import AboutPage from './features/about/AboutPage';

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      refetchOnWindowFocus: false,
      retry: 1,
    },
  },
});

export const App: React.FC = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <QueryClientProvider client={queryClient}>
      <BrowserRouter>
        <div className="relative flex h-screen w-screen overflow-hidden bg-background dot-mesh-bg">
          {/* Ambient background glow orbs */}
          <div className="hidden dark:block absolute -top-40 -right-40 h-[600px] w-[600px] rounded-full bg-indigo-500/10 blur-[150px] pointer-events-none z-0" />
          <div className="hidden dark:block absolute -bottom-40 -left-40 h-[600px] w-[600px] rounded-full bg-violet-600/10 blur-[150px] pointer-events-none z-0" />
          <div className="hidden dark:block absolute top-1/2 left-1/3 h-[400px] w-[400px] rounded-full bg-cyan-500/5 blur-[120px] pointer-events-none z-0 animate-float" />

          <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />
          <div className="relative flex flex-1 flex-col overflow-hidden z-10">
            <Navbar onMenuToggle={() => setSidebarOpen(true)} />
            <main className="flex-1 overflow-y-auto px-6 py-8">
              <Routes>
                <Route path="/" element={<DashboardPage />} />
                <Route path="/services" element={<ServicesPage />} />
                <Route path="/system" element={<SystemPage />} />
                <Route path="/docker" element={<DockerPage />} />
                <Route path="/ssh" element={<SshPage />} />
                <Route path="/logs" element={<LogsPage />} />
                <Route path="/settings" element={<SettingsPage />} />
                <Route path="/about" element={<AboutPage />} />
              </Routes>
            </main>
          </div>
        </div>
      </BrowserRouter>
    </QueryClientProvider>
  );
};

export default App;
