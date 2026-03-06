/** Organizations, contacts, companies, members. */

import type { BaseHttpClient } from "../http.js";
import type {
  PaginatedResponse,
  Contact,
  Organization,
  OrganizationPalette,
  MecSettings,
  CompaniesResponse,
  MembersAndGroupsCount,
  PermissionGroup,
  MemberUser,
} from "../types/index.js";

export interface IOrganizationsApi {
  getContacts(onlySelfOrg?: boolean): Promise<Contact[]>;
  getOrganizations(): Promise<PaginatedResponse<Organization>>;
  getOrganizationPalettes(orgId: number): Promise<OrganizationPalette[]>;
  getMecSettings(orgId: number): Promise<MecSettings>;
  getCompanies(): Promise<CompaniesResponse>;
  getMembersAndGroupsCount(): Promise<MembersAndGroupsCount>;
  getPermissionGroups(): Promise<PaginatedResponse<PermissionGroup>>;
  getMembers(): Promise<PaginatedResponse<MemberUser>>;
}

export const organizationsMethods: IOrganizationsApi & ThisType<BaseHttpClient> = {
  async getContacts(onlySelfOrg = false) {
    return this.get(`/api/organizations/contacts?only_self_organization=${onlySelfOrg}`);
  },
  async getOrganizations() {
    return this.get("/api/it/organizations_v2");
  },
  async getOrganizationPalettes(orgId) {
    return this.get(`/api/it/organizations/${orgId}/palettes`);
  },
  async getMecSettings(orgId) {
    return this.get(`/api/organizations/${orgId}/mec_settings`);
  },
  async getCompanies() {
    return this.get("/bo/pre_kickoff/manage_companies/v2");
  },
  async getMembersAndGroupsCount() {
    return this.get("/api/it/members_and_groups_count");
  },
  async getPermissionGroups() {
    return this.get("/api/it/permission_groups");
  },
  async getMembers() {
    return this.get("/api/it/users/v2");
  },
};
