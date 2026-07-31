import { SystemInfo } from '@apex/shared';

const startTime = Date.now();

// Static OS values
const os = {
  platform: 'linux',
  release: 'Ubuntu 22.04.4 LTS',
  arch: 'x64',
  hostname: 'apex-server',
};

// Base configurations
const RAM_TOTAL = 16 * 1024 * 1024 * 1024; // 16 GB in bytes
const DISK_TOTAL = 512 * 1024 * 1024 * 1024; // 512 GB in bytes
const DISK_USED = 214.5 * 1024 * 1024 * 1024; // 214.5 GB in bytes

export const systemService = {
  getSystemInfo: async (): Promise<SystemInfo> => {
    const uptime = Math.floor((Date.now() - startTime) / 1000);

    // Dynamic, realistic calculations
    const timeFactor = Date.now() / 10000;
    const cpuUsage = Math.round(25 + Math.sin(timeFactor) * 15 + Math.cos(timeFactor / 2) * 5); // 10% to 45%
    const cpuTemp = Math.round(48 + Math.sin(timeFactor) * 6 + Math.random() * 2); // 42C to 56C

    // RAM shifts slightly in 100MB range
    const ramOffset = Math.round(Math.sin(timeFactor / 3) * 200 * 1024 * 1024);
    const ramUsed = 7.4 * 1024 * 1024 * 1024 + ramOffset; // ~7.4 GB
    const ramFree = RAM_TOTAL - ramUsed;

    return {
      cpu: {
        usage: Math.max(0, Math.min(100, cpuUsage)),
        cores: 8,
        temp: cpuTemp,
      },
      ram: {
        total: RAM_TOTAL,
        used: ramUsed,
        free: ramFree,
      },
      disk: {
        total: DISK_TOTAL,
        used: DISK_USED,
        free: DISK_TOTAL - DISK_USED,
      },
      uptime,
      os,
    };
  },
};
