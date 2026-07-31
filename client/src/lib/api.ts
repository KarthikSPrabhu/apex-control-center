import axios from 'axios';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import {
  ApiResponse,
  ServiceInfo,
  SystemInfo,
  DockerContainer,
  HealthResponse,
} from '@apex/shared';

const api = axios.create({
  baseURL: '/api',
  headers: {
    'Content-Type': 'application/json',
  },
});

export const apiKeys = {
  services: ['services'] as const,
  system: ['system'] as const,
  docker: ['docker'] as const,
  health: ['health'] as const,
};

// Services Hooks
export const useServices = () => {
  return useQuery({
    queryKey: apiKeys.services,
    queryFn: async () => {
      const { data } = await api.get<ApiResponse<ServiceInfo[]>>('/services');
      if (!data.success) throw new Error(data.error || 'Failed to fetch services');
      return data.data || [];
    },
    refetchInterval: 10000, // Refetch every 10 seconds
  });
};

export const useUpdateServiceStatus = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({ id, status }: { id: string; status: 'online' | 'offline' | 'error' }) => {
      const { data } = await api.patch<ApiResponse<ServiceInfo>>(`/services/${id}/status`, {
        status,
      });
      if (!data.success) throw new Error(data.error || 'Failed to update service status');
      return data.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: apiKeys.services });
    },
  });
};

// System Monitoring Hooks
export const useSystemInfo = (refetchInterval: number = 3000) => {
  return useQuery({
    queryKey: apiKeys.system,
    queryFn: async () => {
      const { data } = await api.get<ApiResponse<SystemInfo>>('/system');
      if (!data.success) throw new Error(data.error || 'Failed to fetch system metrics');
      return data.data!;
    },
    refetchInterval, // dynamic refresh based on page speed settings
  });
};

// Docker Hooks
export const useDockerContainers = () => {
  return useQuery({
    queryKey: apiKeys.docker,
    queryFn: async () => {
      const { data } = await api.get<ApiResponse<DockerContainer[]>>('/docker');
      if (!data.success) throw new Error(data.error || 'Failed to fetch containers');
      return data.data || [];
    },
    refetchInterval: 5000, // Refetch every 5 seconds
  });
};

export const useContainerAction = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({ id, action }: { id: string; action: 'start' | 'stop' | 'restart' }) => {
      const { data } = await api.post<ApiResponse<DockerContainer>>(`/docker/${id}/action`, {
        action,
      });
      if (!data.success) throw new Error(data.error || `Failed to ${action} container`);
      return data.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: apiKeys.docker });
    },
  });
};

// Health Check Hooks
export const useHealthCheck = () => {
  return useQuery({
    queryKey: apiKeys.health,
    queryFn: async () => {
      const { data } = await api.get<ApiResponse<HealthResponse>>('/health');
      if (!data.success) throw new Error(data.error || 'Health check failed');
      return data.data!;
    },
    refetchInterval: 15000,
  });
};
