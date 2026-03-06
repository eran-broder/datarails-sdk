/** Organizations, contacts, palettes, MEC settings, companies. */

export interface Contact {
  first_name: string;
  last_name: string;
  email: string;
  role: string;
  id: number;
  is_blocked: boolean;
  is_email_disabled: boolean;
}

export interface Organization {
  id: number;
  name: string;
  [key: string]: unknown;
}

export interface OrganizationPalette {
  id: number;
  is_default: boolean;
  colors: string[];
  name: string;
  organization: number;
  variance_color: string;
}

export interface MecSettings {
  [key: string]: unknown;
}

export interface CompaniesResponse {
  groups: unknown[];
  companies: unknown[];
}

export interface MembersAndGroupsCount {
  members_count: number;
  groups_count: number;
}

export interface PermissionGroup {
  id: number;
  organization: { id: number; name: string };
  name: string;
  role: string;
  is_editable: boolean;
  group_id: number;
  [key: string]: unknown;
}

export interface MemberUser {
  id: number;
  first_name: string;
  last_name: string;
  username: string;
  email: string;
  profile: {
    status: string;
    [key: string]: unknown;
  };
  [key: string]: unknown;
}
