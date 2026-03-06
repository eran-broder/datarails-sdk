/** Processes — templates, periods, instances, users. */

import type { BaseHttpClient } from "../http.js";
import type { ProcessTemplate, ProcessInstance, ProcessUser } from "../types/index.js";

export interface IProcessesApi {
  getProcessTemplates(): Promise<ProcessTemplate[]>;
  getProcessPeriods(): Promise<unknown>;
  getProcessInstance(processId: number): Promise<ProcessInstance>;
  getProcessUsers(processTemplateId: number): Promise<ProcessUser[]>;
}

export const processesMethods: IProcessesApi & ThisType<BaseHttpClient> = {
  async getProcessTemplates() {
    return this.get("/api/processes/v2/process_templates");
  },
  async getProcessPeriods() {
    return this.get("/api/processes/v2/process_periods");
  },
  async getProcessInstance(processId) {
    return this.get(`/api/processes/v2/${processId}`);
  },
  async getProcessUsers(processTemplateId) {
    return this.get(`/api/processes/v2/${processTemplateId}/users`);
  },
};
