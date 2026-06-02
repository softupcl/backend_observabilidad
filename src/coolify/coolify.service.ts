import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../common/prisma.service';
import { decrypt } from '../common/encryption';
import axios, { AxiosInstance } from 'axios';

@Injectable()
export class CoolifyService {
  constructor(private prisma: PrismaService) {}

  private async getClient(instanceId: string, userId: string) {
    const instance = await this.prisma.instance.findFirst({
      where: { id: instanceId, userId },
    });

    if (!instance) {
      throw new NotFoundException('Instance not found');
    }

    const apiKey = decrypt(instance.apiKey);
    const baseURL = instance.url.replace(/\/$/, '') + '/api/v1';

    return {
      client: axios.create({
        baseURL,
        headers: {
          Authorization: `Bearer ${apiKey}`,
          'Content-Type': 'application/json',
        },
        timeout: 30000,
      }),
      instance,
    };
  }

  async getProjects(instanceId: string, userId: string) {
    const { client } = await this.getClient(instanceId, userId);
    const response = await client.get('/projects');
    return response.data;
  }

  async getProject(instanceId: string, userId: string, uuid: string) {
    const { client } = await this.getClient(instanceId, userId);
    const response = await client.get(`/projects/${uuid}`);
    return response.data;
  }

  async getServers(instanceId: string, userId: string) {
    const { client } = await this.getClient(instanceId, userId);
    const response = await client.get('/servers');
    return response.data;
  }

  async getServer(instanceId: string, userId: string, uuid: string) {
    const { client } = await this.getClient(instanceId, userId);
    const response = await client.get(`/servers/${uuid}`);
    return response.data;
  }

  async getServerResources(instanceId: string, userId: string, uuid: string) {
    const { client } = await this.getClient(instanceId, userId);
    const response = await client.get(`/servers/${uuid}/resources`);
    return response.data;
  }

  async getServerMetrics(instanceId: string, userId: string, uuid: string) {
    const { client, instance } = await this.getClient(instanceId, userId);
    
    const serverResponse = await client.get(`/servers/${uuid}`);
    const server = serverResponse.data;
    
    const settings = server.settings || {};
    
    if (!settings.is_sentinel_enabled) {
      return {
        cpu: 0,
        memory: { used: 0, total: 0, percent: 0 },
        disk: { used: 0, total: 0, percent: 0 },
        error: 'Sentinel is not enabled on this server',
      };
    }

    const sentinelUrl = settings.sentinel_custom_url || instance.sentinelUrl || 'http://host.docker.internal:8000';
    const sentinelToken = settings.sentinel_token || instance.sentinelToken;

    if (!sentinelToken) {
      return {
        cpu: 0,
        memory: { used: 0, total: 0, percent: 0 },
        disk: { used: 0, total: 0, percent: 0 },
        error: 'Sentinel token not available',
      };
    }

    try {
      const sentinelResponse = await axios.get(`${sentinelUrl}/api/system`, {
        headers: {
          Authorization: `Bearer ${sentinelToken}`,
        },
        timeout: 5000,
      });

      return sentinelResponse.data;
    } catch (error) {
      console.error('Sentinel metrics error:', error.message);
      
      return {
        cpu: 0,
        memory: { used: 0, total: 0, percent: 0 },
        disk: { used: 0, total: 0, percent: 0 },
        error: 'Unable to connect to Sentinel. Make sure Sentinel is running and accessible from your network.',
      };
    }
  }

  async getApplications(instanceId: string, userId: string) {
    const { client } = await this.getClient(instanceId, userId);
    const response = await client.get('/applications');
    return response.data;
  }

  async getApplication(instanceId: string, userId: string, uuid: string) {
    const { client } = await this.getClient(instanceId, userId);
    const response = await client.get(`/applications/${uuid}`);
    return response.data;
  }

  async getServices(instanceId: string, userId: string) {
    const { client } = await this.getClient(instanceId, userId);
    const response = await client.get('/services');
    return response.data;
  }

  async getService(instanceId: string, userId: string, uuid: string) {
    const { client } = await this.getClient(instanceId, userId);
    const response = await client.get(`/services/${uuid}`);
    return response.data;
  }

  async getDatabases(instanceId: string, userId: string) {
    const { client } = await this.getClient(instanceId, userId);
    const response = await client.get('/databases');
    return response.data;
  }

  async getDatabase(instanceId: string, userId: string, uuid: string) {
    const { client } = await this.getClient(instanceId, userId);
    const response = await client.get(`/databases/${uuid}`);
    return response.data;
  }

  async getResources(instanceId: string, userId: string) {
    const { client } = await this.getClient(instanceId, userId);
    const response = await client.get('/resources');
    return response.data;
  }

  async getServerByUuid(instanceId: string, userId: string, uuid: string) {
    const { client } = await this.getClient(instanceId, userId);
    
    const [serverResponse, resourcesResponse] = await Promise.all([
      client.get(`/servers/${uuid}`),
      client.get(`/servers/${uuid}/resources`).catch(() => ({ data: [] })),
    ]);

    const server = serverResponse.data;
    
    return {
      ...server,
      resources: resourcesResponse.data || [],
    };
  }
}