/** Dashboards — CRUD, widgets, views, filters, data. */

import type { BaseHttpClient } from "../http.js";
import type { Dashboard, DashboardWidget, DashboardUser } from "../types/index.js";

export interface IDashboardsApi {
  // Read
  getDashboards(): Promise<Dashboard[]>;
  getDashboardWidgets(dashboardId: number): Promise<DashboardWidget[]>;
  getDashboardUsers(dashboardId: number): Promise<DashboardUser[]>;
  getDashboardViews(dashboardId: number): Promise<unknown>;
  getDashboardFieldData(fieldId: number): Promise<string[]>;
  getDashboardFilters(dashboardId: number): Promise<unknown[]>;
  prepareDashboard(dashboardId: number, body?: unknown): Promise<unknown>;
  getWidgetData(dashboardId: number, widgetId: number, body: unknown): Promise<unknown>;
  getWidgetEditorData(body: unknown): Promise<unknown>;

  // Create / Update / Delete
  createDashboard(params: { name: string; [key: string]: unknown }): Promise<Dashboard>;
  updateDashboard(dashboardId: number, params: Partial<Dashboard>): Promise<Dashboard>;
  deleteDashboard(dashboardId: number): Promise<unknown>;
  cloneDashboard(dashboardId: number, params: { name: string; [key: string]: unknown }): Promise<Dashboard>;

  // Widgets
  createWidget(dashboardId: number, params: {
    template_id: number;
    filters: unknown[];
    [key: string]: unknown;
  }): Promise<DashboardWidget>;
  updateWidget(dashboardId: number, widgetId: number, params: Partial<DashboardWidget>): Promise<DashboardWidget>;
  deleteWidget(dashboardId: number, widgetId: number): Promise<unknown>;

  // Views
  createDashboardView(dashboardId: number, params: { name?: string; config: unknown }): Promise<unknown>;

  // Filters
  createDashboardFilter(dashboardId: number, params: {
    name: string;
    fields: unknown[];
    [key: string]: unknown;
  }): Promise<unknown>;
}

export const dashboardsMethods: IDashboardsApi & ThisType<BaseHttpClient> = {
  // ── Read ──
  async getDashboards() {
    return this.get("/api/dashboards/");
  },
  async getDashboardWidgets(dashboardId) {
    return this.get(`/api/dashboards/${dashboardId}/widgets`);
  },
  async getDashboardUsers(dashboardId) {
    return this.get(`/api/dashboards/${dashboardId}/users`);
  },
  async getDashboardViews(dashboardId) {
    return this.get(`/api/dashboards/${dashboardId}/dashboard_views`);
  },
  async getDashboardFieldData(fieldId) {
    return this.get(`/api/dashboards/field/${fieldId}/data`);
  },
  async getDashboardFilters(dashboardId) {
    return this.get(`/api/dashboards/${dashboardId}/filters`);
  },
  async prepareDashboard(dashboardId, body) {
    return this.post(`/api/dashboards/${dashboardId}/prepare`, body);
  },
  async getWidgetData(dashboardId, widgetId, body) {
    return this.put(`/api/dashboards/${dashboardId}/widgets/${widgetId}/data`, body);
  },
  async getWidgetEditorData(body) {
    return this.put("/api/dashboards/widgets/editor/data", body);
  },

  // ── Create / Update / Delete ──
  async createDashboard(params) {
    return this.post("/api/dashboards/", params);
  },
  async updateDashboard(dashboardId, params) {
    return this.put(`/api/dashboards/${dashboardId}`, params);
  },
  async deleteDashboard(dashboardId) {
    return this.delete(`/api/dashboards/${dashboardId}`);
  },
  async cloneDashboard(dashboardId, params) {
    return this.post(`/api/dashboards/${dashboardId}/clone`, params);
  },

  // ── Widgets ──
  async createWidget(dashboardId, params) {
    return this.post(`/api/dashboards/${dashboardId}/widgets`, params);
  },
  async updateWidget(dashboardId, widgetId, params) {
    return this.put(`/api/dashboards/${dashboardId}/widgets/${widgetId}`, params);
  },
  async deleteWidget(dashboardId, widgetId) {
    return this.delete(`/api/dashboards/${dashboardId}/widgets/${widgetId}`);
  },

  // ── Views ──
  async createDashboardView(dashboardId, params) {
    return this.post(`/api/dashboards/${dashboardId}/dashboard_views`, params);
  },

  // ── Filters ──
  async createDashboardFilter(dashboardId, params) {
    return this.post(`/api/dashboards/${dashboardId}/filters`, params);
  },
};
