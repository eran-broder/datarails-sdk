/** Fileboxes, filebox reports, report library. */

export interface Filebox {
  id: number;
  name: string;
  [key: string]: unknown;
}

export interface FileboxReport {
  id: number;
  order: number | null;
  permission: string;
  workflow_process: unknown;
  [key: string]: unknown;
}

export interface ReportLibraryItem {
  id: number;
  create_time: string;
  update_time: string;
  name: string;
  document: number;
  tags: unknown[];
  domain: string;
  report_image: string | null;
  is_published: boolean;
  description: string;
  downloads: number;
  report_type: string;
}
