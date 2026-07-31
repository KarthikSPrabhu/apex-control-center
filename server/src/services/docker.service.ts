import { DockerContainer, ContainerState } from '@apex/shared';

const containers: DockerContainer[] = [
  {
    id: 'a1b2c3d4e5f6',
    name: 'home-assistant',
    image: 'homeassistant/home-assistant:stable',
    state: 'running',
    status: 'Up 4 days',
    ports: ['8123:8123'],
  },
  {
    id: 'f6e5d4c3b2a1',
    name: 'node-red',
    image: 'nodered/node-red:latest',
    state: 'running',
    status: 'Up 12 hours',
    ports: ['1880:1880'],
  },
  {
    id: '1a2b3c4d5e6f',
    name: 'grafana',
    image: 'grafana/grafana:latest',
    state: 'running',
    status: 'Up 4 days',
    ports: ['3000:3000'],
  },
  {
    id: '6f5e4d3c2b1a',
    name: 'influxdb',
    image: 'influxdb:2.7-alpine',
    state: 'running',
    status: 'Up 4 days',
    ports: ['8086:8086'],
  },
  {
    id: '987654321abc',
    name: 'portainer',
    image: 'portainer/portainer-ce:latest',
    state: 'running',
    status: 'Up 2 days',
    ports: ['9443:9443'],
  },
  {
    id: 'cba123456789',
    name: 'mosquitto',
    image: 'eclipse-mosquitto:latest',
    state: 'running',
    status: 'Up 4 days',
    ports: ['1883:1883', '9001:9001'],
  },
  {
    id: 'nginx-reverse-proxy',
    name: 'nginx-proxy',
    image: 'nginx:alpine',
    state: 'running',
    status: 'Up 4 days',
    ports: ['80:80', '443:443'],
  },
  {
    id: 'zigbee-mqtt',
    name: 'zigbee2mqtt',
    image: 'koenkk/zigbee2mqtt:latest',
    state: 'exited',
    status: 'Exited (0) 2 hours ago',
    ports: [],
  },
];

export const dockerService = {
  getContainers: async (): Promise<DockerContainer[]> => {
    return containers;
  },

  updateContainerState: async (
    id: string,
    action: 'start' | 'stop' | 'restart',
  ): Promise<DockerContainer | undefined> => {
    const container = containers.find((c) => c.id === id);
    if (!container) return undefined;

    switch (action) {
      case 'start':
        container.state = 'running';
        container.status = 'Up Just now';
        break;
      case 'stop':
        container.state = 'exited';
        container.status = 'Exited (0) Just now';
        break;
      case 'restart':
        container.state = 'running';
        container.status = 'Up Just now (Restarted)';
        break;
    }

    return container;
  },
};
