/** Templates, calc models, excel tables, functions, dataflow, reports. */

import type { BaseHttpClient } from "../http.js";
import type {
  PaginatedResponse,
  Template,
  TemplateStatus,
  CurrenciesResponse,
  CalcModel,
  ExcelTable,
  ExcelTableDetail,
  ExcelTableEditorData,
  TemplateMapper,
  TemplateDataResponse,
  DataflowNode,
  ExReport,
  DatarailsFunction,
  CashTransaction,
} from "../types/index.js";

export interface ExcelTableField {
  field: number;
  field_name: string;
  value: string;
  type: string;
  sorting: unknown;
  values_format: string | null;
  is_pivot: boolean;
}

export interface ExcelTableDataResponse {
  fields: ExcelTableField[];
  data: unknown[][];  // each row is a positional array matching fields
}

export interface ITemplatesApi {
  getTemplates(): Promise<Template[]>;
  getTemplatesMyOrgOnly(): Promise<Template[]>;
  getTemplateStatuses(): Promise<TemplateStatus>;
  getCurrencies(): Promise<CurrenciesResponse>;
  getTemplateTransactions(templateId: number, body: unknown): Promise<PaginatedResponse<CashTransaction>>;
  getCalcModels(): Promise<CalcModel[]>;
  getCalcModelDetail(templateId: number): Promise<CalcModel>;
  getTemplateDetail(templateId: number): Promise<Template>;
  getTemplateData(templateId: number): Promise<TemplateDataResponse[]>;
  getTemplateMappers(templateId: number): Promise<TemplateMapper[]>;
  getExcelTables(): Promise<ExcelTable[]>;
  getExcelTableDetail(tableId: number): Promise<ExcelTableDetail>;
  getExcelTableEditorData(body: unknown): Promise<ExcelTableEditorData>;
  getExcelTableData(tableId: number, body?: unknown): Promise<ExcelTableDataResponse>;
  getDataflowData(templateId: number, body?: unknown): Promise<DataflowNode[]>;
  getExReports(origin?: string): Promise<ExReport[]>;
  getFunctions(): Promise<DatarailsFunction[]>;
  getFunctionDetail(functionId: number): Promise<DatarailsFunction>;
}

export const templatesMethods: ITemplatesApi & ThisType<BaseHttpClient> = {
  async getTemplates() {
    return this.get("/api/templates/");
  },
  async getTemplatesMyOrgOnly() {
    return this.get("/api/templates/my_org_only");
  },
  async getTemplateStatuses() {
    return this.get("/api/templates/templates_statuses");
  },
  async getCurrencies() {
    return this.get("/api/templates/currencies");
  },
  async getTemplateTransactions(templateId, body) {
    return this.put(`/api/templates/${templateId}/transactions`, body);
  },
  async getCalcModels() {
    return this.get("/api/templates/calcmodels");
  },
  async getCalcModelDetail(templateId) {
    return this.get(`/api/templates/${templateId}/calcmodels`);
  },
  async getTemplateDetail(templateId) {
    return this.get(`/api/templates/${templateId}`);
  },
  async getTemplateData(templateId) {
    return this.get(`/api/templates/${templateId}/data`);
  },
  async getTemplateMappers(templateId) {
    return this.get(`/api/templates/${templateId}/mappers`);
  },
  async getExcelTables() {
    return this.get("/api/extables/");
  },
  async getExcelTableDetail(tableId) {
    return this.get(`/api/extables/${tableId}`);
  },
  async getExcelTableEditorData(body) {
    return this.put("/api/extables/data/editor", body);
  },
  async getExcelTableData(tableId, body) {
    return this.put(`/api/extables/${tableId}/data`, body ?? {});
  },
  async getDataflowData(templateId, body) {
    return this.put(`/api/dataflow/${templateId}/data`, body ?? {});
  },
  async getExReports(origin = "web") {
    return this.get(`/api/exreports/reports?origin=${origin}`);
  },
  async getFunctions() {
    return this.get("/api/functions/for_ui");
  },
  async getFunctionDetail(functionId) {
    return this.get(`/api/functions/${functionId}`);
  },
};
