/** Month-End Close reconciliation. */

export interface ReconciliationProgressSummary {
  total_amount: number;
  total_count_by_date_and_entity: unknown;
  total_count_by_date: unknown;
  tasks: unknown[];
  currency: string;
  amounts: unknown;
}
