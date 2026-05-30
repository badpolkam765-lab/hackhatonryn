# Devpost Submission: Neurova Business Operator

## 🎯 Inspiration
Autonomous AI agents are incredibly powerful, but in the corporate arena, they can represent significant risks. If an autonomous agent has access to messaging platforms or discount pools without strict boundaries, it can cause immediate financial damage. We built **Neurova Business Operator** to solve this: a beautiful, resilient, guardrailed multi-agent workforce grounded via Partner Model Context Protocols, allowing businesses to reap the benefits of agentic operations with zero risk.

## 🛠️ What it Does
Neurova serves as an end-to-end operational control room:
1.  **Autonomous Goal Planning**: Enter a target (e.g., "re-engage cart dropouts"), and the chief orchestrator builds a multi-agent plan detailing exactly how to achieve it.
2.  **Context Protocol Retrieval**: Automatically queries matching customer profiles and compliance limits using Partner Elastic MCP prior to model execution.
3.  **Active Safety Guardrails**: Hard validations block off-bound requests immediately. Large spend items hold inside a custom Approvals panel waiting for physical authorization.
4.  **Sandbox Executions**: Integrates safe dry-run endpoints mock-dispatching Gmail campaigns and WhatsApp checkouts.

## 🏗️ How We Built It
-   **Model**: Google Gemini (`gemini-2.5-flash` model structure) utilizing the state-of-the-art native `@google/genai` TypeScript SDK.
-   **Grounding Layer**: Vector search emulation client matching Elastic Model Context Protocol (MCP) templates.
-   **Database Backend**: Supabase client layers with full multi-tenant table constraints (`workspace_id`, `user_id`).
-   **Responsive Client**: Modern React, TypeScript, Vite, Tailwind CSS, motion layout transitions.

## ⚔️ Challenges We Overcame
1.  **Factual Compliance**: Standard LLM-agent reasoning loops hallucinate pricing models or historical actions. Connecting the custom Partner Elastic MCP was the difference maker: by fetching real logs and active policies before calling Gemini, our strategist agent is fully context-aware and compliant.
2.  **Type-Safe Env variables in Vite**: Standard Vite modules prevent raw process accessing. We designed reliable wrappers dynamically loading key parameters server-side to lock environmental secrets.

## 🏅 Accomplishments That We're Proud Of
-   **Beautiful Interactive MCP Dashboard**: We didn't want the Model Context Protocol to be an invisible backend utility. We built a gorgeous testing dashboard where reviewers can index records, run test search matching queries, and observe scores live.
-   **Robust Double-Gate Safeguards**: Achieved a truly secure design mixing prompt directives, RegExp safety gates, and manual override verification panels.

## 💡 What We Learned
We learned that agentic workflows are only as good as their data constraints. Grounding models via Model Context Protocols (MCP) combined with strict deterministic pre-check codes is the golden standard for enterprise-grade autonomous systems.
