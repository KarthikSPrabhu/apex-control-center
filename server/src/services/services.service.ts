import { ServiceInfo } from '@apex/shared';

// In-memory services store
let services: ServiceInfo[] = [
  {
    id: 'home-assistant',
    name: 'Home Assistant',
    description: 'Open source home automation that puts local control and privacy first.',
    category: 'home-automation',
    port: 8123,
    status: 'online',
    url: 'http://192.168.31.70:8123',
    isInternal: false,
  },
  {
    id: 'node-red',
    name: 'Node-RED',
    description:
      'Flow-based programming for wiring together hardware devices, APIs and online services.',
    category: 'home-automation',
    port: 1880,
    status: 'online',
    url: 'http://192.168.31.70:1880',
    isInternal: false,
  },
  {
    id: 'grafana',
    name: 'Grafana',
    description: 'The open observability platform. Query, visualize, alert on your metrics.',
    category: 'monitoring',
    port: 3000,
    status: 'online',
    url: 'http://192.168.31.70:3000',
    isInternal: false,
  },
  {
    id: 'influxdb',
    name: 'InfluxDB',
    description: 'Open-source time series database optimized for fast, high-availability storage.',
    category: 'monitoring',
    port: 8086,
    status: 'online',
    url: 'http://192.168.31.70:8086',
    isInternal: false,
  },
  {
    id: 'portainer',
    name: 'Portainer',
    description: 'Container management interface for Docker, Kubernetes, and Nomad.',
    category: 'core',
    port: 9443,
    status: 'online',
    url: 'https://192.168.31.70:9443',
    isInternal: false,
  },
  {
    id: 'mosquitto',
    name: 'Mosquitto MQTT',
    description: 'An open source message broker that implements the MQTT protocol.',
    category: 'networking',
    port: 1883,
    status: 'online',
    url: 'tcp://192.168.31.70:1883',
    isInternal: true,
  },
  {
    id: 'ssh-terminal',
    name: 'SSH Terminal',
    description: 'Secure, web-based terminal connection to the underlying Ubuntu server host.',
    category: 'core',
    port: 22,
    status: 'online',
    url: '/ssh',
    isInternal: false,
  },
  {
    id: 'docker-management',
    name: 'Docker Engine',
    description: 'Container engine managing active smart home services and databases.',
    category: 'core',
    port: 2375,
    status: 'online',
    url: '/docker',
    isInternal: false,
  },
];

export const servicesService = {
  getServices: async (): Promise<ServiceInfo[]> => {
    // Optionally simulate network delay or status shifts
    return services;
  },

  updateServiceStatus: async (
    id: string,
    status: 'online' | 'offline' | 'error',
  ): Promise<ServiceInfo | undefined> => {
    const service = services.find((s) => s.id === id);
    if (service) {
      service.status = status;
    }
    return service;
  },
};
