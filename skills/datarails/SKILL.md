---
name: datarails
description: Access the Datarails financial platform API. Use this skill when the user wants to query financial data, dashboards, reports, budgets, forecasts, or any Datarails-related information. Provides login, session management, and 109 typed API methods.
allowed-tools: Bash(npx tsx *, node *)
argument-hint: [query or task description]
---

# Datarails SDK Skill

You have access to the **Datarails SDK** — a fully-typed TypeScript client for the Datarails financial platform API. It supports programmatic login (email/password), session caching, and 109 API methods across 12 domains.

## Setup (one-time)

The SDK is installed as part of this skill's plugin. Before first use, install dependencies:

```bash
cd <skill-base-dir>/../..
npm install
npm run build
```

Or install globally from git:
```bash
npm install -g git+https://github.com/eranb/datarails-sdk.git
```

## Authentication

The SDK authenticates via Descope (Datarails' auth provider). It handles the full flow automatically and caches the session to `~/.datarails-credentials.json` for 48 hours.

**IMPORTANT — Credential flow:**
1. Before making any API call, check if a cached session exists by running a quick test script (see below).
2. If no cached session or the session is expired, **ask the user** to provide their Datarails credentials:
   - Datarails URL (e.g. `https://app.datarails.com`)
   - Email
   - Password
3. Once the user provides credentials, pass them directly to `loginOrLoadCached()`. **NEVER hard-code credentials in source files.** Always receive them from the user at runtime and pass them as string literals in an inline script.
4. After the first successful login, the session is cached for 48h — subsequent scripts will auto-reuse it without asking again.

### Check for existing session

```typescript
import { loadCredentials } from 'datarails-sdk';
const cached = loadCredentials();
if (cached) {
  console.log('Session cached, expires:', new Date(cached.expiresAt).toISOString());
} else {
  console.log('No cached session — login required');
}
```

### Login with user-provided credentials

When the user gives you their URL, email, and password, use them directly:

```typescript
import { loginOrLoadCached } from 'datarails-sdk';

const auth = await loginOrLoadCached(
  '<URL the user gave you>',
  '<email the user gave you>',
  '<password the user gave you>'
);
console.log('Logged in! Session cached.');
```

## Quick Start

Write a TypeScript file and execute it with `npx tsx`:

```typescript
import { DatarailsClient, loginOrLoadCached } from 'datarails-sdk';

// Replace with actual credentials from the user (or rely on cached session)
const baseUrl = '<user-provided URL>';
const auth = await loginOrLoadCached(baseUrl, '<user-provided email>', '<user-provided password>');
const client = new DatarailsClient({ baseUrl, auth });

// Now use any of the 109 methods:
const profile = await client.getUserProfile();
console.log(profile);
```

## Available API Methods (by domain)

### Session & User
- `getSession()` — Current session info
- `getUserProfile()` — User profile (name, email, role)
- `updateUserProfile(data)` — Update profile
- `getPersonalConfig()` — User preferences
- `getUnseenBellCount()` — Notification count
- `trackUsageEvent(event)` — Track analytics event

### Organizations
- `getOrganizations()` — List organizations
- `getOrganizationPalettes()` — Color palettes
- `getCurrencies()` — Available currencies
- `getCompanies()` — Company list
- `getContacts()` — Contact directory
- `getLocations()` — Location list

### Home Page
- `getHomePageDocuments()` — Recent documents
- `getHomePageShortcuts()` — Quick-access shortcuts
- `getManagerStats()` — Manager statistics

### Dashboards
- `getDashboards()` — List all dashboards
- `createDashboard(data)` — Create dashboard
- `updateDashboard(id, data)` — Update dashboard
- `deleteDashboard(id)` — Delete dashboard
- `cloneDashboard(id)` — Clone dashboard
- `prepareDashboard(id)` — Initialize dashboard data
- `getDashboardWidgets(id)` — Get widgets for dashboard
- `getWidgetData(dashId, widgetId)` — Get widget data
- `getWidgetEditorData(dashId, widgetId)` — Widget editor config
- `createWidget(dashId, data)` — Add widget
- `updateWidget(dashId, widgetId, data)` — Update widget
- `deleteWidget(dashId, widgetId)` — Remove widget
- `getDashboardFilters(id)` — Dashboard filters
- `createDashboardFilter(id, data)` — Add filter
- `getDashboardViews(id)` — Dashboard views
- `createDashboardView(id, data)` — Create view
- `getDashboardUsers(id)` — Dashboard permissions
- `getDashboardFieldData(id)` — Available fields

### Documents & Reports
- `getDocuments(params?)` — List documents
- `getDocumentDetail(id)` — Document details
- `getDocumentVersions(id)` — Version history
- `getDocumentVersionById(id, versionId)` — Specific version
- `getDocumentVersionFile(id, versionId)` — Download file
- `getDocumentVersionTags(id, versionId)` — Version tags
- `getDocumentLockedDimensionTags(id)` — Locked dimensions
- `getDocumentBucket(id)` — Document bucket info
- `getReports()` — List reports
- `getExReports()` — Extended reports
- `getReportLibrary()` — Report library
- `getReportLibraryEntries(id)` — Library entries

### Templates
- `getTemplates()` — List templates
- `getTemplatesMyOrgOnly()` — Org-specific templates
- `getTemplateDetail(id)` — Template details
- `getTemplateData(id, params)` — Template data with filters
- `getTemplateStatuses()` — Template statuses
- `getTemplateMappers(id)` — Template field mappers
- `getTemplateTransactions(id)` — Template transactions

### Fileboxes
- `getFileboxes(params?)` — List fileboxes
- `getFileboxReports(id)` — Filebox reports
- `getFileboxReportVersions(id, reportId)` — Report versions
- `getFileboxConnections(id)` — Filebox connections

### Tasks & Workflows
- `getTasks(params?)` — List tasks
- `getTaskDetail(id)` — Task details
- `getTaskCount()` — Task count
- `getTaskStatistics()` — Task statistics
- `getTaskAccountStatuses()` — Account statuses

### Insights & Storytelling
- `getBaseMetricGenerationStatus()` — Metric generation status
- `getMetricKpis()` — KPI metrics
- `getMetricKpiDetail(id)` — KPI details
- `previewKpiData(id)` — Preview KPI data
- `previewKpiEditorData(params)` — KPI editor preview
- `getStorytellingItems()` — Storytelling items
- `getStorytellingDetail(id)` — Storytelling details
- `getStorytellingSlides(id)` — Slides
- `getStorytellingWidgetData(id, widgetId)` — Slide widget data
- `prepareStorytelling(id)` — Initialize storytelling

### Spend Control (JWT auth, auto-refreshes)
- `getSpendControlContracts()` — Contracts
- `getSpendControlVendors()` — Vendors
- `getSpendControlCategories()` — Categories
- `getSpendControlTotalCost()` — Total cost
- `getSpendControlCostByContracts()` — Cost breakdown
- `getSpendControlReconciliations()` — Reconciliations
- `getSpendControlAppStore()` — App store
- `getSpendControlLastSync()` — Last sync time
- `getSpendControlVendorsWithoutInvoices()` — Vendors missing invoices

### Processes (Month-End Close)
- `getProcessTemplates()` — Process templates
- `getProcessInstance(id)` — Process instance
- `getProcessPeriods(id)` — Process periods
- `getProcessUsers(id)` — Process users
- `getCycleCollectionProcess(id)` — Cycle collection
- `getCycleSplits(id)` — Cycle splits
- `getCycleCustomTags(id)` — Custom tags
- `updateCycleCustomTagVersions(id, data)` — Update tags

### Admin
- `getMembers()` — All members
- `getMembersAndGroupsCount()` — Member/group counts
- `getPermissionGroups()` — Permission groups
- `getUserById(id)` — User by ID
- `getUserDevices(id)` — User devices
- `getDevices()` — All devices
- `getITIntegrations()` — IT integrations
- `getDataIntegrationsV2()` — Data integrations v2
- `getDataIntegrationDetail(id)` — Integration details

### Data & Excel Tables
- `getExcelTables()` — List Excel tables
- `getExcelTableDetail(id)` — Table details
- `getExcelTableData(id, params)` — Query table data
- `getExcelTableEditorData(id)` — Editor config
- `getDataflowData(id)` — Dataflow data
- `getFunctions()` — List functions
- `getFunctionDetail(id)` — Function details
- `getBuckets()` — List buckets
- `getBucketTemplates(id)` — Bucket templates
- `getCalcModels()` — Calculation models
- `getCalcModelDetail(id)` — Model details

### Feature Flags
- `getFeatureFlagContext()` — Feature flag context + JWT
- `checkFeatureFlag(name)` — Check specific flag

### Forecasting
- `getForecastDocumentDateTags(id)` — Forecast date tags
- `getForecastDateTagState(id, tagId)` — Date tag state
- `getConfigurationReports()` — Configuration reports
- `getConfigurationReportInstances(id)` — Report instances

### Month-End Close Settings
- `getMecSettings()` — MEC settings

## Example: Fetch All Dashboards and Their Widgets

```typescript
import { DatarailsClient, loginOrLoadCached } from 'datarails-sdk';

const baseUrl = process.env.DATARAILS_URL!;
const auth = await loginOrLoadCached(baseUrl, process.env.DATARAILS_EMAIL!, process.env.DATARAILS_PASSWORD!);
const client = new DatarailsClient({ baseUrl, auth });

const dashboards = await client.getDashboards();
for (const d of dashboards.slice(0, 5)) {
  console.log(`Dashboard: ${d.name} (id=${d.id})`);
  const widgets = await client.getDashboardWidgets(d.id);
  console.log(`  Widgets: ${widgets.length}`);
}
```

## Example: Get Excel Table Data

```typescript
const tables = await client.getExcelTables();
for (const t of tables.results.slice(0, 3)) {
  console.log(`Table: ${t.name} (id=${t.id})`);
  const data = await client.getExcelTableData(t.id, { page: 1, page_size: 5 });
  console.log(`  Rows: ${data.count}, Fields: ${Object.keys(data.results[0] || {}).length}`);
}
```

## Notes

- Session cookies are cached at `~/.datarails-credentials.json` for 48 hours
- CSRF token is automatically included in POST/PUT/DELETE requests
- Spend Control endpoints use JWT Bearer auth (auto-refreshed on 401)
- All methods return typed TypeScript objects
- The SDK uses `fetch()` (Node 18+)
