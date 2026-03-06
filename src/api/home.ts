/** Home page — documents, shortcuts, manager stats. */

import type { BaseHttpClient } from "../http.js";
import type { HomePageDocument, ManagerStats } from "../types/index.js";

export interface IHomeApi {
  getHomePageDocuments(): Promise<HomePageDocument[]>;
  getHomePageShortcuts(): Promise<unknown[]>;
  getManagerStats(filterByDate?: number): Promise<ManagerStats>;
}

export const homeMethods: IHomeApi & ThisType<BaseHttpClient> = {
  async getHomePageDocuments() {
    return this.get("/api/documents/home_page");
  },
  async getHomePageShortcuts() {
    return this.get("/api/it/home_page/shortcuts");
  },
  async getManagerStats(filterByDate?: number) {
    const ts = filterByDate ?? Math.floor(Date.now() / 1000) - 7776000;
    return this.get(`/api/it/manager_screen/data/self/stats?filter_by_date=${ts}`);
  },
};
