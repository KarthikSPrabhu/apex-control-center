import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useSystemInfo, useServices, useDockerContainers } from '../../lib/api';
import { Activity, Cpu, Layers, Package, ArrowUpRight, Terminal, Server, Info } from 'lucide-react';
import {
  Card,
  CardHeader,
  CardTitle,
  CardContent,
  CardDescription,
} from '../../components/ui/Card';
import Badge from '../../components/ui/Badge';

interface MiniLog {
  time: string;
  source: string;
  msg: string;
}

const serviceStyleMap: Record<
  string,
  { gradient: string; border: string; glow: string; text: string }
> = {
  'home-assistant': {
    gradient: 'from-orange-500/5 to-transparent dark:from-orange-600/8 dark:to-orange-500/2',
    border:
      'border-border hover:border-orange-500/30 dark:border-zinc-900 dark:hover:border-orange-500/30 dark:group-hover:border-orange-500/40',
    glow: 'group-hover:shadow-[0_0_25px_rgba(249,115,22,0.06)] dark:group-hover:shadow-[0_0_25px_rgba(249,115,22,0.12)]',
    text: 'text-orange-600 dark:text-orange-400',
  },
  'node-red': {
    gradient: 'from-rose-500/5 to-transparent dark:from-rose-600/8 dark:to-rose-500/2',
    border:
      'border-border hover:border-rose-500/30 dark:border-zinc-900 dark:hover:border-rose-500/30 dark:group-hover:border-rose-500/40',
    glow: 'group-hover:shadow-[0_0_25px_rgba(244,63,94,0.06)] dark:group-hover:shadow-[0_0_25px_rgba(244,63,94,0.12)]',
    text: 'text-rose-600 dark:text-rose-400',
  },
  grafana: {
    gradient: 'from-yellow-500/5 to-transparent dark:from-yellow-600/8 dark:to-yellow-500/2',
    border:
      'border-border hover:border-yellow-500/30 dark:border-zinc-900 dark:hover:border-yellow-500/30 dark:group-hover:border-yellow-500/40',
    glow: 'group-hover:shadow-[0_0_25px_rgba(234,179,8,0.06)] dark:group-hover:shadow-[0_0_25px_rgba(234,179,8,0.12)]',
    text: 'text-amber-600 dark:text-yellow-400',
  },
  influxdb: {
    gradient: 'from-cyan-500/5 to-transparent dark:from-cyan-600/8 dark:to-cyan-500/2',
    border:
      'border-border hover:border-cyan-500/30 dark:border-zinc-900 dark:hover:border-cyan-500/30 dark:group-hover:border-cyan-500/40',
    glow: 'group-hover:shadow-[0_0_25px_rgba(6,182,212,0.06)] dark:group-hover:shadow-[0_0_25px_rgba(6,182,212,0.12)]',
    text: 'text-cyan-600 dark:text-cyan-400',
  },
};

