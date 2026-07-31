import React from 'react';
import { NavLink } from 'react-router-dom';
import {
  LayoutDashboard,
  Layers,
  Package,
  Terminal,
  FileText,
  Settings,
  Info,
  X,
  Cpu,
} from 'lucide-react';
import { cn } from '../../lib/utils';

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

const menuItems = [
  {
    name: 'Dashboard',
    path: '/',
    icon: LayoutDashboard,
    activeClass:
      'bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 border-l-2 border-indigo-500 rounded-l-none shadow-[inset_0_0_12px_rgba(99,102,241,0.04)]',
  },
  {
    name: 'Services',
    path: '/services',
    icon: Layers,
    activeClass:
      'bg-violet-500/10 text-violet-600 dark:text-violet-400 border-l-2 border-violet-500 rounded-l-none shadow-[inset_0_0_12px_rgba(139,92,246,0.04)]',
  },
  {
    name: 'Docker',
    path: '/docker',
    icon: Package,
    activeClass:
      'bg-cyan-500/10 text-cyan-600 dark:text-cyan-400 border-l-2 border-cyan-500 rounded-l-none shadow-[inset_0_0_12px_rgba(6,182,212,0.04)]',
  },
  {
    name: 'SSH Terminal',
    path: '/ssh',
    icon: Terminal,
    activeClass:
      'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-l-2 border-emerald-500 rounded-l-none shadow-[inset_0_0_12px_rgba(16,185,129,0.04)]',
  },
  {
    name: 'Logs',
    path: '/logs',
    icon: FileText,
    activeClass:
      'bg-amber-500/10 text-amber-600 dark:text-amber-400 border-l-2 border-amber-500 rounded-l-none shadow-[inset_0_0_12px_rgba(245,158,11,0.04)]',
  },
  {
    name: 'Settings',
    path: '/settings',
    icon: Settings,
    activeClass:
      'bg-rose-500/10 text-rose-600 dark:text-rose-400 border-l-2 border-rose-500 rounded-l-none shadow-[inset_0_0_12px_rgba(244,63,94,0.04)]',
  },
  {
    name: 'About',
    path: '/about',
    icon: Info,
    activeClass:
      'bg-zinc-100 dark:bg-zinc-800/30 text-zinc-800 dark:text-zinc-300 border-l-2 border-zinc-500 rounded-l-none',
  },
];

export const Sidebar: React.FC<SidebarProps> = ({ isOpen, onClose }) => {
  return (
    <>
      {/* Mobile Drawer Backdrop */}
      {isOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/60 backdrop-blur-md lg:hidden"
          onClick={onClose}
        />
      )}

      <aside
        className={cn(
          'fixed inset-y-0 left-0 z-50 flex w-66 flex-col border-r border-border bg-card/85 backdrop-blur-2xl transition-transform duration-300 lg:static lg:translate-x-0',
          {
            'translate-x-0': isOpen,
            '-translate-x-full': !isOpen,
          },
        )}
      >
        {/* Header Header */}
        <div className="flex h-16 items-center justify-between px-6 border-b border-border">
          <div className="flex items-center space-x-3">
            <div className="relative flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-tr from-indigo-600 to-violet-500 shadow-[0_0_15px_rgba(99,102,241,0.2)]">
              <Cpu className="h-4.5 w-4.5 text-white animate-pulse" />
            </div>
            <span className="font-extrabold text-sm tracking-wider bg-clip-text text-transparent bg-gradient-to-r from-zinc-800 via-zinc-700 to-zinc-500 dark:from-white dark:via-zinc-200 dark:to-zinc-400 font-display">
              APEX SERVER
            </span>
          </div>
          <button
            onClick={onClose}
            className="rounded-md p-1.5 text-zinc-500 hover:bg-zinc-100 dark:hover:bg-zinc-900 hover:text-zinc-800 dark:hover:text-zinc-250 lg:hidden transition-colors"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Navigation Links */}
        <nav className="flex-1 space-y-1.5 px-4 py-6">
          {menuItems.map((item) => (
            <NavLink
              key={item.name}
              to={item.path}
              onClick={onClose}
              className={({ isActive }) =>
                cn(
                  'group relative flex items-center space-x-3 rounded-lg px-4 py-3 text-sm font-medium transition-all duration-300',
                  isActive
                    ? item.activeClass
                    : 'text-zinc-500 hover:bg-zinc-100/70 hover:text-zinc-800 dark:text-zinc-400 dark:hover:bg-zinc-900/40 dark:hover:text-zinc-200',
                )
              }
            >
              <item.icon className="h-5 w-5 flex-shrink-0 transition-transform group-hover:scale-105 duration-300" />
              <span>{item.name}</span>

              {/* Decorative hover dot */}
              <span className="absolute right-4 h-1.5 w-1.5 rounded-full bg-indigo-500/80 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </NavLink>
          ))}
        </nav>

        {/* Footer profile indicator */}
        <div className="border-t border-border p-4 flex items-center space-x-3 bg-zinc-900/5 dark:bg-zinc-950/20">
          <div className="relative">
            <div className="h-9.5 w-9.5 rounded-full bg-zinc-100 dark:bg-zinc-900 flex items-center justify-center border border-border">
              <span className="text-xs font-bold text-zinc-650 dark:text-zinc-300">HA</span>
            </div>
            <span className="absolute bottom-0 right-0 h-2.5 w-2.5 rounded-full bg-emerald-500 border-2 border-white dark:border-zinc-950 animate-pulse-ring" />
          </div>
          <div className="flex flex-col min-w-0">
            <span className="text-xs font-semibold text-zinc-800 dark:text-zinc-200 truncate">
              Host Administrator
            </span>
            <span className="text-[10px] text-zinc-500 font-mono truncate">admin@apex.local</span>
          </div>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;
