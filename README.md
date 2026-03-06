# Datarails SDK

**Give your AI assistant direct access to your Datarails financial platform.**

This is a Claude Code skill that lets Claude connect to your Datarails instance, authenticate with your credentials, and query any financial data — dashboards, P&L reports, budgets, forecasts, headcount, spend control, and more.

## What it does

You install this plugin into Claude Code. Then you just talk:

> "Log into Datarails and show me last quarter's revenue by department"

Claude will ask for your credentials (once), log in, and start pulling live data from your Datarails instance. Sessions are cached for 48 hours — no repeated logins.

## What Claude can access

- **Dashboards & Widgets** — browse, create, and read widget data from any dashboard
- **Financial Reports** — P&L, balance sheet, revenue, expenses, budget vs actuals
- **Excel Tables** — query any of your uploaded data tables with pagination and filtering
- **Templates & Documents** — access budget templates, forecast documents, version history
- **Spend Control** — contracts, vendors, categories, cost breakdowns, reconciliations
- **Month-End Close** — process templates, cycle tracking, reconciliation status
- **Insights & KPIs** — metric definitions, storytelling slides, AI-generated insights
- **Admin** — members, permissions, integrations, devices
- **109 typed API methods** across 12 domains, all available to Claude

## Installation

```bash
claude plugin add eran-broder/datarails-sdk
```

Or for a single session:
```bash
claude --plugin-dir <path-to-this-repo>
```

Requires Node.js 18+ and TypeScript (`npx tsx`).

## How it works

1. You ask Claude a question about your financial data
2. Claude checks for a cached session — if none, it asks you for your Datarails URL, email, and password
3. The SDK authenticates via Descope (Datarails' auth provider) and caches the session locally for 48 hours
4. Claude writes and executes TypeScript scripts using the SDK to fetch exactly the data you need
5. You get answers, tables, charts — whatever you asked for

**Your credentials never leave your machine.** They're passed directly to the login function and the session cookie is cached at `~/.datarails-credentials.json`.

## Examples

> "What dashboards do I have?"

> "Show me the top 10 expense categories vs budget"

> "Pull the headcount table and break it down by department"

> "What's the gross margin trend over the last 12 months?"

> "List all spend control vendors and their total cost"

## Technical details

See [`skills/datarails/SKILL.md`](skills/datarails/SKILL.md) for the full API reference — all 109 methods, authentication details, and code examples.

## License

MIT
