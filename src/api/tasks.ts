/** Tasks — user tasks, statistics, account statuses. */

import type { BaseHttpClient } from "../http.js";
import type { TaskCount, UserTask, TaskAccountStatuses, TaskDetail } from "../types/index.js";

export interface ITasksApi {
  getTaskCount(): Promise<TaskCount>;
  getTasks(): Promise<UserTask[]>;
  getTaskStatistics(dateTag: number): Promise<unknown>;
  getTaskAccountStatuses(dateTag: number): Promise<TaskAccountStatuses>;
  getTaskDetail(taskId: number, isTextTask?: boolean): Promise<TaskDetail>;
}

export const tasksMethods: ITasksApi & ThisType<BaseHttpClient> = {
  async getTaskCount() {
    return this.get("/api/usertasks/v2/count");
  },
  async getTasks() {
    return this.get("/api/usertasks/v2");
  },
  async getTaskStatistics(dateTag) {
    return this.get(`/api/usertasks/v2/task_statistics?date_tag=${dateTag}`);
  },
  async getTaskAccountStatuses(dateTag) {
    return this.get(`/api/usertasks/v2/accounts/task_statuses?date_tag=${dateTag}`);
  },
  async getTaskDetail(taskId, isTextTask = true) {
    return this.get(`/api/usertasks/v2/${taskId}?is_text_task=${isTextTask}`);
  },
};
