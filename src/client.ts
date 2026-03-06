/**
 * Datarails API SDK
 *
 * Auth: Django session-based. Requires `sessionid` cookie + `csrftoken` for mutations.
 * JWT Bearer auth for Spend Control / Reconciliation APIs.
 * Base URL: your Datarails instance URL
 *
 * Methods are split into domain files under src/api/ and merged onto the prototype.
 */

import { BaseHttpClient } from "./http.js";
import type { FeatureFlagContext, FeatureFlagResult } from "./types/index.js";
import {
  type ISessionApi,
  sessionMethods,
  type IOrganizationsApi,
  organizationsMethods,
  type IHomeApi,
  homeMethods,
  type IDashboardsApi,
  dashboardsMethods,
  type IDocumentsApi,
  documentsMethods,
  type ITemplatesApi,
  templatesMethods,
  type IFileboxesApi,
  fileboxesMethods,
  type ITasksApi,
  tasksMethods,
  type IInsightsApi,
  insightsMethods,
  type ISpendControlApi,
  spendControlMethods,
  type IProcessesApi,
  processesMethods,
  type IAdminApi,
  adminMethods,
} from "./api/index.js";

// Re-export everything consumers need
export type { DatarailsAuth, DatarailsConfig } from "./http.js";
export * from "./types/index.js";

// Merge all domain interfaces into DatarailsClient
export interface DatarailsClient
  extends ISessionApi,
    IOrganizationsApi,
    IHomeApi,
    IDashboardsApi,
    IDocumentsApi,
    ITemplatesApi,
    IFileboxesApi,
    ITasksApi,
    IInsightsApi,
    ISpendControlApi,
    IProcessesApi,
    IAdminApi {}

export class DatarailsClient extends BaseHttpClient {
  private featureFlagJwt: string | null = null;
  private featureFlagContext: FeatureFlagContext["context"] | null = null;

  async getFeatureFlagContext(): Promise<FeatureFlagContext> {
    const ctx = await this.get<FeatureFlagContext>("/api/feature-flags/context");
    this.featureFlagJwt = ctx.jwt;
    this.featureFlagContext = ctx.context;
    return ctx;
  }

  async checkFeatureFlag(flagName: string): Promise<FeatureFlagResult> {
    if (!this.featureFlagJwt || !this.featureFlagContext) {
      await this.getFeatureFlagContext();
    }
    return this.post(`/api/feature-flags/${flagName}`, {
      context: this.featureFlagContext,
      jwt: this.featureFlagJwt,
    });
  }
}

// Apply all domain methods to the prototype
Object.assign(
  DatarailsClient.prototype,
  sessionMethods,
  organizationsMethods,
  homeMethods,
  dashboardsMethods,
  documentsMethods,
  templatesMethods,
  fileboxesMethods,
  tasksMethods,
  insightsMethods,
  spendControlMethods,
  processesMethods,
  adminMethods,
);
