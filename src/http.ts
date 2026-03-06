/**
 * Base HTTP client for Datarails API.
 *
 * Handles two auth modes:
 *  1. Django session auth (sessionid cookie + CSRF token) — most endpoints
 *  2. JWT Bearer auth (access_token with auto-refresh) — Spend Control / Reconciliation
 */

export interface DatarailsAuth {
  sessionId: string;
  csrfToken: string;
  ingressCookies?: string[];
  /** JWT access token for Spend Control / Reconciliation APIs */
  accessToken?: string;
  /** JWT refresh token to renew accessToken when expired */
  refreshToken?: string;
}

export interface DatarailsConfig {
  baseUrl: string;
  auth: DatarailsAuth;
}

export class BaseHttpClient {
  protected baseUrl: string;
  protected auth: DatarailsAuth;

  constructor(config: DatarailsConfig) {
    this.baseUrl = config.baseUrl.replace(/\/$/, "");
    this.auth = config.auth;
  }

  // ── Cookie helper ───────────────────────────────────────────────────────

  private cookieHeader(): string {
    const parts = [
      `sessionid=${this.auth.sessionId}`,
      `csrftoken=${this.auth.csrfToken}`,
    ];
    if (this.auth.ingressCookies) {
      for (const ic of this.auth.ingressCookies) {
        parts.push(ic);
      }
    }
    return parts.join("; ");
  }

  // ── Session-based requests ──────────────────────────────────────────────

  protected async request<T>(method: string, path: string, body?: unknown): Promise<T> {
    const url = path.startsWith("http") ? path : `${this.baseUrl}${path}`;
    const headers: Record<string, string> = {
      Cookie: this.cookieHeader(),
      Accept: "application/json",
    };
    if (method !== "GET") {
      headers["X-CSRFToken"] = this.auth.csrfToken;
      headers["Content-Type"] = "application/json";
      headers["Referer"] = this.baseUrl + "/";
    }
    const res = await fetch(url, {
      method,
      headers,
      body: body ? JSON.stringify(body) : undefined,
      redirect: "follow",
    });
    if (!res.ok) {
      const text = await res.text().catch(() => "");
      throw new Error(`${method} ${path} -> ${res.status}: ${text.slice(0, 500)}`);
    }
    const ct = res.headers.get("content-type") || "";
    if (ct.includes("application/json")) return (await res.json()) as T;
    return (await res.text()) as unknown as T;
  }

  protected get<T>(path: string): Promise<T> {
    return this.request<T>("GET", path);
  }
  protected post<T>(path: string, body?: unknown): Promise<T> {
    return this.request<T>("POST", path, body);
  }
  protected put<T>(path: string, body?: unknown): Promise<T> {
    return this.request<T>("PUT", path, body);
  }
  protected delete<T>(path: string): Promise<T> {
    return this.request<T>("DELETE", path);
  }

  // ── JWT-based requests (Spend Control / Reconciliation) ─────────────────

  /** Refresh JWT tokens via /jwt/api/token/refresh/ */
  async refreshJwtToken(): Promise<{ access: string; refresh: string }> {
    const result = await this.post<{ access: string; refresh: string }>(
      "/jwt/api/token/refresh/",
      {}
    );
    this.auth.accessToken = result.access;
    this.auth.refreshToken = result.refresh;
    return result;
  }

  /** Request with Bearer JWT auth. Auto-refreshes token on 401. */
  protected async jwtRequest<T>(method: string, path: string, body?: unknown): Promise<T> {
    if (!this.auth.accessToken) {
      await this.refreshJwtToken();
    }
    const doRequest = async (): Promise<Response> => {
      const url = path.startsWith("http") ? path : `${this.baseUrl}${path}`;
      const headers: Record<string, string> = {
        Cookie: this.cookieHeader(),
        Accept: "application/json",
        Authorization: `Bearer ${this.auth.accessToken}`,
      };
      if (method !== "GET") {
        headers["Content-Type"] = "application/json";
        headers["Referer"] = this.baseUrl + "/";
      }
      return fetch(url, {
        method,
        headers,
        body: body ? JSON.stringify(body) : undefined,
        redirect: "follow",
      });
    };

    let res = await doRequest();

    // Auto-refresh on 401
    if (res.status === 401) {
      await this.refreshJwtToken();
      res = await doRequest();
    }

    if (!res.ok) {
      const text = await res.text().catch(() => "");
      throw new Error(`${method} ${path} -> ${res.status}: ${text.slice(0, 500)}`);
    }
    const ct = res.headers.get("content-type") || "";
    if (ct.includes("application/json")) return (await res.json()) as T;
    return (await res.text()) as unknown as T;
  }

  protected jwtGet<T>(path: string): Promise<T> {
    return this.jwtRequest<T>("GET", path);
  }
}
