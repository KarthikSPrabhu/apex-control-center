import React from 'react';
import { Link } from 'react-router-dom';
import {
  Home,
  GitFork,
  LineChart,
  Database,
  Boxes,
  Network,
  Terminal,
  Package,
  ExternalLink,
  Settings2,
} from 'lucide-react';
import { ServiceInfo } from '@apex/shared';
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  CardFooter,
} from '../../components/ui/Card';
import Badge from '../../components/ui/Badge';
import Button from '../../components/ui/Button';

interface ServiceCardProps {
  service: ServiceInfo;
}

const iconMap: Record<string, React.ComponentType<any>> = {
  'home-assistant': Home,
  'node-red': GitFork,
  grafana: LineChart,
  influxdb: Database,
  portainer: Boxes,
  mosquitto: Network,
  'ssh-terminal': Terminal,
  'docker-management': Package,
};

const serviceStyleMap: Record<
  string,
  { gradient: string; border: string; glow: string; text: string; iconBg: string }
> = {
  'home-assistant': {
    gradient: 'from-orange-500/5 to-transparent dark:from-orange-600/8 dark:to-transparent',
    border:
      'border-border hover:border-orange-500/30 dark:border-zinc-900 dark:hover:border-orange-500/30 dark:group-hover:border-orange-500/40',
    glow: 'hover:shadow-[0_0_25px_rgba(249,115,22,0.06)] dark:hover:shadow-[0_0_25px_rgba(249,115,22,0.08)]',
    text: 'text-orange-600 dark:text-orange-400',
    iconBg: 'bg-orange-500/10 text-orange-600 dark:text-orange-400 border-orange-500/20 shadow-sm',
  },
  'node-red': {
    gradient: 'from-rose-500/5 to-transparent dark:from-rose-600/8 dark:to-transparent',
    border:
      'border-border hover:border-rose-500/30 dark:border-zinc-900 dark:hover:border-rose-500/30 dark:group-hover:border-rose-500/40',
    glow: 'hover:shadow-[0_0_25px_rgba(244,63,94,0.06)] dark:hover:shadow-[0_0_25px_rgba(244,63,94,0.08)]',
    text: 'text-rose-600 dark:text-rose-400',
    iconBg: 'bg-rose-500/10 text-rose-600 dark:text-rose-400 border-rose-500/20 shadow-sm',
  },
  grafana: {
    gradient: 'from-yellow-500/5 to-transparent dark:from-yellow-600/8 dark:to-transparent',
    border:
      'border-border hover:border-yellow-500/30 dark:border-zinc-900 dark:hover:border-yellow-500/30 dark:group-hover:border-yellow-500/40',
    glow: 'hover:shadow-[0_0_25px_rgba(234,179,8,0.06)] dark:hover:shadow-[0_0_25px_rgba(234,179,8,0.08)]',
    text: 'text-amber-600 dark:text-yellow-400',
    iconBg: 'bg-yellow-500/10 text-amber-600 dark:text-yellow-400 border-yellow-500/20 shadow-sm',
  },
  influxdb: {
    gradient: 'from-cyan-500/5 to-transparent dark:from-cyan-600/8 dark:to-transparent',
    border:
      'border-border hover:border-cyan-500/30 dark:border-zinc-900 dark:hover:border-cyan-500/30 dark:group-hover:border-cyan-500/40',
    glow: 'hover:shadow-[0_0_25px_rgba(6,182,212,0.06)] dark:hover:shadow-[0_0_25px_rgba(6,182,212,0.08)]',
    text: 'text-cyan-600 dark:text-cyan-400',
    iconBg: 'bg-cyan-500/10 text-cyan-600 dark:text-cyan-400 border-cyan-500/20 shadow-sm',
  },
  portainer: {
    gradient: 'from-blue-500/5 to-transparent dark:from-blue-600/8 dark:to-transparent',
    border:
      'border-border hover:border-blue-500/30 dark:border-zinc-900 dark:hover:border-blue-500/30 dark:group-hover:border-blue-500/40',
    glow: 'hover:shadow-[0_0_25px_rgba(59,130,246,0.06)] dark:hover:shadow-[0_0_25px_rgba(59,130,246,0.08)]',
    text: 'text-blue-600 dark:text-blue-400',
    iconBg: 'bg-blue-500/10 text-blue-600 dark:text-blue-400 border-blue-500/20 shadow-sm',
  },
  mosquitto: {
    gradient: 'from-emerald-500/5 to-transparent dark:from-emerald-600/8 dark:to-transparent',
    border:
      'border-border hover:border-emerald-500/30 dark:border-zinc-900 dark:hover:border-emerald-500/30 dark:group-hover:border-emerald-500/40',
    glow: 'hover:shadow-[0_0_25px_rgba(16,185,129,0.06)] dark:hover:shadow-[0_0_25px_rgba(16,185,129,0.08)]',
    text: 'text-emerald-650 dark:text-emerald-400',
    iconBg:
      'bg-emerald-500/10 text-emerald-650 dark:text-emerald-400 border-emerald-500/20 shadow-sm',
  },
  'ssh-terminal': {
    gradient: 'from-indigo-500/5 to-transparent dark:from-indigo-600/8 dark:to-transparent',
    border:
      'border-border hover:border-indigo-500/30 dark:border-zinc-900 dark:hover:border-indigo-500/30 dark:group-hover:border-indigo-500/40',
    glow: 'hover:shadow-[0_0_25px_rgba(99,102,241,0.06)] dark:hover:shadow-[0_0_25px_rgba(99,102,241,0.08)]',
    text: 'text-indigo-600 dark:text-indigo-400',
    iconBg: 'bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 border-indigo-500/20 shadow-sm',
  },
  'docker-management': {
    gradient: 'from-sky-500/5 to-transparent dark:from-sky-600/8 dark:to-transparent',
    border:
      'border-border hover:border-sky-500/30 dark:border-zinc-900 dark:hover:border-sky-500/30 dark:group-hover:border-sky-500/40',
    glow: 'hover:shadow-[0_0_25px_rgba(14,165,233,0.06)] dark:hover:shadow-[0_0_25px_rgba(14,165,233,0.08)]',
    text: 'text-sky-600 dark:text-sky-400',
    iconBg: 'bg-sky-500/10 text-sky-600 dark:text-sky-400 border-sky-500/20 shadow-sm',
  },
};

