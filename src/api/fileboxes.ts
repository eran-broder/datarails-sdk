/** Fileboxes, filebox reports, report library, reports. */

import type { BaseHttpClient } from "../http.js";
import type {
  PaginatedResponse,
  Filebox,
  FileboxReport,
  ReportLibraryItem,
  DocumentVersion,
} from "../types/index.js";

export interface IFileboxesApi {
  getFileboxes(): Promise<PaginatedResponse<Filebox>>;
  getFileboxConnections(): Promise<PaginatedResponse<unknown>>;
  getFileboxReportVersions(reportId: number): Promise<DocumentVersion[]>;
  getFileboxReports(): Promise<FileboxReport[]>;
  getReportLibrary(): Promise<ReportLibraryItem[]>;
  getReportLibraryEntries(libraryId: number): Promise<ReportLibraryItem[]>;
  getReports(): Promise<unknown>;
}

export const fileboxesMethods: IFileboxesApi & ThisType<BaseHttpClient> = {
  async getFileboxes() {
    return this.get("/api/it/fileboxes/v2");
  },
  async getFileboxConnections() {
    return this.get("/api/it/fileboxes/connections");
  },
  async getFileboxReportVersions(reportId) {
    return this.get(`/api/filebox_reports/${reportId}/versions_report`);
  },
  async getFileboxReports() {
    return this.get("/api/filebox_reports/");
  },
  async getReportLibrary() {
    return this.get("/api/report_library/");
  },
  async getReportLibraryEntries(libraryId) {
    return this.get(`/api/report_library/${libraryId}`);
  },
  async getReports() {
    return this.get("/api/reports/");
  },
};
