/** User tasks, task counts, account statuses. */

export interface TaskCount {
  filebox_tasks: { all: number; open: number };
  checkbox_tasks: { all: number; open: number };
  all_tasks: number;
  open_tasks: number;
}

export interface UserTask {
  id: number;
  name: string;
  task_status: string;
  reviewer: unknown;
  assignee: unknown;
  display_reviewer: string;
  due_date: string | null;
  reviewer_due_date: string | null;
  assignee_close_date_condition: unknown;
  reviewer_close_date_condition: unknown;
  process: unknown;
  step: unknown;
  [key: string]: unknown;
}

export interface TaskAccountStatuses {
  doc_tasks: unknown;
  non_doc_tasks: unknown;
}

export interface TaskDetail {
  task_owners: {
    workflow_owners: Array<{ id: number; username: string; email: string; first_name: string; last_name: string }>;
    super_admins: Array<{ id: number; username: string; email: string; first_name: string; last_name: string }>;
  };
  [key: string]: unknown;
}
