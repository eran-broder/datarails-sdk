/** Insights, metric KPIs, configuration reports. */

export type BaseMetricGenerationStatus = "REVIEWED" | "PENDING" | "GENERATING" | string;

export interface MetricKpi {
  id: number;
  name: string;
  metric: unknown;
  creator: unknown;
  last_updated_by: unknown;
  dimension_fields: unknown[];
  preferences: Record<string, unknown>;
  settings: Record<string, unknown>;
  description: string;
  dashboard_presentation: unknown;
  dimensions: unknown[];
  used_by_metrics: unknown[];
}

export interface KpiPreviewData {
  value: unknown;
  comparisons: unknown[];
  date_for_calculation: string;
}

export interface ConfigurationReport {
  id: number;
  created_at: string;
  updated_at: string;
  creator: number;
  last_updated_by: number;
  name: string;
  ai_guide: string;
  [key: string]: unknown;
}
