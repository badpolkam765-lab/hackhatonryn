# Technical Architecture: Neurova Business Operator

This document provides a technical breakdown of Neurova's multi-agent platform architecture, showing how it couples LLM-driven planning with strict, deterministic execution bounds and Model Context Protocol (MCP) data lookup.

---

## 🛠️ System Overview Block Diagram

```text
       +---------------------------------------------+
       |             Autopilot Web Workspace         |
       +----------------------+----------------------+
                              |
                     [Mandate Submission]
                              v
       +---------------------------------------------+
       |         Safety Compliance Audit Block       |  <--- Check against safetyRules.ts
       +----------------------+----------------------+
                              | Passed Checks
                              v
       +---------------------------------------------+
       |         Elastic Model Context Protocol      |  <--- Query vectorized context
       +----------------------+----------------------+       (Customers, rules, history)
                              |
               [retrieved matching context blocks]
                              v
       +---------------------------------------------+
       |   Gemini reasoning model (gemini-2.5-flash) |  <--- Abstracted via agentRuntime.ts
       +----------------------+----------------------+
                              |
                    [Formulated Action Plan]
                              v
       +---------------------------------------------+
       |         Autonomous Sandbox Executor         |  <--- Dispatched checkouts,
       +----------------------+----------------------+       WhatsApp/Gmail sandboxes
                              |
                     [Ledger & Analytics Write]
                              v
       +---------------------------------------------+
       |        Supabase Database / Persistence      |  <--- Sync tables with workspace_id
       +---------------------------------------------+
```

---

## 🧠 1. Agent Runtime Core (`agentRuntime.ts`)

Instead of making scattered raw HTTP requests or direct imports from Gemini packages inside UI views, all AI coordination is routed through an abstracted execution wrapper.
- **Service Abstract**: Defines standard interface controls allowing the applet to transition seamlessly between local sandbox prompts, standard endpoint connections, or professional Vertex AI / Agent Builder cloud target engines in production.
- **Safe State Transitions**: The system maintains 6 discrete states of planning (Thinking, Planning, Delegating, Waiting Approval, Executing, Completed) to keep interaction responsive and stable during background processing.

---

## 🔌 2. Grounding Framework: Partner Elastic MCP

To prevent standard LLM hallucinations and achieve contextual grounding, we implement an **Elastic-backed Model Context Protocol (MCP)** service client:
*   **Vector Search Translation**: Before formulating a response, the CEO agent delegates a search query to the `ElasticMcpClient`.
*   **Segment Indexes**: MCP conducts checks across 5 dedicated corporate metadata structures:
    - `knowledge`: Active safety limits.
    - `customers`: Active transactional profiles from CRM.
    - `campaigns`: Past structural marketing analytics.
    - `approvals`: Historical human-override exceptions.
    - `activity`: Recent operational logs.
*   **Context Ingestion**: Matching elements are bundled and appended to Gemini's system instructions, guaranteeing that outcomes conform to preexisting company metrics.

---

## 🛡️ 3. Decoupled Safety Safeguards (Dual-Gate)

A key architectural mandate is that **no AI model should have direct access to financial outputs without deterministic safeguards**.

1.  **Strict Rule Engine Gate**: Pre-flight boundaries checked via RegExp lookups inside local configuration parameters. Ensures values like maximum discounts are verified instantly without incurring token costs or risks.
2.  **Human-in-the-Loop Gateway**: Actions requesting external dispatch or large budgets are held in a pending queue waiting for a cryptographic administrator signature before being released.

---

## 💾 4. Production Database Configuration

Data elements support standard multi-tenant schema rows:
- `user_id`: UUID linked to the authenticated administrative owner.
- `workspace_id`: UUID defining isolated corporate boundaries.
- `created_at` / `updated_at`: Fully recorded ISO timestamps tracking precise modifications.
