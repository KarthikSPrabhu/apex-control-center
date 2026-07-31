import React, { useState } from 'react';
import { Bell, Menu, Sun, Moon, CheckCircle, ShieldAlert, Cpu } from 'lucide-react';
import { useHealthCheck } from '../../lib/api';

interface NavbarProps {
  onMenuToggle: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onMenuToggle }) => {
  const [theme, setTheme] = useState<'dark' | 'light'>('dark');
  const [showNotifications, setShowNotifications] = useState(false);

  // Dynamic API Health check
  const { data: healthData, isSuccess } = useHealthCheck();

  const toggleTheme = () => {
    const nextTheme = theme === 'dark' ? 'light' : 'dark';
    setTheme(nextTheme);
    const root = window.document.documentElement;
    if (nextTheme === 'light') {
      root.classList.remove('dark');
      root.classList.add('light');
    } else {
      root.classList.remove('light');
      root.classList.add('dark');
    }
  };

  // Simulated notifications
  const [notifications, setNotifications] = useState([
    { id: 1, text: 'Home Assistant completed backups successfully.', time: '10m ago', read: false },
    { id: 2, text: 'Docker Container "mosquitto" restarted.', time: '1h ago', read: false },
    { id: 3, text: 'System load exceeded 85% threshold.', time: '2h ago', read: true },
  ]);

  const unreadCount = notifications.filter((n) => !n.read).length;

  const markAllAsRead = () => {
    setNotifications(notifications.map((n) => ({ ...n, read: true })));
  };

  const isHealthy = isSuccess && healthData?.status === 'healthy';

  return (
    <header className="sticky top-0 z-30 flex h-16 w-full items-center justify-between border-b border-border bg-card/65 backdrop-blur-md px-6">
      <div className="flex items-center space-x-4">
        {/* Toggle Sidebar Menu on mobile */}
        <button
          onClick={onMenuToggle}
          className="rounded-lg p-2 text-zinc-500 hover:bg-zinc-100 dark:hover:bg-zinc-900 hover:text-zinc-800 dark:hover:text-zinc-250 lg:hidden transition-colors"
        >
          <Menu className="h-5 w-5" />
        </button>

        {/* Server status indicator */}
        <div className="flex items-center space-x-3 rounded-full bg-zinc-100/60 dark:bg-zinc-900/60 px-3.5 py-1 text-xs border border-border shadow-sm">
          <span className="relative flex h-2 w-2">
            <span
              className={`absolute inline-flex h-full w-full rounded-full opacity-75 animate-pulse-ring ${isHealthy ? 'bg-emerald-400' : 'bg-amber-400'}`}
            ></span>
            <span
              className={`relative inline-flex rounded-full h-2 w-2 ${isHealthy ? 'bg-emerald-500' : 'bg-amber-500'}`}
            ></span>
          </span>
          <span className="font-semibold text-zinc-650 dark:text-zinc-300 font-mono tracking-tight">
            SYSTEM STATUS:{' '}
            <span
              className={
                isHealthy
                  ? 'text-emerald-600 dark:text-emerald-400'
                  : 'text-amber-600 dark:text-amber-400'
              }
            >
              {isHealthy ? 'ONLINE' : 'OFFLINE'}
            </span>
          </span>
        </div>
      </div>

      <div className="flex items-center space-x-3">
        {/* Theme Toggle */}
        <button
          onClick={toggleTheme}
          className="rounded-lg p-2 text-zinc-500 dark:text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-900 hover:border-border border border-transparent transition-all"
          title="Toggle Theme"
        >
          {theme === 'dark' ? <Sun className="h-4.5 w-4.5" /> : <Moon className="h-4.5 w-4.5" />}
        </button>

        {/* Notifications Dropdown */}
        <div className="relative">
          <button
            onClick={() => setShowNotifications(!showNotifications)}
            className={`relative rounded-lg p-2 transition-all border border-transparent ${showNotifications ? 'bg-zinc-100 dark:bg-zinc-900 text-zinc-800 dark:text-zinc-100 border-border' : 'text-zinc-500 dark:text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-900 hover:text-zinc-800 dark:hover:text-zinc-200'}`}
            title="Notifications"
          >
            <Bell className="h-4.5 w-4.5" />
            {unreadCount > 0 && (
              <span className="absolute top-1.5 right-1.5 flex h-2.5 w-2.5">
                <span className="absolute inline-flex h-full w-full rounded-full bg-indigo-400 opacity-75 animate-ping"></span>
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-indigo-500"></span>
              </span>
            )}
          </button>

          {showNotifications && (
            <>
              <div className="fixed inset-0 z-40" onClick={() => setShowNotifications(false)} />
              <div className="absolute right-0 mt-3 w-84 z-50 rounded-xl border border-border bg-card p-4 shadow-[0_10px_30px_rgba(0,0,0,0.15)] dark:shadow-[0_10px_30px_rgba(0,0,0,0.5)] animate-float">
                <div className="flex items-center justify-between pb-2 border-b border-border mb-2">
                  <span className="font-bold text-xs text-zinc-700 dark:text-zinc-300 font-display tracking-wider">
                    NOTIFICATIONS & ALERTS
                  </span>
                  {unreadCount > 0 && (
                    <button
                      onClick={markAllAsRead}
                      className="text-[10px] text-indigo-600 dark:text-indigo-400 hover:underline hover:text-indigo-500 dark:hover:text-indigo-300 font-semibold"
                    >
                      Mark all read
                    </button>
                  )}
                </div>
                <div className="space-y-2 max-h-60 overflow-y-auto">
                  {notifications.map((notif) => (
                    <div
                      key={notif.id}
                      className={`flex items-start space-x-2.5 p-2.5 rounded-lg transition-colors ${notif.read ? 'opacity-55 hover:bg-zinc-100/50 dark:hover:bg-zinc-900/40' : 'bg-indigo-500/5 hover:bg-indigo-500/10 border border-indigo-500/10'}`}
                    >
                      {notif.id === 3 ? (
                        <ShieldAlert className="h-4.5 w-4.5 text-amber-500 flex-shrink-0 mt-0.5" />
                      ) : (
                        <CheckCircle className="h-4.5 w-4.5 text-emerald-500 flex-shrink-0 mt-0.5" />
                      )}
                      <div className="flex-1 min-w-0">
                        <p className="text-xs text-zinc-700 dark:text-zinc-300 leading-relaxed font-sans">
                          {notif.text}
                        </p>
                        <span className="text-[9px] text-zinc-400 dark:text-zinc-500 font-mono mt-1 block">
                          {notif.time}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </>
          )}
        </div>

        {/* User profile dropdown placeholder */}
        <div className="flex items-center space-x-2.5 border-l border-border pl-4">
          <div className="flex h-8.5 w-8.5 items-center justify-center rounded-full bg-zinc-100 dark:bg-zinc-900/80 border border-border shadow-inner">
            <Cpu className="h-4 w-4 text-indigo-500 dark:text-indigo-400" />
          </div>
          <span className="hidden text-xs font-semibold text-zinc-700 dark:text-zinc-300 md:inline-block font-display">
            Apex Admin
          </span>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
