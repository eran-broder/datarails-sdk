/**
 * Programmatic login to Datarails via Descope authentication.
 *
 * Flow:
 *  1. POST /v1/flow/start  → start Descope login flow, get executionId
 *  2. POST /v1/flow/next   → submit email + password, get session JWT
 *  3. GET  /descope/single_login_complete?descope_session_token=<jwt>
 *     → follow redirects, collect sessionid + csrftoken cookies
 *
 * Usage:
 *   import { login, loginOrLoadCached } from './login.js';
 *   const auth = await login('https://app.datarails.com', 'user@example.com', 'password');
 *   const client = new DatarailsClient({ baseUrl: 'https://app.datarails.com', auth });
 */

import * as fs from "fs";
import * as path from "path";
import type { DatarailsAuth } from "./http.js";

// ── Descope constants ────────────────────────────────────────────────────────

const DESCOPE_PROJECT_ID = "P350l3iQVulhJq5760su6ivizYz1";
const DESCOPE_API = "https://api.descope.com";
const DESCOPE_HEADERS = {
  "x-descope-sdk-name": "angular",
  "x-descope-sdk-version": "0.14.16",
  Referer: "https://auth.datarails.com/",
  Origin: "https://auth.datarails.com",
  "User-Agent":
    "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/143.0.0.0 Safari/537.36",
};

// ── Helpers ──────────────────────────────────────────────────────────────────

interface DescopeFlowStartResponse {
  executionId: string;
  stepId: string;
  status: string;
  screen?: { id: string; state?: unknown };
  [key: string]: unknown;
}

interface DescopeFlowNextResponse {
  executionId: string;
  status: string;
  authInfo?: {
    sessionJwt?: string;
    refreshJwt?: string;
    [key: string]: unknown;
  };
  error?: string;
  [key: string]: unknown;
}

async function descopePost<T>(
  endpoint: string,
  body: unknown
): Promise<{ data: T; cookies: string[] }> {
  const res = await fetch(`${DESCOPE_API}${endpoint}`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${DESCOPE_PROJECT_ID}`,
      ...DESCOPE_HEADERS,
    },
    body: JSON.stringify(body),
  });
  const cookies: string[] = [];
  const setCookie = res.headers.getSetCookie?.() ?? [];
  cookies.push(...setCookie);
  const data = (await res.json()) as T;
  return { data, cookies };
}

/** Follow redirect chain without auto-redirect, collecting Set-Cookie headers */
async function followRedirects(
  startUrl: string,
  maxRedirects = 5
): Promise<{ cookies: Record<string, string>; finalUrl: string }> {
  const cookieMap: Record<string, string> = {};
  let url = startUrl;

  for (let i = 0; i < maxRedirects; i++) {
    const res = await fetch(url, {
      redirect: "manual",
      headers: {
        Cookie: Object.entries(cookieMap)
          .map(([k, v]) => `${k}=${v}`)
          .join("; "),
      },
    });

    // Collect cookies
    const setCookies = res.headers.getSetCookie?.() ?? [];
    for (const raw of setCookies) {
      const [nameVal] = raw.split(";");
      const eqIdx = nameVal.indexOf("=");
      if (eqIdx > 0) {
        cookieMap[nameVal.substring(0, eqIdx).trim()] =
          nameVal.substring(eqIdx + 1);
      }
    }

    const location = res.headers.get("location");
    if (!location || res.status < 300 || res.status >= 400) {
      return { cookies: cookieMap, finalUrl: url };
    }

    // Resolve relative URL
    if (location.startsWith("/")) {
      const u = new URL(url);
      url = `${u.protocol}//${u.host}${location}`;
    } else {
      url = location;
    }
  }

  return { cookies: cookieMap, finalUrl: url };
}

// ── Main login function ──────────────────────────────────────────────────────

