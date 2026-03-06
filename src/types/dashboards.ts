/** Dashboard, widgets, users, views. */

export interface Dashboard {
  id: number;
  name: string;
  filters: unknown;
  permissions: unknown;
  is_hidden: boolean;
  fields_selectors: unknown;
  is_notifications_enabled: boolean;
  order: number | null;
  type: string;
  options: Record<string, unknown>;
  default_view_id: number | null;
  date_tags: unknown;
  [key: string]: unknown;
}

export interface DashboardWidget {
  id: number;
  template_id: number;
  rows: unknown;
  cols: unknown;
  calculated_values: unknown;
  filters: unknown;
  options: Record<string, unknown>;
  vals: unknown;
  value_filter_options: unknown;
  values_format: unknown;
  chart_type: string;
  widget_template_id: number;
  [key: string]: unknown;
}

export interface DashboardUser {
  id: number;
  username: string;
  email: string;
  first_name: string;
  last_name: string;
  last_view_date: string | null;
  role: string;
}