export const ServiceCard: React.FC<ServiceCardProps> = ({ service }) => {
  const IconComponent = iconMap[service.id] || Boxes;
  const isLocalRoute = service.url.startsWith('/');

  const brand = serviceStyleMap[service.id] || {
    gradient: 'from-zinc-500/5 to-transparent dark:from-zinc-800/5 dark:to-transparent',
    border:
      'border-border hover:border-zinc-500/30 dark:border-zinc-900 dark:hover:border-zinc-700/40 dark:group-hover:border-zinc-700/50',
    glow: '',
    text: 'text-zinc-500 dark:text-zinc-400',
    iconBg:
      'bg-zinc-100 dark:bg-zinc-800/80 text-zinc-650 dark:text-zinc-300 border-border dark:border-zinc-700',
  };

  return (
    <Card
      className={`group flex flex-col h-full bg-card border border-border bg-gradient-to-br ${brand.gradient} ${brand.border} ${brand.glow} transition-all duration-300 relative overflow-hidden shadow-md`}
    >
      <div className="absolute inset-0 dot-mesh-bg opacity-[0.03] pointer-events-none" />
      <CardHeader className="flex flex-row items-start justify-between space-y-0 pb-3 z-10 relative">
        <div className="flex items-center space-x-3.5">
          <div
            className={`rounded-xl p-2.5 border ${brand.iconBg} transition-all duration-300 group-hover:scale-105`}
          >
            <IconComponent className="h-5 w-5" />
          </div>
          <div>
            <CardTitle className="text-sm font-bold font-display tracking-tight text-foreground">
              {service.name}
            </CardTitle>
            <span className="text-[9px] text-zinc-500 font-mono block mt-0.5">
              Port: {service.port}
            </span>
          </div>
        </div>
        <Badge
          variant={
            service.status === 'online'
              ? 'success'
              : service.status === 'offline'
                ? 'destructive'
                : 'warning'
          }
          className="text-[9px] font-mono px-2 py-0.5 font-bold"
        >
          {service.status.toUpperCase()}
        </Badge>
      </CardHeader>

      <CardContent className="flex-1 z-10 relative">
        <CardDescription className="text-xs leading-relaxed text-zinc-500 dark:text-zinc-400 mt-1.5 font-sans">
          {service.description}
        </CardDescription>

        {service.isInternal && (
          <div className="mt-3.5 bg-zinc-50 dark:bg-zinc-950/50 border border-border dark:border-zinc-900 rounded-lg p-2.5 text-[9px] text-zinc-500 dark:text-zinc-550 font-mono flex flex-col space-y-1">
            <span>
              TYPE: <span className="text-zinc-700 dark:text-zinc-450">Broker Service</span>
            </span>
            <span>
              PROTOCOLS: <span className="text-zinc-700 dark:text-zinc-450">MQTT (TCP), WS</span>
            </span>
          </div>
        )}
      </CardContent>

      <CardFooter className="border-t border-border dark:border-zinc-900/50 pt-4 flex gap-2 z-10 relative">
        {isLocalRoute ? (
          <Link
            to={service.url}
            className="inline-flex items-center justify-center rounded-lg text-xs font-semibold bg-zinc-900 text-white dark:bg-zinc-150 dark:text-zinc-950 hover:bg-zinc-800 dark:hover:bg-zinc-200 h-8.5 px-3.5 w-full space-x-1.5 transition-colors shadow-sm"
          >
            <Terminal className="h-3.5 w-3.5" />
            <span>Open portal</span>
          </Link>
        ) : service.isInternal ? (
          <Button
            size="sm"
            variant="secondary"
            className="w-full cursor-not-allowed opacity-55 text-zinc-550 dark:text-zinc-450 border border-border dark:border-zinc-800 bg-zinc-100 dark:bg-zinc-900"
            disabled
          >
            <span>Internal Access</span>
          </Button>
        ) : (
          <a
            href={service.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center rounded-lg text-xs font-semibold bg-zinc-900 text-white dark:bg-zinc-150 dark:text-zinc-950 hover:bg-zinc-800 dark:hover:bg-zinc-200 h-8.5 px-3.5 w-full space-x-1.5 transition-colors shadow-sm"
          >
            <span>Connect</span>
            <ExternalLink className="h-3.5 w-3.5" />
          </a>
        )}

        <Button
          size="sm"
          variant="outline"
          className="text-zinc-500 hover:text-zinc-300 border-border dark:border-zinc-900 bg-zinc-50 dark:bg-zinc-950/30"
          title="Actions available in v0.2"
          disabled
        >
          <Settings2 className="h-4 w-4" />
        </Button>
      </CardFooter>
    </Card>
  );
};

export default ServiceCard;
