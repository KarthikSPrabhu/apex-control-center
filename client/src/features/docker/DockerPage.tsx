import React, { useState } from 'react';
import { useDockerContainers, useContainerAction } from '../../lib/api';
import {
  Play,
  Square,
  RotateCw,
  Search,
  Loader2,
  Package,
  Activity,
  AlertTriangle,
  Cpu,
  Layers,
} from 'lucide-react';
import { Card, CardHeader, CardTitle, CardContent } from '../../components/ui/Card';
import Badge from '../../components/ui/Badge';
import Button from '../../components/ui/Button';

const containerMetrics: Record<
  string,
  { cpu: string; ram: string; cpuPercent: string; ramPercent: string }
> = {
  'home-assistant': { cpu: '1.4%', ram: '242 MB', cpuPercent: '14%', ramPercent: '48%' },
  'node-red': { cpu: '0.8%', ram: '112 MB', cpuPercent: '8%', ramPercent: '22%' },
  grafana: { cpu: '0.3%', ram: '78 MB', cpuPercent: '3%', ramPercent: '15%' },
  influxdb: { cpu: '1.1%', ram: '185 MB', cpuPercent: '11%', ramPercent: '36%' },
  portainer: { cpu: '0.1%', ram: '42 MB', cpuPercent: '2%', ramPercent: '8%' },
  mosquitto: { cpu: '0.2%', ram: '18 MB', cpuPercent: '2%', ramPercent: '4%' },
};

