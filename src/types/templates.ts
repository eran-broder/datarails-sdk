/** Templates, calc models, excel tables, functions, currencies. */

export interface Template {
  id: number;
  uuid: string;
  is_public: boolean;
  name: string;
  status: string;
  bucket: string;
  data_model: unknown;
  fields: unknown[];
  create_time: string;
  table_type: string;
  consolidated_tables: unknown;
  config: Record<string, unknown>;
  [key: string]: unknown;
}

export interface TemplateStatus {
  [templateId: string]: string;
}

export interface CurrenciesResponse {
  currencies: string[];
}

export interface CalcModel {
  id: number;
  name: string;
  description: string;
  type: string;
  config: Record<string, unknown>;
  data_model: unknown;
  created_time: string;
  destination_template_id: number | null;
  status: string;
  update_flow: unknown;
  [key: string]: unknown;
}

export interface ExcelTable {
  id: number;
  uuid: string;
  name: string;
  vals: unknown;
  template_id: number;
  filters: unknown;
  fields: unknown[];
  value_field: string;
  aggfun: string;
  dimension_field: string;
  is_distinct: boolean;
  keep_table_structure: boolean;
  [key: string]: unknown;
}

export interface TemplateMapper {
  id: number;
  name: string;
  config: Record<string, unknown>;
  [key: string]: unknown;
}

export interface TemplateDataResponse {
  error?: string;
  rows_count?: number;
  cols_count?: number;
  [key: string]: unknown;
}

export interface DataflowNode {
  column: string;
  type: string;
  order: number;
  id: string;
  data: Record<string, unknown>;
  connections: unknown[];
  children: unknown[];
  [key: string]: unknown;
}

export interface ExcelTableDetail {
  id: number;
  uuid: string;
  name: string;
  vals: unknown;
  template_id: number;
  filters: unknown[];
  fields: Array<{
    name: string;
    id: number;
    type: string;
    idx: number;
    format: string | null;
    allow_blanks: boolean;
    is_calculated: boolean;
    calculated_formula: string | null;
    sorting: unknown;
    [key: string]: unknown;
  }>;
  [key: string]: unknown;
}

export interface ExcelTableEditorData {
  fields: Array<{
    field: number;
    field_name: string;
    value: string;
    type: string;
    sorting: unknown;
    values_format: unknown;
    is_pivot: boolean;
  }>;
  data: unknown[][];
}

export interface ExReport {
  id: number;
  name: string;
  type: string;
  organization: number;
  owner_user: number;
  payload: Record<string, unknown>;
  [key: string]: unknown;
}

export interface DatarailsFunction {
  id: number;
  name: string;
  value_field: string;
  aggfun: string;
  template: number;
  data_model: unknown;
  vals: unknown;
  default_agg_datefield: string | null;
  default_agg_config: unknown;
  last_edited_by: string | null;
  [key: string]: unknown;
}
