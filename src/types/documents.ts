/** Documents, versions, cycles, splits, forecast date tags. */

export interface Document {
  id: number;
  uuid: string;
  create_time: string;
  update_time: string;
  name: string;
  latest_version_id: number;
  auto_save: boolean;
  is_folder: boolean;
  passwd: string | null;
  parent: number | null;
  bucket: string;
  permissions: unknown;
  [key: string]: unknown;
}

export interface DocumentVersionTag {
  id: number;
  name: string;
  type: "DATE" | "SELECT" | string;
  options: Record<string, unknown>;
  values: unknown;
  description: string;
}

export interface DocumentVersion {
  id: number;
  name: string;
  tags: Array<{ id: number; name: string; value: unknown; label?: string }>;
  date_tag_value: number;
  create_time: string;
  update_time: string;
  owner_user_obj: unknown;
  document: number;
  available: boolean;
  dashboard_id: number | null;
  present_in_dashboard: boolean;
  export_report_type: string | null;
  [key: string]: unknown;
}

export interface CycleCustomTag {
  id: number;
  date: number;
  value: unknown;
  is_favorite: boolean;
  is_locked: boolean;
  last_submitted: string | null;
  last_submitted_by: string | null;
  last_submitted_to: string | null;
  scenario: string;
}

export interface CycleSplit {
  id: number;
  document: number;
  split_documents: unknown[];
  split_fields: unknown[];
  consolidated_budget_builder_document: unknown;
}

export interface ForecastDateTag {
  date: number;
  related_document_ids?: number[];
  locked?: boolean;
  is_favorite?: boolean;
}

export interface DocumentBucket {
  has_config_file: boolean;
  templates: Array<{ id: number; name: string }>;
}

export interface BucketTemplate {
  id: number;
  name: string;
  status: string;
  table_type: string | null;
}

export interface DocumentVersionDetail {
  id: number;
  name: string;
  create_time: number;
  last_sync: string | null;
  status: string;
  file: string;
  file_md5: string;
  data_check_sum: string | null;
  version: number;
  type: string;
  document: number;
  owner_user: string;
  [key: string]: unknown;
}

export interface LockedDimensionTag {
  [key: string]: unknown;
}

/** Full document detail (different shape from v2 list). */
export interface DocumentDetail {
  id: number;
  uuid: string;
  create_time: string;
  update_time: string;
  latest_version_id: number;
  name: string;
  version: number;
  [key: string]: unknown;
}
