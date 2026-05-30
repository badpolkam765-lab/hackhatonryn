import { geminiClient, isGeminiConfigured, GEMINI_MODEL } from './geminiClient';
import { Type } from '@google/genai';
import { checkSafetyRules } from './safetyRules';
import { buildOrchestratorPrompt } from './prompts';
import { ElasticMcpClient } from '../mcp/elasticMcpClient';

export interface OrchestrationResult {
  title: string;
  progress: number;
  etaDays: number;
  riskLevel: 'Low' | 'Medium' | 'High';
  estimatedImpact: string;
  agentsAssigned: string[];
  timeline: any[];
  recommendedTasks: any[];
  collabMessages: any[];
  safetyBlocked: boolean;
  needsApproval: boolean;
  approvalReason: string;
  mcpContext?: any[];
}

/**
 * Robust Local Simulation fallback if Gemini is unconfigured or a network error occurs.
 */
export function getLocalSimulatedOrchestration(
  goalText: string,
  mode: 'manual' | 'assisted' | 'autopilot',
  mcpContext: any[] = []
): OrchestrationResult {
  const safety = checkSafetyRules(goalText);
  const normalized = goalText.toLowerCase();

  const hasDiscount = /discount|voucher|incentive|coupon|promo/i.test(normalized);
  const hasRefund = /refund|reconcile|chargeback|payout/i.test(normalized);
  const hasBudget = /budget|spend|cost|invest/i.test(normalized);
  const hasCampaign = /campaign|newsletter|broadcast|send/i.test(normalized);

  let discountVal = 12;
  const pctMatch = goalText.match(/(\d+)\s*%/);
  if (pctMatch) {
    discountVal = parseInt(pctMatch[1]);
  }

  let budgetVal = 5000;
  const budgetMatch = goalText.match(/\$([0-9,]+)/);
  if (budgetMatch) {
    budgetVal = parseInt(budgetMatch[1].replace(/,/g, ''));
  }

  const result: OrchestrationResult = {
    title: goalText,
    progress: safety.isBlocked ? 10 : safety.needsApproval ? 45 : 85,
    etaDays: safety.isBlocked ? 0 : 14,
    riskLevel: safety.riskLevel,
    estimatedImpact: hasRefund
      ? "Reconciled refunds under Rp500.000 limit"
      : hasBudget
        ? `Budget: $${budgetVal.toLocaleString()} (Rp${(budgetVal * 15000).toLocaleString('id-ID')})`
        : `Rp${(1000000 * discountVal).toLocaleString('id-ID')} project revenue with 74% operating margin`,
    agentsAssigned: safety.isBlocked ? ["ceo", "finance"] : ["ceo", "marketing", "finance", "sales", "analyst"],
    timeline: [
      {
        id: "ds_1",
        phase: 1,
        title: "Strategic Objective Target Mapping",
        description: `CEO (Astra) digested objectives. Analyst (Kortex) query verified standard conversion ratios.`,
        status: "completed",
        assignedAgentId: "ceo"
      },
      {
        id: "ds_2",
        phase: 1,
        title: "Campaign Creative Assets Drafting",
        description: hasDiscount
          ? `Marketing (Beacon) drafted outbound assets featuring a customized ${discountVal}% package discount code.`
          : `Marketing (Beacon) generated customized outreach assets and campaign visual blocks.`,
        status: "completed",
        assignedAgentId: "marketing"
      },
      {
        id: "ds_3",
        phase: 2,
        title: "Reconcile Operating Cost Safety Margins",
        description: safety.isBlocked
          ? `Finance (Ledger) flagged exceptions: discount value (${discountVal}%) over maximum 15% policy limit.`
          : safety.needsApproval
            ? `Finance (Ledger) completed evaluation: operational risk verified. Awaiting human administrator approval.`
            : `Finance (Ledger) verified cost structures. Parameters are within guidelines. Proceeding autonomously.`,
        status: safety.isBlocked ? 'waiting_approval' : safety.needsApproval ? 'waiting_approval' : 'completed',
        assignedAgentId: "finance"
      },
      {
        id: "ds_4",
        phase: 3,
        title: "Disburse Multi-Channel Marketing Outreach",
        description: safety.isBlocked
          ? `Campaign SUSPENDED: strategy locked in compliance exception queue.`
          : safety.needsApproval
            ? `Pending administrative signature to release outbound newsletter.`
            : `Autonomously dispatched campaigns and synchronized WhatsApp checkout links.`,
        status: 'pending',
        assignedAgentId: "sales"
      }
    ],
    recommendedTasks: [
      {
        id: `t_man_${Date.now()}_1`,
        title: safety.isBlocked
          ? `Revise pricing rule parameters below 15% safety limit`
          : `Verify Shopify cart webhook response triggers`,
        agentId: "marketing",
        agentName: "Beacon (Marketing)",
        priority: safety.isBlocked ? "High" : "Medium",
        dueDate: "Today",
        status: safety.isBlocked ? "Planning" : "Done",
        source: "AI Generated"
      },
      {
        id: `t_man_${Date.now()}_2`,
        title: safety.isBlocked
          ? `Audit campaign margin exceptions under CEO rules`
          : `Verify transaction margins match Stripe fee guidelines`,
        agentId: "finance",
        agentName: "Ledger (Finance)",
        priority: "High",
        dueDate: "Today",
        status: safety.needsApproval ? "Waiting Approval" : "Done",
        source: "AI Generated"
      }
    ],
    collabMessages: [
      {
        id: `col_f_${Date.now()}_1`,
        agentId: "ceo",
        agentName: "Astra",
        avatar: "Brain",
        role: "CEO & Chief Strategist Agent",
        message: `(AI Assistant) Team, we have a fresh corporate directive: "${goalText}". Mode: ${mode.toUpperCase()}. Parsing parameters.`,
        timestamp: "Just now"
      },
      {
        id: `col_f_${Date.now()}_2`,
        agentId: "analyst",
        agentName: "Kortex",
        avatar: "BarChart3",
        role: "Revenue & Predictive Analyst",
        message: `(AI Assistant) Customer database analyzed. Isolating target lists. Standard convert probability estimated at 22.4%.`,
        timestamp: "Just now"
      }
    ],
    safetyBlocked: safety.isBlocked,
    needsApproval: safety.needsApproval,
    approvalReason: safety.reason,
    mcpContext
  };

  if (safety.isBlocked) {
    result.collabMessages.push({
      id: `col_f_${Date.now()}_3`,
      agentId: "finance",
      agentName: "Ledger",
      avatar: "Wallet",
      role: "Autonomous Finance Agent",
      message: `(AI Assistant) ⚠️ COMPLIANCE TRIGGER: Proposed discount of ${discountVal}% violates policy safety margins! Estimated gross margins fall to 49% (ceiling: >65%). Operations locked.`,
      timestamp: "Just now"
    });
  } else {
    result.collabMessages.push({
      id: `col_f_${Date.now()}_3`,
      agentId: "marketing",
      agentName: "Beacon",
      avatar: "Megaphone",
      role: "Growth Campaign Agent",
      message: `(AI Assistant) Prepared responsive newsletter files with customized ${discountVal}% checkout incentives.`,
      timestamp: "Just now"
    });
  }

  return result;
}

