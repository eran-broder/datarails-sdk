/** Session, auth, notifications, events. */

import type { BaseHttpClient } from "../http.js";
import type {
  Session,
  UserProfile,
  PersonalConfig,
  BellCount,
  UsageEvent,
} from "../types/index.js";

export interface ISessionApi {
  getSession(): Promise<Session>;
  getUserProfile(): Promise<UserProfile>;
  updateUserProfile(data: Partial<UserProfile>): Promise<UserProfile>;
  getPersonalConfig(): Promise<PersonalConfig>;
  getVeltAuthToken(params: {
    userId: number;
    organizationId: number;
    email: string;
    isAdmin: boolean;
  }): Promise<{ token: string }>;
  getUnseenBellCount(): Promise<BellCount>;
  trackUsageEvent(event: UsageEvent): Promise<string>;
}

export const sessionMethods: ISessionApi & ThisType<BaseHttpClient> = {
  async getSession() {
    return this.get("/session");
  },
  async getUserProfile() {
    return this.get("/api/it/users/profile");
  },
  async updateUserProfile(data) {
    return this.put("/api/it/users/profile", data);
  },
  async getPersonalConfig() {
    return this.get("/bo/user/personal_config");
  },
  async getVeltAuthToken(params) {
    const qs = new URLSearchParams({
      user_id: String(params.userId),
      organization_id: String(params.organizationId),
      email: params.email,
      isAdmin: String(params.isAdmin),
    });
    return this.get(`/api/it/users/jwt_velt_auth?${qs}`);
  },
  async getUnseenBellCount() {
    return this.get("/api/notifications/bell/unseen_count");
  },
  async trackUsageEvent(event) {
    return this.post("/api/events/usage", event);
  },
};
