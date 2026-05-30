# Neurova Business Operator

An autonomous multi-agent operational platform designed for rapid corporate growth and marketing automation. Powered by **Google Gemini** as the agentic reasoning engine, anchored securely to a production-ready **Supabase** back-end, and integrated with **Partner Elastic Model Context Protocol (MCP)** for grounded corporate memory lookup. Built for the Google Cloud Rapid Agent Hackathon.

## 🚀 Key Positionings & Features

### 🧠 Gemini-Powered Reasoning & Planning Engine
Neurova utilizes Gemini as a chief strategist agent to ingest customer goals, evaluate constraints, consult with specialist agents, and output structured operational timelines safely.

### 🔌 Partner Integration: Elastic Model Context Protocol (MCP)
Before generating any strategy, the system invokes the **Model Context Protocol (MCP)** client to query indexed unstructured repositories. Matches including safety margin rules, past campaigns, and customer metadata are dynamically loaded and injected into the LLM context to achieve high factual compliance.

### 🛡️ Double-Layered Safety Design (Self-Authoritative)
1. **Safety Rule Gates**: Hard compliance checks filter actions like excessive budget triggers or dangerous discount pools prior to calling Gemini.
2. **Human-in-the-Loop Safeguards**: High-risk actions hold in an active Approval Queue requiring physical administrative authorization before release.

### 💾 Production-Grade Schema
All critical models support multi-tenant parameters containing `user_id`, `workspace_id`, `created_at`, and `updated_at`, fully prepared for Supabase storage layers.

---

## 🏗️ Technical Architecture Overview

*   **Frontend & Tooling**: React, TypeScript, Vite, Tailwind CSS, Lucide icons, motion transitions.
*   **Agentic Logic Layer**: Gemini models (`gemini-2.5-flash`), custom SDK workflows, structured model guidelines.
*   **Data and Rules Store**: Supabase client layers paired with fallback local synchronization wrappers.
*   **Integration Layer**: Model Context Protocol client matching Elastic's sandbox specifications.

---

## 🛠️ Installation & Getting Started

### 1. Prerequisites
- Node.js (v18 or higher recommended)
- Supabase account & credentials
- Gemini Developer API key

### 2. Configure Environment Variables
Create a `.env` file at the root:

```env
VITE_GEMINI_API_KEY=your_gemini_api_key_here
VITE_SUPABASE_URL=your_supabase_project_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
VITE_ELASTIC_MCP_HOST=your_elastic_mcp_host_endpoint
```

### 3. Install Dependencies
```bash
npm install
```

### 4. Direct Development Node
```bash
npm run dev
```

---

## 🏆 Hackathon Evaluator & Judge Mode
To review offline-safe capabilities without binding private keys:
1. Navigate to the **Settings** tab.
2. Select the **Rapid Agent Hackathon** sub-category.
3. Toggle the **Hackathon Demo Mode** to ON.
4. Go to **Autopilot Workspace** and enter or choose a strategic target. The protocol retrieves search snippets from the Partner Elastic MCP Sandbox, reasons through plans, triggers safeguards, and dispatches mock webhooks safely.