/**
 * Solves and plans a business objectives target using real Google Gemini model reasoning.
 */
export async function orchestrateGoal(
  goalText: string,
  mode: 'manual' | 'assisted' | 'autopilot',
  context: any
): Promise<OrchestrationResult> {
  // First, apply hard safety boundaries before querying Gemini
  const safety = checkSafetyRules(goalText);

  // Retrieve relevant partner context using Partner Elastic MCP rules!
  let mcpResults: any[] = [];
  try {
    mcpResults = await ElasticMcpClient.searchAll(goalText);
  } catch (err) {
    console.warn('Elastic MCP Context Retrieval Failed', err);
  }

  // If unconfigured, use local fallback simulator directly
  if (!isGeminiConfigured || !geminiClient) {
    console.info('VITE_GEMINI_API_KEY not configured or empty. Using offline reasoning simulation.');
    return getLocalSimulatedOrchestration(goalText, mode, mcpResults);
  }

  try {
    const enrichedContext = {
      ...context,
      mcpContext: mcpResults
    };
    const prompt = buildOrchestratorPrompt(goalText, enrichedContext);

    const response = await geminiClient.models.generateContent({
      model: GEMINI_MODEL,
      contents: prompt,
      config: {
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          required: ['estimatedImpact', 'riskLevel', 'progress', 'etaDays', 'agentsAssigned', 'timeline', 'recommendedTasks', 'collabMessages'],
          properties: {
            estimatedImpact: { type: Type.STRING },
            riskLevel: { type: Type.STRING, description: "Low, Medium, or High" },
            progress: { type: Type.INTEGER },
            etaDays: { type: Type.INTEGER },
            agentsAssigned: {
              type: Type.ARRAY,
              items: { type: Type.STRING }
            },
            timeline: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                required: ['id', 'phase', 'title', 'description', 'status', 'assignedAgentId'],
                properties: {
                  id: { type: Type.STRING },
                  phase: { type: Type.INTEGER },
                  title: { type: Type.STRING },
                  description: { type: Type.STRING },
                  status: { type: Type.STRING },
                  assignedAgentId: { type: Type.STRING }
                }
              }
            },
            recommendedTasks: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                required: ['id', 'title', 'agentId', 'agentName', 'priority', 'dueDate', 'status', 'source'],
                properties: {
                  id: { type: Type.STRING },
                  title: { type: Type.STRING },
                  agentId: { type: Type.STRING },
                  agentName: { type: Type.STRING },
                  priority: { type: Type.STRING },
                  dueDate: { type: Type.STRING },
                  status: { type: Type.STRING },
                  source: { type: Type.STRING }
                }
              }
            },
            collabMessages: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                required: ['id', 'agentId', 'agentName', 'avatar', 'message', 'role', 'timestamp'],
                properties: {
                  id: { type: Type.STRING },
                  agentId: { type: Type.STRING },
                  agentName: { type: Type.STRING },
                  avatar: { type: Type.STRING },
                  message: { type: Type.STRING },
                  role: { type: Type.STRING },
                  timestamp: { type: Type.STRING }
                }
              }
            }
          }
        }
      }
    });

    const textOutput = response.text || '';
    const parsed = JSON.parse(textOutput);

    // Override or override rules based on hard bounds
    return {
      title: goalText,
      progress: safety.isBlocked ? 10 : safety.needsApproval ? 45 : (parsed.progress || 85),
      etaDays: safety.isBlocked ? 0 : (parsed.etaDays || 14),
      riskLevel: safety.isBlocked ? 'High' : safety.needsApproval ? 'Medium' : (parsed.riskLevel || 'Low'),
      estimatedImpact: parsed.estimatedImpact || `Calculated project margin impact: +12% projected sales factor`,
      agentsAssigned: safety.isBlocked ? ["ceo", "finance"] : (parsed.agentsAssigned || ["ceo", "marketing", "finance", "sales", "analyst"]),
      timeline: parsed.timeline || [],
      recommendedTasks: parsed.recommendedTasks || [],
      // Ensure messages disclosure complies with guidelines (AI must state it is an AI assistant)
      collabMessages: (parsed.collabMessages || []).map((msg: any) => {
        let text = msg.message;
        if (!text.includes("(AI Assistant)") && !text.includes("AI assistant")) {
          text = `(AI Assistant) ${text}`;
        }
        return { ...msg, message: text };
      }),
      safetyBlocked: safety.isBlocked,
      needsApproval: safety.needsApproval,
      approvalReason: safety.reason,
      mcpContext: mcpResults
    };

  } catch (error) {
    console.error('Gemini orchestration failed, falling back to simulation logic', error);
    return getLocalSimulatedOrchestration(goalText, mode, mcpResults);
  }
}
