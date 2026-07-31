export interface CpuInfo {
  usage: number;
  cores: number;
  temp: number;
}

export interface RamInfo {
  total: number;
  used: number;
  free: number;
}

export interface DiskInfo {
  total: number;
  used: number;
  free: number;
}

export interface OsInfo {
  platform: string;
  release: string;
  arch: string;
  hostname: string;
}

export interface SystemInfo {
  cpu: CpuInfo;
  ram: RamInfo;
  disk: DiskInfo;
  uptime: number;
  os: OsInfo;
}

export type ServiceStatus = 'online' | 'offline' | 'error';
export type ServiceCategory =
  'core' | 'home-automation' | 'monitoring' | 'networking' | 'development';

export interface ServiceInfo {
  id: string;
  name: string;
  description: string;
  category: ServiceCategory;
  port: number;
  status: ServiceStatus;
  url: string;
  isInternal: boolean;
}

export type ContainerState = 'running' | 'paused' | 'exited' | 'restarting';

export interface DockerContainer {
  id: string;
  name: string;
  image: string;
  state: ContainerState;
  status: string;
  ports: string[];
}

export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
  timestamp: string;
}

export interface HealthResponse {
  status: string;
  uptime: number;
  timestamp: string;
}