export const DashboardPage: React.FC = () => {
  const { data: system } = useSystemInfo(3000);
  const { data: services } = useServices();
  const { data: containers } = useDockerContainers();

  const [liveLogs, setLiveLogs] = useState<MiniLog[]>([
    {
      time: '20:25:01',
      source: 'system',
      msg: 'System monitor successfully initialized daemon telemetry listener.',
    },
    {
      time: '20:25:02',
      source: 'docker',
      msg: 'Container telemetry link created for host socket.',
    },
    {
      time: '20:25:05',
      source: 'home-assistant',
      msg: 'Syncing MQTT status for sensors/temperature',
    },
  ]);

  // Feed logs live on dashboard home
  useEffect(() => {
    const logsPool = [
      { source: 'system', msg: 'CPU temperature stabilized at 48 C' },
      { source: 'home-assistant', msg: 'User admin checked status of smart thermostat node' },
      { source: 'docker', msg: 'Docker API socket ping responded in 1ms' },
      { source: 'mosquitto', msg: 'Broker verified authentication for esp32-living-room' },
    ];

    const interval = setInterval(() => {
      const log = logsPool[Math.floor(Math.random() * logsPool.length)];
      const now = new Date().toLocaleTimeString();
      setLiveLogs((prev) => [...prev.slice(-3), { time: now, source: log.source, msg: log.msg }]);
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  const totalContainers = containers?.length || 0;
  const runningContainers = containers?.filter((c) => c.state === 'running').length || 0;

  const ramPercent = system ? Math.round((system.ram.used / system.ram.total) * 100) : 0;
  const diskPercent = system ? Math.round((system.disk.used / system.disk.total) * 100) : 0;

  // Filter 4 core/automation services for home page launcher
  const quickAccessServices = services
    ?.filter((s) => s.id !== 'docker-management' && s.id !== 'ssh-terminal')
    .slice(0, 4);

  // Helper for Circular progress rings with Linear Gradients
  const renderRadialGauge = (percent: number, gradientId: string, glowColor: string) => {
    const radius = 22;
    const circumference = 2 * Math.PI * radius;
    const strokeDashoffset = circumference - (percent / 100) * circumference;

    return (
      <div className="relative flex items-center justify-center">
        <svg className="w-14 h-14 transform -rotate-90">
          <defs>
            <linearGradient id="cpu-grad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#818cf8" />
              <stop offset="100%" stopColor="#4f46e5" />
            </linearGradient>
            <linearGradient id="ram-grad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#34d399" />
              <stop offset="100%" stopColor="#059669" />
            </linearGradient>
            <linearGradient id="disk-grad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#fbbf24" />
              <stop offset="100%" stopColor="#d97706" />
            </linearGradient>
            <linearGradient id="docker-grad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#22d3ee" />
              <stop offset="100%" stopColor="#0891b2" />
            </linearGradient>
          </defs>
          <circle
            cx="28"
            cy="28"
            r={radius}
            className="stroke-zinc-200 dark:stroke-zinc-900"
            strokeWidth="3.5"
            fill="transparent"
          />
          <circle
            cx="28"
            cy="28"
            r={radius}
            stroke={`url(#${gradientId})`}
            className="transition-all duration-500 ease-out"
            strokeWidth="3.5"
            fill="transparent"
            strokeDasharray={circumference}
            strokeDashoffset={strokeDashoffset}
            strokeLinecap="round"
            style={{ filter: `drop-shadow(0 0 3px ${glowColor})` }}
          />
        </svg>
        <span className="absolute text-[10px] font-bold text-zinc-800 dark:text-zinc-100 font-mono">
          {percent}%
        </span>
      </div>
    );
  };

  return (
    <div className="space-y-6">
      {/* Welcome Banner */}
      <div className="flex flex-col space-y-2 md:flex-row md:items-center md:justify-between md:space-y-0">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-foreground flex items-center gap-2.5 font-display">
            <Server className="h-6 w-6 text-indigo-500 animate-float" />
            Control Dashboard
          </h1>
          <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-1">
            Centralized telemetry, virtualization controllers, and service nodes configurations.
          </p>
        </div>
      </div>

      {/* Overview Cards */}
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {/* CPU Load dial */}
        <Card className="border border-border bg-card shadow-2xl relative overflow-hidden group">
          <div className="absolute inset-0 dot-mesh-bg opacity-[0.03] pointer-events-none" />
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-[10px] font-bold text-zinc-400 dark:text-zinc-500 uppercase tracking-widest font-mono">
              CPU Core Load
            </CardTitle>
            <Cpu className="h-4.5 w-4.5 text-indigo-500 group-hover:scale-105 duration-300" />
          </CardHeader>
          <CardContent className="flex items-center justify-between pt-1 z-10 relative">
            <div className="space-y-1">
              <div className="text-2xl font-extrabold text-foreground font-mono">
                {system?.cpu.usage || 0}%
              </div>
              <div className="text-[10px] text-zinc-500 font-mono">
                Temp Core:{' '}
                <span className="text-zinc-700 dark:text-zinc-300 font-semibold">
                  {system?.cpu.temp || 0}°C
                </span>
              </div>
            </div>
            {renderRadialGauge(system?.cpu.usage || 0, 'cpu-grad', 'rgba(99, 102, 241, 0.3)')}
          </CardContent>
        </Card>

        {/* RAM footprint */}
        <Card className="border border-border bg-card shadow-2xl relative overflow-hidden group">
          <div className="absolute inset-0 dot-mesh-bg opacity-[0.03] pointer-events-none" />
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-[10px] font-bold text-zinc-400 dark:text-zinc-500 uppercase tracking-widest font-mono">
              Memory Allocation
            </CardTitle>
            <Activity className="h-4.5 w-4.5 text-emerald-550 dark:text-emerald-400 group-hover:scale-105 duration-300" />
          </CardHeader>
          <CardContent className="flex items-center justify-between pt-1 z-10 relative">
            <div className="space-y-1">
              <div className="text-2xl font-extrabold text-foreground font-mono">{ramPercent}%</div>
              <div className="text-[10px] text-zinc-500 font-mono">
                Used:{' '}
                <span className="text-zinc-700 dark:text-zinc-300 font-semibold">
                  {((system?.ram.used || 0) / (1024 * 1024 * 1024)).toFixed(1)}G
                </span>
              </div>
            </div>
            {renderRadialGauge(ramPercent, 'ram-grad', 'rgba(16, 185, 129, 0.3)')}
          </CardContent>
        </Card>

        {/* Disk usage */}
        <Card className="border border-border bg-card shadow-2xl relative overflow-hidden group">
          <div className="absolute inset-0 dot-mesh-bg opacity-[0.03] pointer-events-none" />
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-[10px] font-bold text-zinc-400 dark:text-zinc-500 uppercase tracking-widest font-mono">
              Storage Footprint
            </CardTitle>
            <Server className="h-4.5 w-4.5 text-amber-500 group-hover:scale-105 duration-300" />
          </CardHeader>
          <CardContent className="flex items-center justify-between pt-1 z-10 relative">
            <div className="space-y-1">
              <div className="text-2xl font-extrabold text-foreground font-mono">
                {diskPercent}%
              </div>
              <div className="text-[10px] text-zinc-500 font-mono">
                Free:{' '}
                <span className="text-zinc-700 dark:text-zinc-300 font-semibold">
                  {((system?.disk.free || 0) / (1024 * 1024 * 1024)).toFixed(0)}G
                </span>
              </div>
            </div>
            {renderRadialGauge(diskPercent, 'disk-grad', 'rgba(245, 158, 11, 0.3)')}
          </CardContent>
        </Card>

        {/* Docker engine */}
        <Card className="border border-border bg-card shadow-2xl relative overflow-hidden group">
          <div className="absolute inset-0 dot-mesh-bg opacity-[0.03] pointer-events-none" />
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-[10px] font-bold text-zinc-400 dark:text-zinc-500 uppercase tracking-widest font-mono">
              Docker Containers
            </CardTitle>
            <Package className="h-4.5 w-4.5 text-cyan-550 dark:text-cyan-400 group-hover:scale-105 duration-300" />
          </CardHeader>
          <CardContent className="flex items-center justify-between pt-1 z-10 relative">
            <div className="space-y-1">
              <div className="text-2xl font-extrabold text-foreground font-mono">
                {runningContainers}
                <span className="text-xs font-normal text-zinc-500 font-sans">
                  /{totalContainers}
                </span>
              </div>
              <div className="text-[10px] text-zinc-500 font-mono">
                Stopped:{' '}
                <span className="text-rose-500 dark:text-rose-400 font-semibold">
                  {totalContainers - runningContainers}
                </span>
              </div>
            </div>
            {renderRadialGauge(
              Math.round((runningContainers / (totalContainers || 1)) * 100),
              'docker-grad',
              'rgba(6, 182, 212, 0.3)',
            )}
          </CardContent>
        </Card>
      </div>

      {/* Central Columns Layout */}
      <div className="grid gap-6 md:grid-cols-3">
        {/* Quick Launch Panel */}
        <Card className="md:col-span-2 border border-border bg-card backdrop-blur-md overflow-hidden relative shadow-2xl">
          <div className="absolute inset-0 dot-mesh-bg opacity-[0.02] pointer-events-none" />
          <CardHeader className="flex flex-row items-center justify-between border-b border-border pb-4">
            <div className="flex items-center space-x-2.5">
              <Layers className="h-5 w-5 text-indigo-500 dark:text-indigo-400" />
              <div>
                <CardTitle className="text-sm font-bold font-display tracking-tight text-foreground">
                  Quick Application Portal
                </CardTitle>
                <CardDescription className="text-[10px] text-zinc-500 mt-0.5 font-mono">
                  Click to launch running microservices instances
                </CardDescription>
              </div>
            </div>
            <Link
              to="/services"
              className="inline-flex items-center justify-center rounded-lg text-xs font-semibold text-indigo-600 dark:text-indigo-400 hover:bg-zinc-100 dark:hover:bg-zinc-900 px-3.5 py-1.5 transition-all space-x-1 border border-border bg-zinc-50 dark:bg-zinc-950/60 shadow-inner"
            >
              <span>View all</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </CardHeader>

          <CardContent className="p-6">
            <div className="grid gap-4 sm:grid-cols-2">
              {quickAccessServices?.map((service) => {
                const brand = serviceStyleMap[service.id] || {
                  gradient: 'from-zinc-500/5 to-transparent dark:from-zinc-800/10 to-zinc-900/5',
                  border: 'border-border hover:border-zinc-500/30',
                  glow: '',
                  text: 'text-indigo-650 dark:text-indigo-400',
                };
                return (
                  <div
                    key={service.id}
                    className={`group relative flex items-center justify-between rounded-xl border bg-card p-4 transition-all duration-300 hover:scale-[1.02] hover:-translate-y-0.5 bg-gradient-to-br ${brand.gradient} ${brand.border} ${brand.glow} overflow-hidden`}
                  >
                    <div className="absolute inset-0 dot-mesh-bg opacity-[0.03] pointer-events-none" />
                    <div className="flex items-center space-x-3.5 z-10">
                      <div className="flex h-9.5 w-9.5 items-center justify-center rounded-xl bg-zinc-100 dark:bg-zinc-900/80 text-zinc-650 dark:text-zinc-300 border border-border group-hover:bg-zinc-200 dark:group-hover:bg-zinc-800 group-hover:text-zinc-800 dark:group-hover:text-zinc-100 transition-colors">
                        <Layers className="h-4.5 w-4.5" />
                      </div>
                      <div>
                        <span className="text-xs font-bold text-zinc-800 dark:text-zinc-200 block font-display">
                          {service.name}
                        </span>
                        <span className="text-[9px] text-zinc-550 dark:text-zinc-500 font-mono">
                          Port: {service.port}
                        </span>
                      </div>
                    </div>

                    <div className="flex items-center space-x-2.5 z-10">
                      <Badge
                        variant={service.status === 'online' ? 'success' : 'destructive'}
                        className="text-[9px] font-mono px-2 py-0.5"
                      >
                        {service.status.toUpperCase()}
                      </Badge>
                      <a
                        href={service.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="rounded-lg border border-border p-1.5 text-zinc-500 dark:text-zinc-400 hover:text-zinc-800 dark:hover:text-zinc-200 hover:bg-zinc-100 dark:hover:bg-zinc-900 transition-all shadow-sm bg-zinc-50 dark:bg-zinc-950/80"
                        title={`Launch ${service.name}`}
                      >
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                    </div>
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>

        {/* Live Aggregated logs terminal widget */}
        <Card className="border border-border flex flex-col h-full bg-card backdrop-blur-md overflow-hidden relative shadow-2xl">
          <CardHeader className="flex flex-row items-center justify-between border-b border-border pb-4">
            <div className="flex items-center space-x-2.5">
              <Terminal className="h-5 w-5 text-zinc-550 dark:text-zinc-450" />
              <div>
                <CardTitle className="text-sm font-bold font-display tracking-tight text-foreground">
                  System Events Stream
                </CardTitle>
                <CardDescription className="text-[10px] text-zinc-500 mt-0.5 font-mono">
                  Live background container logs
                </CardDescription>
              </div>
            </div>
            <Link
              to="/logs"
              className="inline-flex items-center justify-center rounded-lg text-xs font-semibold text-zinc-500 dark:text-zinc-400 hover:text-zinc-850 dark:hover:text-zinc-100 hover:bg-zinc-50 dark:hover:bg-zinc-900 px-3.5 py-1.5 transition-colors border border-border bg-zinc-50 dark:bg-zinc-950/60 shadow-inner"
            >
              <span>Console</span>
            </Link>
          </CardHeader>

          <CardContent className="p-4 flex-1 font-mono text-[9px] leading-relaxed bg-black/90 rounded-b-xl flex flex-col justify-end min-h-[170px] relative crt-monitor overflow-hidden border-t border-border">
            <div className="crt-scanline" />
            <div className="space-y-2.5 z-10">
              {liveLogs.map((log, idx) => (
                <div
                  key={idx}
                  className="flex items-start space-x-2 border-b border-emerald-950/15 pb-1.5 last:border-0 last:pb-0"
                >
                  <span className="text-emerald-700 flex-shrink-0 select-none">{log.time}</span>
                  <span className="text-emerald-500 font-bold uppercase tracking-wider flex-shrink-0 select-none">
                    [{log.source}]
                  </span>
                  <span className="text-emerald-300 break-all select-all font-mono">{log.msg}</span>
                </div>
              ))}
              <div className="flex items-center text-emerald-400">
                <span className="animate-pulse">_</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Welcome Setup Help Card */}
      <Card className="border border-border bg-gradient-to-r from-zinc-50 via-zinc-100/50 to-indigo-50/10 dark:from-zinc-950 dark:via-zinc-950 dark:to-indigo-950/30 relative overflow-hidden shadow-2xl">
        <div className="absolute inset-0 dot-mesh-bg opacity-[0.02] pointer-events-none" />
        <CardContent className="p-6 flex flex-col md:flex-row md:items-center md:justify-between gap-4 z-10 relative">
          <div className="space-y-1.5">
            <div className="flex items-center space-x-2">
              <Info className="h-4.5 w-4.5 text-indigo-500 dark:text-indigo-400 animate-pulse" />
              <span className="text-xs font-bold text-zinc-800 dark:text-zinc-200 uppercase tracking-widest font-display">
                Apex Operations Center
              </span>
            </div>
            <p className="text-xs text-zinc-650 dark:text-zinc-400 max-w-2xl leading-relaxed">
              This dashboard provides status telemetry from virtual containers using active React
              Query mutations. Visit the{' '}
              <strong className="text-zinc-700 dark:text-zinc-300">Docker</strong> monitor page to
              manage simulated containers, or toggle telemetry wave patterns on the{' '}
              <strong className="text-zinc-700 dark:text-zinc-300">Settings</strong> console.
            </p>
          </div>

          <Link
            to="/about"
            className="inline-flex items-center justify-center rounded-lg text-xs font-semibold border border-border bg-card text-zinc-700 dark:text-zinc-300 shadow-sm hover:bg-zinc-50 dark:hover:bg-zinc-900 hover:text-zinc-950 dark:hover:text-white h-9 px-4 flex-shrink-0 transition-colors"
          >
            <span>Read specifications</span>
          </Link>
        </CardContent>
      </Card>
    </div>
  );
};

export default DashboardPage;
