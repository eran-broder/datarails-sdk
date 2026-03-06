/** Admin — integrations, devices, users, buckets, storytelling. */

import type { BaseHttpClient } from "../http.js";
import type {
  PaginatedResponse,
  Device,
  UserDevice,
  UserDetail,
  Bucket,
  DataIntegrationDetail,
  StorytellingItem,
  StorytellingSlides,
} from "../types/index.js";

export interface IAdminApi {
  getITIntegrations(onlyCount?: boolean): Promise<PaginatedResponse<unknown>>;
  getDataIntegrationsV2(onlyCount?: boolean): Promise<PaginatedResponse<unknown>>;
  getDataIntegrationDetail(integrationId: number): Promise<DataIntegrationDetail>;
  getLocations(): Promise<PaginatedResponse<unknown>>;
  getDevices(): Promise<Device[]>;
  getUserDevices(): Promise<UserDevice[]>;
  getUserById(userId: number): Promise<UserDetail>;
  getBuckets(): Promise<Bucket[]>;
  getStorytellingItems(): Promise<PaginatedResponse<StorytellingItem>>;
  getStorytellingDetail(storyId: number): Promise<StorytellingItem>;
  getStorytellingSlides(storyId: number): Promise<StorytellingSlides>;
  prepareStorytelling(storyId: number, body?: unknown): Promise<unknown>;
  getStorytellingWidgetData(storyId: number, widgetId: number, body: unknown): Promise<unknown>;
}

export const adminMethods: IAdminApi & ThisType<BaseHttpClient> = {
  async getITIntegrations(onlyCount = false) {
    return this.get(`/api/it/integrations${onlyCount ? "?only_count=true" : ""}`);
  },
  async getDataIntegrationsV2(onlyCount = false) {
    return this.get(`/api/data_integrations/V2${onlyCount ? "?only_count=true" : ""}`);
  },
  async getDataIntegrationDetail(integrationId) {
    return this.get(`/api/data_integrations/${integrationId}`);
  },
  async getLocations() {
    return this.get("/api/it/locations");
  },
  async getDevices() {
    return this.get("/api/it/devices");
  },
  async getUserDevices() {
    return this.get("/api/badge/user_devices");
  },
  async getUserById(userId) {
    return this.get(`/api/it/users/${userId}`);
  },
  async getBuckets() {
    return this.get("/api/buckets/");
  },
  async getStorytellingItems() {
    return this.get("/api/storytelling/");
  },
  async getStorytellingDetail(storyId) {
    return this.get(`/api/storytelling/${storyId}`);
  },
  async getStorytellingSlides(storyId) {
    return this.get(`/api/storytelling/${storyId}/slides`);
  },
  async prepareStorytelling(storyId, body) {
    return this.post(`/api/storytelling/${storyId}/prepare`, body ?? {});
  },
  async getStorytellingWidgetData(storyId, widgetId, body) {
    return this.put(`/api/storytelling/${storyId}/widgets/${widgetId}/data`, body);
  },
};