export async function login(
  baseUrl: string,
  email: string,
  password: string
): Promise<DatarailsAuth> {
  // Step 1: Start Descope flow
  const { data: startData } = await descopePost<DescopeFlowStartResponse>(
    "/v1/flow/start",
    {
      flowId: "login-flow",
      options: {
        location: "https://auth.datarails.com/#/sign-in",
        deferredRedirect: false,
        baseUrl: "",
        oidcIdpStateId: null,
        samlIdpStateId: null,
        samlIdpUsername: null,
        descopeIdpInitiated: false,
        ssoAppId: null,
        oidcLoginHint: null,
        oidcPrompt: null,
        oidcErrorRedirectUri: null,
        thirdPartyAppId: null,
        thirdPartyAppStateId: null,
        applicationScopes: null,
        client: {},
        lastAuth: {},
        abTestingKey: 50,
        locale: "en-us",
        outboundAppId: null,
        outboundAppScopes: null,
        deviceInfo: { webAuthnSupport: true },
        startOptionsVersion: 1,
      },
      interactionId: "",
      componentsVersion: "2.2.41",
      flowVersions: {
        "invite-flow": 5,
        "login-flow": 7,
        "other-ssos": 8,
        "reset-current-password": 5,
        "reset-password": 6,
        "reset-password-flow": 5,
        "select-region": 6,
        "sign-in-actions": 15,
        "unverified-otp": 4,
      },
      input: {},
    }
  );

  if (!startData.executionId) {
    throw new Error(
      `Descope flow/start failed: ${JSON.stringify(startData).substring(0, 300)}`
    );
  }

  // Step 2: Submit credentials
  const { data: nextData } = await descopePost<DescopeFlowNextResponse>(
    "/v1/flow/next",
    {
      executionId: startData.executionId,
      stepId: "31",
      interactionId: "MVSAueuR4b",
      version: 7,
      componentsVersion: "2.2.41",
      input: {
        email,
        password,
        origin: "https://auth.datarails.com",
      },
    }
  );

  const sessionJwt = nextData.authInfo?.sessionJwt;
  if (!sessionJwt) {
    throw new Error(
      `Descope flow/next failed: status=${nextData.status}, error=${nextData.error || "no session JWT"}`
    );
  }

  // Step 3: Complete login on Datarails — follow redirect chain to get cookies
  const completeUrl = `${baseUrl}/descope/single_login_complete/?descope_session_token=${sessionJwt}`;
  const { cookies } = await followRedirects(completeUrl);

  const sessionId = cookies.sessionid;
  const csrfToken = cookies.csrftoken;

  if (!sessionId || !csrfToken) {
    throw new Error(
      `Login redirect didn't set session cookies. Got: ${Object.keys(cookies).join(", ")}`
    );
  }

  const auth: DatarailsAuth = {
    sessionId,
    csrfToken,
    ingressCookies: cookies.INGRESSCOOKIE
      ? [`INGRESSCOOKIE=${cookies.INGRESSCOOKIE}`]
      : [],
  };

  return auth;
}

// ── Credential caching ───────────────────────────────────────────────────────

interface CachedCredentials {
  baseUrl: string;
  auth: DatarailsAuth;
  expiresAt: number; // Unix timestamp in ms
}

const DEFAULT_CACHE_PATH = path.join(
  process.env.HOME || process.env.USERPROFILE || ".",
  ".datarails-credentials.json"
);

/** Save auth credentials to disk */
export function saveCredentials(
  baseUrl: string,
  auth: DatarailsAuth,
  cachePath = DEFAULT_CACHE_PATH,
  ttlMs = 48 * 60 * 60 * 1000 // 48 hours (matches sessionid max-age)
): void {
  const data: CachedCredentials = {
    baseUrl,
    auth,
    expiresAt: Date.now() + ttlMs,
  };
  fs.writeFileSync(cachePath, JSON.stringify(data, null, 2), "utf-8");
}

/** Load cached credentials from disk. Returns null if expired or missing. */
export function loadCredentials(
  cachePath = DEFAULT_CACHE_PATH
): CachedCredentials | null {
  try {
    const raw = fs.readFileSync(cachePath, "utf-8");
    const data: CachedCredentials = JSON.parse(raw);
    if (data.expiresAt < Date.now()) {
      return null; // expired
    }
    return data;
  } catch {
    return null;
  }
}

/** Validate that cached credentials still work by hitting /session */
async function validateSession(
  baseUrl: string,
  auth: DatarailsAuth
): Promise<boolean> {
  try {
    const res = await fetch(`${baseUrl}/session`, {
      headers: {
        Cookie: `sessionid=${auth.sessionId}; csrftoken=${auth.csrfToken}`,
      },
    });
    return res.ok;
  } catch {
    return false;
  }
}

/**
 * Login or load cached credentials.
 * Checks cache first, validates it, falls back to fresh login.
 */
export async function loginOrLoadCached(
  baseUrl: string,
  email: string,
  password: string,
  cachePath = DEFAULT_CACHE_PATH
): Promise<DatarailsAuth> {
  // Try cache first
  const cached = loadCredentials(cachePath);
  if (cached && cached.baseUrl === baseUrl) {
    const valid = await validateSession(baseUrl, cached.auth);
    if (valid) {
      return cached.auth;
    }
  }

  // Fresh login
  const auth = await login(baseUrl, email, password);
  saveCredentials(baseUrl, auth, cachePath);
  return auth;
}

// ── CLI runner ───────────────────────────────────────────────────────────────

if (process.argv[1]?.includes("login")) {
  const baseUrl = process.argv[2] || process.env.DATARAILS_URL;
  const email = process.argv[3] || process.env.DATARAILS_EMAIL;
  const password = process.argv[4] || process.env.DATARAILS_PASSWORD;

  if (!baseUrl || !email || !password) {
    console.error("Usage: npx tsx src/login.ts <baseUrl> <email> <password>");
    console.error("  Or set DATARAILS_URL, DATARAILS_EMAIL, DATARAILS_PASSWORD env vars");
    process.exit(1);
  }

  console.log(`Logging in to ${baseUrl} as ${email}...`);
  loginOrLoadCached(baseUrl, email, password)
    .then((auth) => {
      console.log("Login successful!");
      console.log(`  sessionId: ${auth.sessionId}`);
      console.log(`  csrfToken: ${auth.csrfToken}`);
      console.log(
        `  ingressCookies: ${auth.ingressCookies?.length ?? 0}`
      );
      console.log(
        `  Credentials saved to ${DEFAULT_CACHE_PATH}`
      );
    })
    .catch((err) => {
      console.error("Login failed:", err.message);
      process.exit(1);
    });
}
