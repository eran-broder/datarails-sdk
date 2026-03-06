/** Admin — devices, user devices, storytelling, usage events. */

export interface Device {
  id: number;
  machine_id: string;
  machine_host: string;
  upgrade_version: string;
  current_version: string;
  last_login: string;
  last_crash_log: string | null;
  is_online: boolean;
  users: unknown[];
  valid_certificate: boolean;
  polling_sockets: unknown;
  office_installation_status: string;
}

export interface UserDevice {
  machine_id: string;
  update_time: number;
  is_sync_service: boolean;
  active: boolean;
}

export interface StorytellingItem {
  id: number;
  name: string;
  slides_count: number;
  owner_user: number;
  owner_organization: number;
  is_archive: boolean;
  frame_date_filter_reference_date: number;
  font_name: string;
  font_color: string;
  date_format: string;
  created_at: string;
  background_color: string;
  [key: string]: unknown;
}

export interface StorytellingSlides {
  id: number;
  name: string;
  page_number_box: { top: number; left: number; width: number; height: number };
  logo_box: { top: number; left: number; width: number; height: number };
  slides: Array<{
    id: number;
    order: number;
    boxes: Array<{
      id: number;
      type: string;
      left: number;
      top: number;
      width: number;
      height: number;
      config: Record<string, unknown>;
      [key: string]: unknown;
    }>;
    [key: string]: unknown;
  }>;
}

export interface UsageEvent {
  action: string;
  source: string;
  data: unknown;
}

export interface CashTransaction {
  [key: string]: unknown;
}

export interface Bucket {
  id: number;
  create_time: number;
  update_time: number;
  name: string;
  type: string;
  is_demo: boolean;
  owner_user: string;
  owner_user_obj: unknown;
  [key: string]: unknown;
}

export interface DataIntegrationDetail {
  id: number;
  name: string;
  organization: number;
  type: string;
  config: Record<string, unknown>;
  [key: string]: unknown;
}

/** Full user detail (different from profile). */
export interface UserDetail {
  id: number;
  first_name: string;
  last_name: string;
  username: string;
  email: string;
  profile: {
    status: string;
    is_admin: boolean;
    type: string;
    is_badge_login: boolean;
    phone_number: string | null;
    [key: string]: unknown;
  };
  [key: string]: unknown;
}
