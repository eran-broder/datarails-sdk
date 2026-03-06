/** Planning processes — templates, instances, periods. */

export interface ProcessTemplate {
  id: number;
  name: string;
  is_active: boolean;
  is_archive: boolean;
  update_time: string;
  config: Record<string, unknown>;
  owner_user: unknown;
  tags: unknown[];
  process_instances: unknown[];
}

export interface ProcessInstance {
  id: number;
  process_name: string;
  type: string;
  steps: ProcessStep[];
  [key: string]: unknown;
}

export interface ProcessStep {
  id: number;
  index: number;
  y_index: number;
  name: string;
  type: string;
  description: string;
  due_date: string;
  dependency: number | null;
  start_after: number;
  starting_date: string;
  to_complete: number;
  required_approvals: number;
  [key: string]: unknown;
}

export interface ProcessUser {
  id: number;
  username: string;
  email: string;
  first_name: string;
  last_name: string;
  role: {
    id: number;
    name: string;
    label: string;
    description: string;
  };
}
