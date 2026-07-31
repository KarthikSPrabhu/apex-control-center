import React from 'react';
import { Info, Github, Cpu, Heart, CheckCircle } from 'lucide-react';
import { Card, CardHeader, CardTitle, CardContent } from '../../components/ui/Card';

export const AboutPage: React.FC = () => {
  const stack = [
    { category: 'Frontend Core', items: ['React 19', 'Vite', 'TypeScript'] },
    { category: 'UI & Styling', items: ['Tailwind CSS', 'shadcn/ui layout', 'Lucide Icons'] },
    { category: 'Backend Engine', items: ['Node.js', 'Express.js'] },
    { category: 'Data Fetching', items: ['TanStack Query (React Query)', 'Axios'] },
    { category: 'Quality Control', items: ['ESLint', 'Prettier', 'Husky', 'lint-staged'] },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="border-b border-border pb-4">
        <h1 className="text-2xl font-bold tracking-tight text-foreground flex items-center gap-2 font-display">
          <Info className="h-6 w-6 text-indigo-500 animate-float" />
          About Dashboard
        </h1>
        <p className="text-xs text-zinc-550 dark:text-zinc-400 mt-1">
          Detailed monorepo architectures, libraries dependencies listing, and host release
          specifications.
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Project Intro */}
        <Card className="lg:col-span-2 border border-border bg-card">
          <CardHeader>
            <CardTitle className="text-base font-bold font-display tracking-tight text-foreground">
              Apex Smart Home Hub
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4 text-xs text-zinc-650 dark:text-zinc-300 leading-relaxed font-sans">
            <p>
              <strong>Apex Control Center</strong> is the operational administration dashboard for
              the Apex Server host—an Ubuntu-based smart home gateway executing local automations,
              observability clusters, and virtual container instances.
            </p>
            <p>
              Divided into a modern monorepo workspaces configuration, the Apex Control Center
              manages modules for active SSH sessions, docker manager widgets, and real-time MQTT
              metrics integrations without creating monolithic architectural dependencies.
            </p>

            <h3 className="text-sm font-bold text-zinc-800 dark:text-zinc-200 pt-3.5 flex items-center gap-2 font-display">
              <CheckCircle className="h-4.5 w-4.5 text-emerald-600 dark:text-emerald-400" />
              Core Architecture Highlights
            </h3>
            <ul className="list-disc pl-5 space-y-2 text-zinc-550 dark:text-zinc-400 font-sans">
              <li>
                <strong className="text-zinc-700 dark:text-zinc-300">
                  Modular Workspace Separation
                </strong>
                : Deploys clear, sandboxed packages (`client`, `server`, and shared models `shared`)
                for maximum maintainability.
              </li>
              <li>
                <strong className="text-zinc-700 dark:text-zinc-300">
                  Simulated State Controller
                </strong>
                : Coordinates API mutations with in-memory service adapters, allowing full debugging
                without modifying local docker sockets.
              </li>
              <li>
                <strong className="text-zinc-700 dark:text-zinc-300">Shared Types Interface</strong>
                : Features compile-time TypeScript models (`@apex/shared`) directly integrated into
                front-to-back api communication.
              </li>
            </ul>
          </CardContent>
        </Card>

        {/* Tech Badges Sidebar */}
        <Card className="border border-border bg-card">
          <CardHeader>
            <CardTitle className="text-sm font-bold font-display tracking-tight text-foreground">
              Technology Stack
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4.5">
            {stack.map((group) => (
              <div key={group.category} className="space-y-1.5">
                <span className="text-[9px] text-zinc-500 font-mono uppercase tracking-wider font-bold block">
                  {group.category}
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {group.items.map((item) => (
                    <span
                      key={item}
                      className="bg-zinc-100 dark:bg-zinc-900/60 text-zinc-700 dark:text-zinc-300 text-[10px] font-mono font-semibold px-2 py-0.5 rounded-md border border-border dark:border-zinc-850"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>

      {/* GitHub project statistics metadata */}
      <Card className="border border-border bg-card">
        <CardContent className="p-6 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div className="flex items-center space-x-3.5">
            <div className="h-10 w-10 bg-zinc-100 dark:bg-zinc-900 rounded-lg flex items-center justify-center border border-border shadow-sm">
              <Github className="h-5 w-5 text-zinc-700 dark:text-zinc-200" />
            </div>
            <div>
              <span className="text-xs font-bold text-zinc-800 dark:text-zinc-200 block font-display">
                Open Source Portal
              </span>
              <span className="text-[9px] text-zinc-500 font-mono block mt-0.5">
                Workspace default branch: develop integration
              </span>
            </div>
          </div>

          <div className="flex flex-wrap gap-2.5 text-xs font-semibold">
            <a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-950 px-4 py-2 rounded-lg flex items-center space-x-1.5 shadow-sm hover:bg-zinc-800 dark:hover:bg-zinc-200 transition-colors h-9"
            >
              <Github className="h-4 w-4" />
              <span>GitHub Repository</span>
            </a>
            <div className="bg-zinc-100 dark:bg-zinc-900 border border-border text-zinc-600 dark:text-zinc-400 px-4 py-2 rounded-lg flex items-center space-x-1.5 h-9 font-mono">
              <Cpu className="h-4 w-4 text-indigo-500 dark:text-indigo-400" />
              <span>v0.1.0-alpha</span>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Footer */}
      <div className="text-center text-[9px] text-zinc-500 dark:text-zinc-650 flex items-center justify-center gap-1.5 pt-2 font-mono">
        <span>Made with</span>
        <Heart className="h-3 w-3 text-rose-500 fill-rose-500 animate-pulse" />
        <span>for Apex Control Systems.</span>
      </div>
    </div>
  );
};

export default AboutPage;