export const DockerPage: React.FC = () => {
  const { data: containers, isLoading, error } = useDockerContainers();
  const actionMutation = useContainerAction();

  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<'all' | 'running' | 'exited'>('all');

  const handleAction = async (id: string, action: 'start' | 'stop' | 'restart') => {
    try {
      await actionMutation.mutateAsync({ id, action });
    } catch (err) {
      console.error(`Action ${action} on container ${id} failed`, err);
    }
  };

  if (isLoading) {
    return (
      <div className="flex h-[calc(100vh-4rem)] items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-zinc-500" />
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex h-[calc(100vh-4rem)] flex-col items-center justify-center space-y-3">
        <AlertTriangle className="h-8 w-8 text-rose-500 animate-bounce" />
        <span className="text-xs text-rose-500 font-bold uppercase tracking-wider">
          DOCKER SOCKET DISCONNECT
        </span>
        <span className="text-sm text-zinc-400 font-mono">{(error as Error).message}</span>
      </div>
    );
  }

  const filteredContainers = containers?.filter((container) => {
    const matchesSearch =
      container.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      container.image.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesStatus =
      statusFilter === 'all' ||
      (statusFilter === 'running' && container.state === 'running') ||
      (statusFilter === 'exited' && container.state === 'exited');

    return matchesSearch && matchesStatus;
  });

  const activeCount = containers?.filter((c) => c.state === 'running').length || 0;
  const totalCount = containers?.length || 0;

  return (
    <div className="space-y-6">
      {/* Header section */}
      <div className="flex flex-col space-y-4 md:flex-row md:items-center md:justify-between md:space-y-0 border-b border-border pb-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-foreground flex items-center gap-2 font-display">
            <Package className="h-6 w-6 text-indigo-500 animate-float" />
            Docker Containers
          </h1>
          <p className="text-xs text-zinc-550 dark:text-zinc-400 mt-1">
            Manage container execution states and view runtime logs for deployed host components.
          </p>
        </div>

        {/* Info stats */}
        <div className="flex items-center space-x-4 bg-zinc-100/50 dark:bg-zinc-950/60 border border-border px-4 py-2 rounded-xl text-xs font-mono">
          <div>
            <span className="text-zinc-500 uppercase font-bold">Total: </span>
            <span className="font-bold text-foreground">{totalCount}</span>
          </div>
          <div className="border-l border-border h-4" />
          <div>
            <span className="text-emerald-600 dark:text-emerald-400 uppercase font-bold">
              Active:{' '}
            </span>
            <span className="font-bold text-emerald-600 dark:text-emerald-400">{activeCount}</span>
          </div>
          <div className="border-l border-border h-4" />
          <div>
            <span className="text-zinc-500 uppercase font-bold">Stopped: </span>
            <span className="font-bold text-rose-500 dark:text-rose-400">
              {totalCount - activeCount}
            </span>
          </div>
        </div>
      </div>

      {/* Filter and search controls bar */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
        {/* Search input */}
        <div className="relative flex-1">
          <Search className="absolute left-3.5 top-3.5 h-4 w-4 text-zinc-500" />
          <input
            type="text"
            placeholder="Search container by instance image, host, or name..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-card border border-border rounded-xl pl-10 pr-4 py-2.5 text-xs text-zinc-700 dark:text-zinc-300 placeholder-zinc-500 focus:outline-none focus:border-indigo-500 dark:focus:border-zinc-800 transition-all font-mono"
          />
        </div>

        {/* Status filters */}
        <div className="flex bg-zinc-100/50 dark:bg-zinc-950/60 p-1 border border-border rounded-xl max-w-max">
          {(['all', 'running', 'exited'] as const).map((filter) => (
            <button
              key={filter}
              onClick={() => setStatusFilter(filter)}
              className={`rounded-lg px-4 py-2 text-xs font-semibold tracking-tight transition-all duration-300 capitalize ${
                statusFilter === filter
                  ? 'bg-card text-indigo-650 dark:text-indigo-400 border border-border dark:border-zinc-800 shadow-sm'
                  : 'text-zinc-500 hover:text-zinc-700 border border-transparent'
              }`}
            >
              {filter}
            </button>
          ))}
        </div>
      </div>

      {/* Containers Grid Layout */}
      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        {filteredContainers?.map((container) => {
          const metrics =
            container.state === 'running'
              ? containerMetrics[container.id] || {
                  cpu: '0.1%',
                  ram: '12 MB',
                  cpuPercent: '2%',
                  ramPercent: '4%',
                }
              : { cpu: '0.0%', ram: '0 MB', cpuPercent: '0%', ramPercent: '0%' };
          return (
            <Card
              key={container.id}
              className="border border-border bg-card hover:border-zinc-300 dark:hover:border-zinc-800 transition-all duration-300 flex flex-col justify-between overflow-hidden group relative shadow-md"
            >
              <div className="absolute inset-0 dot-mesh-bg opacity-[0.03] pointer-events-none" />
              <div>
                <CardHeader className="pb-3.5 flex flex-row items-start justify-between space-y-0 z-10 relative">
                  <div className="space-y-1 pr-3.5 min-w-0">
                    <CardTitle
                      className="text-sm font-bold truncate font-display text-foreground group-hover:text-zinc-850 dark:group-hover:text-white transition-colors"
                      title={container.name}
                    >
                      {container.name}
                    </CardTitle>
                    <span
                      className="text-[9px] text-zinc-500 font-mono block truncate"
                      title={container.image}
                    >
                      {container.image}
                    </span>
                  </div>
                  <Badge
                    variant={container.state === 'running' ? 'success' : 'destructive'}
                    className="text-[9px] font-mono px-2 py-0.5 uppercase z-10 font-bold"
                  >
                    {container.state}
                  </Badge>
                </CardHeader>

                <CardContent className="space-y-4 z-10 relative">
                  {/* Status uptime details */}
                  <div className="flex items-center space-x-2.5 text-xs text-zinc-650 dark:text-zinc-400 bg-zinc-50 dark:bg-zinc-950/40 border border-border dark:border-zinc-900/50 rounded-lg px-3 py-2">
                    <Activity className="h-4 w-4 text-zinc-500 flex-shrink-0" />
                    <span className="font-mono text-[9px] truncate">{container.status}</span>
                  </div>

                  {/* Resource consumption widget (simulated metrics) */}
                  <div className="space-y-2.5 border border-border dark:border-zinc-900/50 rounded-lg p-3 bg-zinc-50/50 dark:bg-zinc-950/20 font-mono text-[9px] text-zinc-500">
                    {/* CPU utils bar */}
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-2">
                        <Cpu className="h-3.5 w-3.5 text-indigo-500 dark:text-indigo-400" />
                        <span>CPU UTILIZATION</span>
                      </div>
                      <span className="text-zinc-700 dark:text-zinc-200 font-bold">
                        {metrics.cpu}
                      </span>
                    </div>
                    <div className="w-full bg-zinc-200 dark:bg-zinc-900 h-1 rounded-full overflow-hidden shadow-inner">
                      <div
                        className="bg-indigo-500 h-full rounded-full transition-all duration-500"
                        style={{ width: metrics.cpuPercent }}
                      />
                    </div>

                    {/* RAM allocation bar */}
                    <div className="flex items-center justify-between pt-1">
                      <div className="flex items-center space-x-2">
                        <Layers className="h-3.5 w-3.5 text-emerald-550 dark:text-emerald-400" />
                        <span>RAM ALLOCATION</span>
                      </div>
                      <span className="text-zinc-700 dark:text-zinc-200 font-bold">
                        {metrics.ram}
                      </span>
                    </div>
                    <div className="w-full bg-zinc-200 dark:bg-zinc-900 h-1 rounded-full overflow-hidden shadow-inner">
                      <div
                        className="bg-emerald-550 dark:bg-emerald-500 h-full rounded-full transition-all duration-500"
                        style={{ width: metrics.ramPercent }}
                      />
                    </div>
                  </div>

                  {/* Ports configurations */}
                  {container.ports.length > 0 && (
                    <div className="space-y-1">
                      <span className="text-[9px] text-zinc-500 font-mono font-bold tracking-wider">
                        EXPOSED PORTS
                      </span>
                      <div className="flex flex-wrap gap-1.5 font-mono text-[9px]">
                        {container.ports.map((port) => (
                          <span
                            key={port}
                            className="bg-zinc-50 dark:bg-zinc-950 text-zinc-550 dark:text-zinc-400 border border-border dark:border-zinc-900 rounded-md px-2 py-0.5 transition-colors hover:text-zinc-800 dark:hover:text-zinc-250"
                          >
                            {port}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </CardContent>
              </div>

              {/* Container control buttons */}
              <div className="border-t border-border dark:border-zinc-900 px-6 py-4 bg-zinc-50 dark:bg-zinc-950/40 flex justify-end gap-2 z-10 relative">
                {container.state !== 'running' ? (
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => handleAction(container.id, 'start')}
                    disabled={actionMutation.isPending}
                    className="text-emerald-650 dark:text-emerald-400 border-emerald-500/20 dark:border-emerald-950/20 hover:bg-emerald-550/5 dark:hover:bg-emerald-500/10 hover:text-emerald-700 dark:hover:text-emerald-300 hover:border-emerald-550/40 dark:hover:border-emerald-500/40 rounded-lg text-xs font-bold h-8.5"
                  >
                    {actionMutation.isPending && actionMutation.variables?.id === container.id ? (
                      <Loader2 className="h-3.5 w-3.5 animate-spin" />
                    ) : (
                      <Play className="h-3.5 w-3.5 mr-1" />
                    )}
                    <span>Start</span>
                  </Button>
                ) : (
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => handleAction(container.id, 'stop')}
                    disabled={actionMutation.isPending}
                    className="text-rose-600 dark:text-rose-400 border-rose-500/20 dark:border-rose-950/20 hover:bg-rose-550/5 dark:hover:bg-rose-500/10 hover:text-rose-700 dark:hover:text-rose-300 hover:border-rose-550/40 dark:hover:border-rose-500/40 rounded-lg text-xs font-bold h-8.5"
                  >
                    {actionMutation.isPending && actionMutation.variables?.id === container.id ? (
                      <Loader2 className="h-3.5 w-3.5 animate-spin" />
                    ) : (
                      <Square className="h-3.5 w-3.5 mr-1" />
                    )}
                    <span>Stop</span>
                  </Button>
                )}

                <Button
                  size="sm"
                  variant="outline"
                  onClick={() => handleAction(container.id, 'restart')}
                  disabled={actionMutation.isPending}
                  className="text-zinc-500 dark:text-zinc-400 hover:text-zinc-800 dark:hover:text-zinc-200 hover:bg-zinc-100 dark:hover:bg-zinc-900 border-border dark:border-zinc-900 rounded-lg text-xs font-semibold h-8.5"
                >
                  {actionMutation.isPending && actionMutation.variables?.id === container.id ? (
                    <Loader2 className="h-3.5 w-3.5 animate-spin" />
                  ) : (
                    <RotateCw className="h-3.5 w-3.5 mr-1" />
                  )}
                  <span>Restart</span>
                </Button>
              </div>
            </Card>
          );
        })}
      </div>

      {filteredContainers?.length === 0 && (
        <div className="text-center py-16 border border-dashed border-border rounded-2xl bg-zinc-50 dark:bg-zinc-950/10 animate-pulse">
          <span className="text-xs text-zinc-500 font-mono">
            NO ACTIVE DOCKER CONTAINERS FOUND MATCHING CRITERIA
          </span>
        </div>
      )}
    </div>
  );
};

export default DockerPage;
