/** Insights — metric KPIs, configuration reports. */

import type { BaseHttpClient } from "../http.js";
import type {
  BaseMetricGenerationStatus,
  MetricKpi,
  KpiPreviewData,
  ConfigurationReport,
} from "../types/index.js";

export interface IInsightsApi {
  getBaseMetricGenerationStatus(): Promise<BaseMetricGenerationStatus>;
  getMetricKpis(): Promise<MetricKpi[]>;
  previewKpiData(kpiId: number, body: unknown): Promise<KpiPreviewData>;
  getMetricKpiDetail(kpiId: number): Promise<MetricKpi>;
  previewKpiEditorData(body: unknown): Promise<KpiPreviewData>;
  getConfigurationReports(): Promise<ConfigurationReport[]>;
  getConfigurationReportInstances(): Promise<unknown>;
}

export const insightsMethods: IInsightsApi & ThisType<BaseHttpClient> = {
  async getBaseMetricGenerationStatus() {
    return this.get("/api/insights/get_base_metric_generation_status");
  },
  async getMetricKpis() {
    return this.get("/api/insights/metric_kpis");
  },
  async previewKpiData(kpiId, body) {
    return this.post(`/api/insights/metric_kpis/preview_data/${kpiId}`, body);
  },
  async getMetricKpiDetail(kpiId) {
    return this.get(`/api/insights/metric_kpis/${kpiId}`);
  },
  async previewKpiEditorData(body) {
    return this.post("/api/insights/metric_kpis/editor/preview_data", body);
  },
  async getConfigurationReports() {
    return this.get("/api/insights/configuration_reports");
  },
  async getConfigurationReportInstances() {
    return this.get("/api/insights/configuration_reports/instances");
  },
};
