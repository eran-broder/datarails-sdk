/** Spend Control — contracts, reconciliations, vendors, app store. */

export interface SpendControlCategories {
  categories: string[];
}

export interface SpendControlCostByContracts {
  total: number;
}

export interface SpendControlReconciliation {
  id: number;
  [key: string]: unknown;
}

export interface SpendControlLastSync {
  last_sync: string | null;
}

export interface SpendControlTotalCost {
  current_date: string;
  previous_month: number;
  current_month: number;
}

export interface SpendControlVendorsWithoutInvoices {
  current_date: string;
  total_vendors: number;
}

export interface SpendControlVendor {
  [key: string]: unknown;
}

export interface SpendControlContract {
  [key: string]: unknown;
}
