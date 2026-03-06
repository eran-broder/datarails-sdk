/** Home page documents and manager stats. */

export interface HomePageDocument {
  document_id: string;
  document_name: string;
  is_part_of_collection: boolean;
  collection_name: string | null;
  has_lookup: boolean;
  has_mapper: boolean;
  has_function: boolean;
  has_integration: boolean;
  action_type: "UPDATE" | "UPLOAD" | string;
  integration_type: string | null;
  data_source_name: string | null;
  table_name: string | null;
  [key: string]: unknown;
}

export interface ManagerStats {
  unmapped_items_count: number;
  data_status_error_count: number;
  query_error_count: number;
  data_source_error_count: number;
  unmapped_items_filtered_count: number;
  data_status_error_filtered_count: number;
  query_error_filtered_count: number;
  data_source_error_filtered_count: number;
  data_status_lookups_errors_count?: number;
  data_status_lookups_errors_filtered_count?: number;
}
