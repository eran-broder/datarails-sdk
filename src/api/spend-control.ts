/** Spend Control + Reconciliation (all JWT-based). */

import type { BaseHttpClient } from "../http.js";
import type {
  PaginatedResponse,
  CursorPaginatedResponse,
  SpendControlCategories,
  SpendControlCostByContracts,
  SpendControlReconciliation,
  SpendControlLastSync,
  SpendControlTotalCost,
  SpendControlVendorsWithoutInvoices,
  SpendControlVendor,
  SpendControlContract,
  ReconciliationProgressSummary,
} from "../types/index.js";

export interface ISpendControlApi {
  getSpendControlCategories(): Promise<SpendControlCategories>;
  getSpendControlCostByContracts(): Promise<SpendControlCostByContracts>;
  getSpendControlReconciliations(): Promise<CursorPaginatedResponse<SpendControlReconciliation>>;
  getSpendControlLastSync(): Promise<SpendControlLastSync>;
  getSpendControlTotalCost(): Promise<SpendControlTotalCost>;
  getSpendControlVendorsWithoutInvoices(): Promise<SpendControlVendorsWithoutInvoices>;
  getSpendControlContracts(): Promise<PaginatedResponse<SpendControlContract>>;
  getSpendControlVendors(): Promise<PaginatedResponse<SpendControlVendor>>;
  getSpendControlAppStore(): Promise<CursorPaginatedResponse<SpendControlVendor>>;
  getReconciliationEntities(): Promise<unknown>;
  getReconciliationProgressSummary(date: number): Promise<ReconciliationProgressSummary>;
}

export const spendControlMethods: ISpendControlApi & ThisType<BaseHttpClient> = {
  async getSpendControlCategories() {
    return this.jwtGet("/api/spend-control/v1/contracts/categories");
  },
  async getSpendControlCostByContracts() {
    return this.jwtGet("/api/spend-control/v1/contracts/overview/cost-by-contracts");
  },
  async getSpendControlReconciliations() {
    return this.jwtGet("/api/spend-control/v1/reconciliations/");
  },
  async getSpendControlLastSync() {
    return this.jwtGet("/api/spend-control/v1/reconciliations/overview/last-sync");
  },
  async getSpendControlTotalCost() {
    return this.jwtGet("/api/spend-control/v1/reconciliations/overview/total-cost");
  },
  async getSpendControlVendorsWithoutInvoices() {
    return this.jwtGet("/api/spend-control/v1/reconciliations/overview/vendors-without-invoices");
  },
  async getSpendControlContracts() {
    return this.jwtGet("/api/spend-control/v1/contracts/");
  },
  async getSpendControlVendors() {
    return this.jwtGet("/api/spend-control/v1/vendors/");
  },
  async getSpendControlAppStore() {
    return this.jwtGet("/api/spend-control/v1/vendors/app-store");
  },
  async getReconciliationEntities() {
    return this.jwtGet("/api/reconciliation/accounts/entities");
  },
  async getReconciliationProgressSummary(date) {
    return this.jwtGet(`/api/reconciliation/accounts/progress/summary/?date=${date}`);
  },
};
