import React, { useEffect, useState } from 'react';
import { useSystemInfo } from '../../lib/api';
import { Cpu, HardDrive, ShieldAlert, Monitor, Activity, RefreshCw } from 'lucide-react';
import { Card, CardHeader, CardTitle, CardContent } from '../../components/ui/Card';
import Badge from '../../components/ui/Badge';

export const SystemPage: React.FC = () => {
  const { data: system, isLoading, refetch } = useSystemInfo(3000);
  const [cpuHistory, setCpuHistory] = useState<number[]>(Array(20).fill(25));
  const [ramHistory, setRamHistory] = useState<number[]>(Array(20).fill(45));

  // Store telemetry history inside state to draw nice live SVG graphs
  useEffect(() => {
    if (system) {
      setCpuHistory((prev) => [...prev.slice(1), system.cpu.usage]);
      const ramPercent = Math.round((system.ram.used / system.ram.total) * 100);
      setRamHistory((prev) => [...prev.slice(1), ramPercent]);
    }
  }, [system]);

  if (isLoading || !system) {
    return (
      <div className="flex h-[calc(100vh-4rem)] items-center justify-center">
        <Activity className="h-8 w-8 animate-pulse text-zinc-500" />
      </div>
    );
  }

  const formatBytes = (bytes: number): string => {
    const gb = bytes / (1024 * 1024 * 1024);
    return `${gb.toFixed(1)} GB`;
  };

  const formatUptime = (totalSeconds: number): string => {
    const days = Math.floor(totalSeconds / (3600 * 24));
    const hours = Math.floor((totalSeconds % (3600 * 24)) / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const secs = totalSeconds % 60;

    const parts = [];
    if (days > 0) parts.push(`${days}d`);
    if (hours > 0) parts.push(`${hours}h`);
    if (minutes > 0) parts.push(`${minutes}m`);
    parts.push(`${secs}s`);
    return parts.join(' ');
  };

  const drawSmoothSparkline = (data: number[]) => {
    const width = 450;
    const height = 90;
    const max = 100;
    const padding = 6;

    const points = data.map((val, idx) => {
      const x = (idx / (data.length - 1)) * (width - padding * 2) + padding;
      const y = height - (val / max) * (height - padding * 2) - padding;
      return { x, y };
    });

    if (points.length === 0) return '';

    let path = `M ${points[0].x},${points[0].y}`;
    for (let i = 0; i < points.length - 1; i++) {
      const curr = points[i];
      const next = points[i + 1];
      const cpX1 = curr.x + (next.x - curr.x) / 2;
      const cpY1 = curr.y;
      const cpX2 = curr.x + (next.x - curr.x) / 2;
      const cpY2 = next.y;
      path += ` C ${cpX1},${cpY1} ${cpX2},${cpY2} ${next.x},${next.y}`;
    }
    return path;
  };

  const currentRamPercent = Math.round((system.ram.used / system.ram.total) * 100);
  const currentDiskPercent = Math.round((system.disk.used / system.disk.total) * 100);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-border pb-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-foreground flex items-center gap-2 font-display">
            <Monitor className="h-6 w-6 text-indigo-500 animate-float" />
            System Diagnostics
          </h1>
          <p className="text-xs text-zinc-550 dark:text-zinc-400 mt-1">
            Observe real-time telemetry metrics, kernel release records, and network adapter
            allocation.
          </p>
        </div>
        <button
          onClick={() => refetch()}
          className="rounded-lg border border-border bg-card p-2 text-zinc-500 hover:text-zinc-800 dark:text-zinc-400 dark:hover:text-zinc-100 hover:border-zinc-350 dark:hover:border-zinc-700 transition-all shadow-md"
          title="Force telemetry refetch"
        >
          <RefreshCw className="h-4 w-4 animate-spin-hover" />
        </button>
      </div>

      {/* Overview Cards Grid */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        {/* Host Details */}
        <Card className="border border-border bg-card relative overflow-hidden group shadow-md">
          <div className="absolute inset-0 dot-mesh-bg opacity-[0.03] pointer-events-none" />
          <CardHeader className="pb-2">
            <CardTitle className="text-xs font-bold text-zinc-450 dark:text-zinc-500 uppercase tracking-widest font-display">
              Hostname
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-2 z-10 relative">
            <div className="text-base font-extrabold text-foreground font-display">
              {system.os.hostname}
            </div>
            <div className="text-[10px] text-zinc-500 font-mono tracking-tight leading-normal">
              {system.os.release} ({system.os.arch})
            </div>
            <Badge variant="success" className="text-[9px] px-2 py-0.5 font-mono font-bold">
              ONLINE
            </Badge>
          </CardContent>
        </Card>

        {/* Uptime */}
        <Card className="border border-border bg-card relative overflow-hidden group shadow-md">
          <div className="absolute inset-0 dot-mesh-bg opacity-[0.03] pointer-events-none" />
          <CardHeader className="pb-2">
            <CardTitle className="text-xs font-bold text-zinc-455 dark:text-zinc-500 uppercase tracking-widest font-display">
              System Uptime
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-2 z-10 relative">
            <div className="text-base font-extrabold text-foreground font-mono tracking-tight">
              {formatUptime(system.uptime)}
            </div>
            <span className="text-[10px] text-zinc-550 dark:text-zinc-500 leading-normal block">
              Continuous operational cycles
            </span>
          </CardContent>
        </Card>

        {/* CPU Load */}
        <Card className="border border-border bg-card relative overflow-hidden group shadow-md">
          <div className="absolute inset-0 dot-mesh-bg opacity-[0.03] pointer-events-none" />
          <CardHeader className="pb-2">
            <CardTitle className="text-xs font-bold text-zinc-455 dark:text-zinc-500 uppercase tracking-widest font-display">
              CPU Core Load
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-2 z-10 relative">
            <div className="text-base font-extrabold text-foreground flex items-center justify-between">
              <span className="font-mono">{system.cpu.usage}%</span>
              <span className="text-[10px] text-zinc-500 font-mono font-normal">
                Cores: {system.cpu.cores}
              </span>
            </div>
            <span className="text-[10px] text-zinc-500 font-mono block">
              Temp Core:{' '}
              <span className="text-zinc-700 dark:text-zinc-300 font-semibold">
                {system.cpu.temp}°C
              </span>
            </span>
          </CardContent>
        </Card>

        {/* RAM Status */}
        <Card className="border border-border bg-card relative overflow-hidden group shadow-md">
          <div className="absolute inset-0 dot-mesh-bg opacity-[0.03] pointer-events-none" />
          <CardHeader className="pb-2">
            <CardTitle className="text-xs font-bold text-zinc-455 dark:text-zinc-500 uppercase tracking-widest font-display">
              RAM Utilization
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-2 z-10 relative">
            <div className="text-base font-extrabold text-foreground font-mono">
              {currentRamPercent}%
            </div>
            <div className="text-[10px] text-zinc-500 font-mono">
              {formatBytes(system.ram.used)} / {formatBytes(system.ram.total)}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Telemetry charts */}
      <div className="grid gap-6 md:grid-cols-2">
        {/* CPU Trend */}
        <Card className="border border-border bg-card backdrop-blur-md overflow-hidden relative shadow-2xl">
          <div className="absolute inset-0 dot-mesh-bg opacity-[0.01] pointer-events-none" />
          <CardHeader className="flex flex-row items-center justify-between pb-4 border-b border-border z-10 relative">
            <div className="flex items-center space-x-2.5">
              <Cpu className="h-5 w-5 text-indigo-550 dark:text-indigo-400" />
              <CardTitle className="text-sm font-bold font-display text-foreground">
                CPU Frequency History
              </CardTitle>
            </div>
            <span className="text-xs font-mono text-indigo-600 dark:text-indigo-400 bg-indigo-500/10 px-2 py-0.5 rounded-lg border border-indigo-500/20">
              {system.cpu.usage}% load
            </span>
          </CardHeader>
          <CardContent className="flex flex-col items-center p-6 z-10 relative">
            <div className="w-full bg-zinc-50/50 dark:bg-zinc-950/60 border border-border rounded-xl p-3 overflow-hidden shadow-inner relative">
              <svg viewBox="0 0 450 90" className="w-full h-24 overflow-visible">
                <defs>
                  <linearGradient id="cpuGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="rgb(99, 102, 241)" stopOpacity="0.25" />
                    <stop offset="100%" stopColor="rgb(99, 102, 241)" stopOpacity="0" />
                  </linearGradient>
                </defs>
                {/* Responsive grid lines */}
                <g className="stroke-zinc-200 dark:stroke-zinc-900/60" strokeWidth="0.5">
                  <line x1="0" y1="18" x2="450" y2="18" />
                  <line x1="0" y1="36" x2="450" y2="36" />
                  <line x1="0" y1="54" x2="450" y2="54" />
                  <line x1="0" y1="72" x2="450" y2="72" />
                  <line x1="75" y1="0" x2="75" y2="90" />
                  <line x1="150" y1="0" x2="150" y2="90" />
                  <line x1="225" y1="0" x2="225" y2="90" />
                  <line x1="300" y1="0" x2="300" y2="90" />
                  <line x1="375" y1="0" x2="375" y2="90" />
                </g>
                <path
                  d={`${drawSmoothSparkline(cpuHistory)} L 444,90 L 6,90 Z`}
                  fill="url(#cpuGrad)"
                />
                <path
                  fill="none"
                  stroke="rgb(99, 102, 241)"
                  strokeWidth="2"
                  d={drawSmoothSparkline(cpuHistory)}
                />
              </svg>
            </div>
            <span className="text-[9px] text-zinc-500 mt-2.5 self-start font-mono uppercase tracking-wider">
              Polled dynamically every 3 seconds
            </span>
          </CardContent>
        </Card>

        {/* RAM Trend */}
        <Card className="border border-border bg-card backdrop-blur-md overflow-hidden relative shadow-2xl">
          <div className="absolute inset-0 dot-mesh-bg opacity-[0.01] pointer-events-none" />
          <CardHeader className="flex flex-row items-center justify-between pb-4 border-b border-border z-10 relative">
            <div className="flex items-center space-x-2.5">
              <Activity className="h-5 w-5 text-emerald-600 dark:text-emerald-400" />
              <CardTitle className="text-sm font-bold font-display text-foreground">
                RAM Allocation History
              </CardTitle>
            </div>
            <span className="text-xs font-mono text-emerald-600 dark:text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded-lg border border-emerald-500/20">
              {currentRamPercent}% load
            </span>
          </CardHeader>
          <CardContent className="flex flex-col items-center p-6 z-10 relative">
            <div className="w-full bg-zinc-50/50 dark:bg-zinc-950/60 border border-border rounded-xl p-3 overflow-hidden shadow-inner relative">
              <svg viewBox="0 0 450 90" className="w-full h-24 overflow-visible">
                <defs>
                  <linearGradient id="ramGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="rgb(16, 185, 129)" stopOpacity="0.25" />
                    <stop offset="100%" stopColor="rgb(16, 185, 129)" stopOpacity="0" />
                  </linearGradient>
                </defs>
                {/* Responsive grid lines */}
                <g className="stroke-zinc-200 dark:stroke-zinc-900/60" strokeWidth="0.5">
                  <line x1="0" y1="18" x2="450" y2="18" />
                  <line x1="0" y1="36" x2="450" y2="36" />
                  <line x1="0" y1="54" x2="450" y2="54" />
                  <line x1="0" y1="72" x2="450" y2="72" />
                  <line x1="75" y1="0" x2="75" y2="90" />
                  <line x1="150" y1="0" x2="150" y2="90" />
                  <line x1="225" y1="0" x2="225" y2="90" />
                  <line x1="300" y1="0" x2="300" y2="90" />
                  <line x1="375" y1="0" x2="375" y2="90" />
                </g>
                <path
                  d={`${drawSmoothSparkline(ramHistory)} L 444,90 L 6,90 Z`}
                  fill="url(#ramGrad)"
                />
                <path
                  fill="none"
                  stroke="rgb(16, 185, 129)"
                  strokeWidth="2"
                  d={drawSmoothSparkline(ramHistory)}
                />
              </svg>
            </div>
            <span className="text-[9px] text-zinc-500 mt-2.5 self-start font-mono uppercase tracking-wider">
              Continuous memory allocation timeline
            </span>
          </CardContent>
        </Card>
      </div>

      {/* Disk Space Allocation */}
      <Card className="border border-border bg-card backdrop-blur-md relative overflow-hidden shadow-2xl">
        <div className="absolute inset-0 dot-mesh-bg opacity-[0.02] pointer-events-none" />
        <CardHeader className="flex flex-row items-center space-x-2.5 pb-4 border-b border-border z-10 relative">
          <HardDrive className="h-5 w-5 text-indigo-500 dark:text-indigo-400" />
          <CardTitle className="text-sm font-bold font-display text-foreground">
            Storage Volume Allocation
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-5 p-6 z-10 relative">
          <div className="flex justify-between text-xs text-zinc-500 dark:text-zinc-400 font-mono">
            <span>
              Root System Target Volume:{' '}
              <span className="text-zinc-700 dark:text-zinc-200 font-semibold">
                /dev/sda1 (ext4)
              </span>
            </span>
            <span className="font-bold text-zinc-700 dark:text-zinc-200">
              {currentDiskPercent}% Used
            </span>
          </div>

          {/* Progress bar */}
          <div className="w-full bg-zinc-200 dark:bg-zinc-900/80 rounded-full h-3 border border-border dark:border-zinc-800/80 overflow-hidden shadow-inner p-0.5">
            <div
              className={`h-full rounded-full transition-all duration-700 ease-out shadow-[0_0_12px_rgba(99,102,241,0.2)] ${
                currentDiskPercent > 85
                  ? 'bg-rose-500'
                  : currentDiskPercent > 70
                    ? 'bg-amber-500'
                    : 'bg-gradient-to-r from-indigo-500 to-violet-500'
              }`}
              style={{ width: `${currentDiskPercent}%` }}
            ></div>
          </div>

          <div className="grid grid-cols-3 gap-4 text-center text-xs text-zinc-400 font-mono pt-2.5">
            <div className="bg-zinc-50 dark:bg-zinc-950/60 p-3 rounded-xl border border-border">
              <span className="block text-[9px] text-zinc-500 uppercase tracking-wider font-bold">
                Total Space
              </span>
              <span className="text-sm font-bold text-zinc-750 dark:text-zinc-200 mt-1 block">
                {formatBytes(system.disk.total)}
              </span>
            </div>
            <div className="bg-zinc-50 dark:bg-zinc-950/60 p-3 rounded-xl border border-border">
              <span className="block text-[9px] text-zinc-500 uppercase tracking-wider font-bold">
                Space Used
              </span>
              <span className="text-sm font-bold text-zinc-750 dark:text-zinc-200 mt-1 block">
                {formatBytes(system.disk.used)}
              </span>
            </div>
            <div className="bg-zinc-50 dark:bg-zinc-950/60 p-3 rounded-xl border border-border">
              <span className="block text-[9px] text-emerald-600 dark:text-emerald-400 uppercase tracking-wider font-bold">
                Free Space
              </span>
              <span className="text-sm font-bold text-emerald-600 dark:text-emerald-400 mt-1 block">
                {formatBytes(system.disk.free)}
              </span>
            </div>
          </div>

          {currentDiskPercent > 85 && (
            <div className="flex items-center space-x-3 text-xs text-amber-650 bg-amber-500/5 p-3.5 rounded-xl border border-amber-500/15">
              <ShieldAlert className="h-5 w-5 flex-shrink-0" />
              <span>
                Host system volumes have exceeded the 85% safety threshold. Purging expired
                container overlay logs or pruning Docker systems cache is highly recommended.
              </span>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
};

export default SystemPage;
