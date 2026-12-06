# PosturePilot — Cybersecurity Posture & Risk Visibility Platform

[![Live App](https://img.shields.io/badge/Live-posturepilot.io-0284c7?style=flat-square)](https://posturepilot.io)
[![Stack](https://img.shields.io/badge/Stack-Next.js%2016%20%7C%20TypeScript%20%7C%20PostgreSQL%20%7C%20Prisma-4f46e5?style=flat-square)](#architecture)
[![Reporting](https://img.shields.io/badge/Reporting-Recharts%20%7C%20Executive%20PDF-059669?style=flat-square)](#key-capabilities)

**PosturePilot** (`posturepilot.io`) is a full-stack cybersecurity posture management and vulnerability analytics platform designed to ingest multi-format security scan telemetry (CSV / XML), normalize findings into PostgreSQL, visualize risk burn-down and SLA posture in real time, and generate board-ready PDF executive reports.

---

## Architecture

```mermaid
flowchart LR
    U["Security & Engineering Users<br/>(NextAuth · RBAC)"] --> UI["Next.js 16 + React 19 App<br/>(Posture Dashboards · Recharts)"]
    SC["Scan Exports<br/>(CSV / XML Ingestion)"] --> P["Parsers<br/>(PapaParse · xml2js)"]
    P --> DB["PostgreSQL + Prisma 7<br/>(Normalized Posture Store)"]
    UI <--> DB
    DB --> PDF["Executive PDF Generator<br/>(@react-pdf/renderer)"]
```

---

## Key Capabilities
- **Multi-Format Scan Ingestion:** Parses structured CSV and XML vulnerability/posture exports (`papaparse`, `xml2js`) into a normalized relational schema.
- **Executive Posture Dashboards:** Interactive risk, aging, and severity trend visualizations built with `Recharts`.
- **Board-Ready PDF Reporting:** Automated executive posture summary exports powered by `@react-pdf/renderer`.
- **Authenticated Access Control:** Session-based authentication and password hashing via `NextAuth.js` and `bcryptjs`.
- **Companion Automation:** Pairs directly with [appsec-posture-automation](https://github.com/shrigo/appsec-posture-automation) and [enterprise-vuln-management](https://github.com/shrigo/enterprise-vuln-management).

---

## Tech Stack
- **Frontend & API:** Next.js 16, React 19, TypeScript
- **Database & ORM:** PostgreSQL, Prisma 7 (`@prisma/adapter-pg`)
- **Auth & Security:** NextAuth.js, bcryptjs
- **Analytics & Exports:** Recharts, `@react-pdf/renderer`, PapaParse, xml2js

---

## Local Development

```bash
# 1. Install dependencies
npm install

# 2. Configure environment variables (.env.local)
#    DATABASE_URL, NEXTAUTH_SECRET, NEXTAUTH_URL

# 3. Generate Prisma client & start dev server
npx prisma generate
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

---

## Author
Built by **Shrigo** — Cybersecurity Engineer & AI Security Architect · [aimit.pro](https://www.aimit.pro) · [posturepilot.io](https://posturepilot.io)
