/** Session, user profile, feature flags, personal config, notifications. */

export interface Session {
  session_id: string;
}

export interface UserProfile {
  id: number;
  first_name: string;
  last_name: string;
  email: string;
  username: string;
  last_login_date: number;
  role: "SUPER_ADMIN" | "ADMIN" | "CONTRIBUTOR" | "VIEWER" | string;
  job_role: string;
  department: string;
  role_modal_filled: boolean;
  role_modal_skipped: boolean;
  is_first_time_login: boolean;
  [key: string]: unknown;
}

export interface FeatureFlagContext {
  context: {
    deployment: string;
    organizationId: string;
    userId: string;
  };
  jwt: string;
}

export interface FeatureFlagResult {
  [flagName: string]: boolean | string | number;
}

export interface PersonalConfig {
  personal_config: Record<string, unknown>;
}

export interface BellCount {
  unseen_bell_count: number;
}
