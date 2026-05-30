import { AIAgent, AgentStatus, BusinessGoal, StrategyStep, ActivityLog, CollaborationMessage, ApprovalRequest, Customer, Integration } from './types';

export const INITIAL_AGENTS: AIAgent[] = [
  {
    id: "ceo",
    name: "Astra",
    role: "CEO & Chief Strategist Agent",
    status: AgentStatus.THINKING,
    avatar: "Brain",
    confidence: 96,
    currentTask: "Analyzing quarterly product margins and planning strategic Q3 monetization campaigns.",
    lastAction: "Assigned Marketing Agent to design high-margin summer bundles.",
    capabilities: ["Autonomous goal translation", "Strategic resource allocation", "Agent dispatch & coordination", "Crisis escalation rules"],
    permissions: {
      "Execute major budget shifts": false,
      "Hire/fire external contractor webhooks": true,
      "Define business memory guidelines": true
    },
    metrics: { efficiency: 98, tasksDone: 142, satisfaction: 96 },
    memory: [
      "Q1 product gross revenue grew by 18%.",
      "Customer segment optimization is priority for Q2.",
      "Enterprise leads respond best to expert consultation."
    ],
    decisionRules: [
      "If estimated campaign gross margin is below 65%, escalate immediately.",
      "Dispatch marketing tasks automatically after goal parsing."
    ],
    riskLevel: "Medium",
    actionHistory: [
      { action: "Analyzed business objectives and assigned marketing step.", timestamp: "1 hour ago" },
      { action: "Initiated multi-agent strategic alignment review.", timestamp: "Yesterday" }
    ]
  },
  {
    id: "sales",
    name: "Vektor",
    role: "Automated Sales & Negotiation Agent",
    status: AgentStatus.EXECUTING,
    avatar: "Handshake",
    confidence: 92,
    currentTask: "Negotiating wholesale pricing with 24 high-intent marketing qualified leads.",
    lastAction: "Sent custom checkout links with approved 10% discount to 14 warm CRM leads.",
    capabilities: ["Dynamic custom discount models", "Automatic follow-ups", "Contract parameter verification", "Cart abandonment recovery"],
    permissions: {
      "Apply discounts up to 10% automatically": true,
      "Apply discounts 11% to 15% (Requires Human Approval)": true,
      "Apply discounts > 15%": false
    },
    metrics: { efficiency: 94, tasksDone: 389, satisfaction: 92 },
    memory: [
      "Wholesale price thresholds have been restricted to Rp1.200.000.",
      "Michael Chen requested specialized API contract reviews.",
      "Customer Budi Santoso prefers WhatsApp replies over email follow-ups."
    ],
    decisionRules: [
      "If requested discount is <= 10%, approve automatically and generate custom checkout.",
      "If requested discount is between 11% and 15%, suspend and create Approval Request for Administrator.",
      "Reject and block any wholesale discounts exceeding 15% immediately."
    ],
    riskLevel: "High",
    actionHistory: [
      { action: "Dispatched customized follow-up links to warm CRM leads.", timestamp: "30 mins ago" },
      { action: "Polled cart abandonment logs for high-lead-score visitors.", timestamp: "3 hours ago" }
    ]
  },
  {
    id: "marketing",
    name: "Beacon",
    role: "Growth Campaign & Audience Agent",
    status: AgentStatus.PLANNING,
    avatar: "Megaphone",
    confidence: 89,
    currentTask: "Drafting copywriting drafts and configuring segments for Summer Bundle launch.",
    lastAction: "Analyzed audience response times; highest engagement detected at 7:00 PM UTC.",
    capabilities: ["Ad copywriting", "User segmentation", "Email newsletter formatting", "Viral loop analysis"],
    permissions: {
      "Publish live ad campaigns": false,
      "Send newsletter email to full list": true,
      "Modify landing page styling assets": true
    },
    metrics: { efficiency: 91, tasksDone: 271, satisfaction: 88 },
    memory: [
      "Summer discount bundles convert 14% higher when paired with coaching hooks.",
      "Highest engagement for email dispatches is detected around 7:00 PM UTC.",
      "Excluding inactive customers from newsletters boosts delivery reputation."
    ],
    decisionRules: [
      "Always request financial verification before broadcasting pricing packages.",
      "Verify that ad content contains zero high-pressure sales buzzwords."
    ],
    riskLevel: "Low",
    actionHistory: [
      { action: "Analyzed email campaign conversion metrics for newsletter distribution.", timestamp: "2 hours ago" },
      { action: "Optimized copywriting drafts for seasonal user onboarding.", timestamp: "Yesterday" }
    ]
  },
  {
    id: "support",
    name: "Solv",
    role: "Autonomous Customer Support Agent",
    status: AgentStatus.COMPLETED,
    avatar: "Headphones",
    confidence: 95,
    currentTask: "All active tickets resolved. Monitoring live chat widget for incoming custom inquiries.",
    lastAction: "Resolved ticket #4928 regarding Stripe API checkout webhook failures.",
    capabilities: ["Multilingual issue resolution", "FAQ training ingestion", "Refund processing verification", "Lead qualifying in chat"],
    permissions: {
      "Issue refund below Rp500K": true,
      "Issue refund above Rp500K": false,
      "Modify customer profile segment": true
    },
    metrics: { efficiency: 97, tasksDone: 1204, satisfaction: 98 },
    memory: [
      "Stripe webhook drops are responsible for 85% of recent onboarding alerts.",
      "Refund requests must match verified external merchant transaction IDs.",
      "Customers complain about billing setup interfaces on Android devices."
    ],
    decisionRules: [
      "If support ticket refund request is below Rp500.000, execute automatically via connected system.",
      "If refund exceeds Rp500.000, suspend ticket and request direct Humanapproval."
    ],
    riskLevel: "Low",
    actionHistory: [
      { action: "Resolved Stripe payment webhook ticket #4928 successfully.", timestamp: "Yesterday" },
      { action: "Ingested new troubleshooting docs into FAQs memory.", timestamp: "2 days ago" }
    ]
  },
  {
    id: "finance",
    name: "Ledger",
    role: "Autonomous Financial Operations Agent",
    status: AgentStatus.WAITING_APPROVAL,
    avatar: "Wallet",
    confidence: 98,
    currentTask: "Validating margin health of Proposed Bundle Campaign before final sign-off.",
    lastAction: "Completed bank fee reconciliation for Xendit credit card payouts.",
    capabilities: ["Margin margin protection guarding", "Automatic invoicing", "Cost allocation analysis", "Reconciliation logging"],
    permissions: {
      "Generate checkout invoices automatically": true,
      "Perform currency conversion transactions": true,
      "Approve margin drops above 15%": false
    },
    metrics: { efficiency: 99, tasksDone: 612, satisfaction: 99 },
    memory: [
      "Current workspace operates with cash reserves of Rp412.580.000.",
      "Stripe invoice dispatch rules are bound to standard local business taxation.",
      "Operational cost margins have a safety net ceiling at 65%."
    ],
    decisionRules: [
      "Margin threshold policy requires a minimum operating margin of 65%. Mark campaigns with lower margin as critical safety risk.",
      "If proposed budget request exceeds Rp10.000.000, flag for explicit administrator approval."
    ],
    riskLevel: "Medium",
    actionHistory: [
      { action: "Calculated margins for the proposed summer bundle campaign.", timestamp: "12 mins ago" },
      { action: "Reconciled standard invoice lists for corporate customers.", timestamp: "4 hours ago" }
    ]
  },
  {
    id: "analyst",
    name: "Kortex",
    role: "Revenue & Predictive Analytics Agent",
    status: AgentStatus.COMPLETED,
    avatar: "BarChart3",
    confidence: 94,
    currentTask: "Publishing predictive models for customer churn and cohort revenue growth.",
    lastAction: "Updated active cohort spreadsheets inside standard Google Workspace databases.",
    capabilities: ["SQL query planning", "SaaS cohort analysis", "Real-time KPI graphing", "Anomaly detection alerts"],
    permissions: {
      "Export data tables automatically": true,
      "Truncate archive database entries": false,
      "Publish internal executive updates": true
    },
    metrics: { efficiency: 96, tasksDone: 814, satisfaction: 94 },
    memory: [
      "Customer churn increases by 4% when API support response latency is > 200ms.",
      "Warm lead categories convert at a robust 22.4% rate over a 30-day window.",
      "Gross profit margins peaked at 89.2% on seasonal digital licenses."
    ],
    decisionRules: [
      "Deploy predictive modeling scripts when new campaign metadata is published.",
      "Highlight positive margin adjustments in executive status updates."
    ],
    riskLevel: "Low",
    actionHistory: [
      { action: "Updated KPI sheets on connected Google Drive accounts.", timestamp: "2 hours ago" },
      { action: "Rendered predictive pipeline maps for summer seasonal sales.", timestamp: "1 day ago" }
    ]
  }
];

export const INITIAL_INTEGRATIONS: Integration[] = [
  {
    id: "gmail",
    name: "Gmail & Workspace",
    category: "Communication",
    status: "connected",
    icon: "Mail",
    description: "Allows marketing and sales agents to send custom outbound campaigns and follow-up emails."
  },
  {
    id: "whatsapp",
    name: "WhatsApp Business API",
    category: "Communication",
    status: "connected",
    icon: "MessageSquareText",
    description: "Enables Support and Sales agents to resolve tickets and trigger checkout links over WhatsApp."
  },
  {
    id: "shopify",
    name: "Shopify Store Server",
    category: "E-Commerce",
    status: "connected",
    icon: "ShoppingBag",
    description: "Reads products, updates stock, and tracks live carts for abandoned checkout workflows."
  },
  {
    id: "stripe",
    name: "Stripe Payment Gateway",
    category: "Payment",
    status: "connected",
    icon: "CreditCard",
    description: "Fires webhooks for completed payments and automates discount coupon validation."
  },
  {
    id: "google-sheets",
    name: "Google Sheets DB",
    category: "Database",
    status: "connected",
    icon: "Database",
    description: "Feeds lead logs and financial lists automatically to corporate executive spreadsheets."
  },
  {
    id: "slack",
    name: "Slack Connect Channel",
    category: "Communication",
    status: "disconnected",
    icon: "Slack",
    description: "Send live operational updates and human approval cards straight to your corporate workspace."
  },
  {
    id: "midtrans",
    name: "Midtrans Payment Indonesia",
    category: "Payment",
    status: "disconnected",
    icon: "WalletCards",
    description: "Indonesian payment gateway integration for automating local Virtual Account payouts."
  }
];

export const INITIAL_GOAL: BusinessGoal = {
  id: "g1",
  title: "Increase monthly revenue by 30% through seasonal bundles and high-intent customer follow-ups",
  status: "active",
  progress: 62,
  etaDays: 18,
  riskLevel: "Medium",
  estimatedImpact: "+Rp12.000.000 (Targeting 25-30% growth)",
  agentsAssigned: ["ceo", "sales", "marketing", "finance"],
  createdAt: "2026-05-12T08:00:00Z"
};

export const INITIAL_STRATEGY: StrategyStep[] = [
  {
    id: "s1",
    phase: 1,
    title: "SaaS Product High-Margin Identification",
    description: "Astra (CEO) instructions: Analyze all products in Shopify or Stripe. Kortex (Analyst) successfully marked 'Premium SaaS License' as the highest margin asset (92%).",
    status: "completed",
    assignedAgentId: "analyst"
  },
  {
    id: "s2",
    phase: 1,
    title: "Design Custom Summer Incentive Bundle",
    description: "Beacon (Marketing) proposal: Pair Premium License with 1-on-1 expert coaching for a unified discount price of Rp1.490.000 (standard value Rp2.100.000).",
    status: "completed",
    assignedAgentId: "marketing"
  },
  {
    id: "s3",
    phase: 2,
    title: "Financial Margin Validation & Review",
    description: "Ledger (Finance) calculations: Confirm target margin remains at 74%, well within the safe parameter rules (minimum 65%). Requesting final Human Approval to launch.",
    status: "waiting_approval",
    assignedAgentId: "finance"
  },
  {
    id: "s4",
    phase: 2,
    title: "Launch Segmented Summer Newsletter Campaign",
    description: "Automatically dispatch custom summer bundles with personalized subject lines to 4,500 qualified leads.",
    status: "pending",
    assignedAgentId: "marketing"
  },
  {
    id: "s5",
    phase: 3,
    title: "Personalized Checkout Links & WhatsApp Follow-ups",
    description: "Vektor (Sales): Track all checkout links opened. Initiate 1-on-1 secure negotiations with high-intent dropouts, offering up to 10% extra incentive if needed.",
    status: "pending",
    assignedAgentId: "sales"
  }
];

export const INITIAL_APPROVAL_REQUESTS: ApprovalRequest[] = [
  {
    id: "ap1",
    title: "Approve Bundle Campaign Launch & Discount Structure",
    description: "Beacon (Marketing) and Ledger (Finance) want to broadcast the Summer Bundle Campaign. Customers receive a 29% package discount (Rp1.490.000 down from Rp2.100.000 value). Safe margin checked.",
    agentId: "finance",
    risk: "Medium",
    impact: "+Rp12.000.000 estimated sales",
    marginStatus: "Safe (Proposed Margin 74%, Policy Limit >65%)",
    status: "pending",
    createdAt: "2026-05-30T14:15:00Z"
  }
];

export const INITIAL_ACTIVITY_LOGS: ActivityLog[] = [
  {
    id: "log1",
    timestamp: "10 mins ago",
    agentId: "ceo",
    agentName: "Astra (CEO)",
    action: "Assigned step s3 (Financial Margin Validation) to Ledger (Finance).",
    type: "info"
  },
  {
    id: "log2",
    timestamp: "8 mins ago",
    agentId: "finance",
    agentName: "Ledger (Finance)",
    action: "Margin inspection completed. Verified Summer Bundle is optimized with high efficiency.",
    type: "success"
  },
  {
    id: "log3",
    timestamp: "5 mins ago",
    agentId: "finance",
    agentName: "Ledger (Finance)",
    action: "Suspended pipeline execution: Summer Campaign requires explicit human authorization.",
    type: "approval"
  },
  {
    id: "log4",
    timestamp: "2 mins ago",
    agentId: "sales",
    agentName: "Vektor (Sales)",
    action: "Monitoring 128 active checkout carts. Lead interest factor average at 84%.",
    type: "info"
  }
];

export const INITIAL_CUSTOMERS: Customer[] = [
  {
    id: "c1",
    name: "Budi Santoso",
    email: "budi.santoso@globalindo.co.id",
    segment: "Warm Lead",
    lastInteraction: "Today, 14:22 via Live Chat",
    leadScore: 94,
    assignedAgent: "Vektor (Sales)",
    status: "Discussing Summer Bundle discount rules"
  },
  {
    id: "c2",
    name: "Rina Wijaya",
    email: "rina.w@creativeagency.com",
    segment: "Warm Lead",
    lastInteraction: "Yesterday, 18:30 via WhatsApp",
    leadScore: 88,
    assignedAgent: "Vektor (Sales)",
    status: "Cart Abandoned: Summer Bundle Premium"
  },
  {
    id: "c3",
    name: "Michael Chen",
    email: "m.chen@techaustralia.com.au",
    segment: "Enterprise",
    lastInteraction: "May 28, 2026",
    leadScore: 98,
    assignedAgent: "Astra (CEO)",
    status: "Awaiting wholesale contract webhook approval"
  },
  {
    id: "c4",
    name: "Siti Rahma",
    email: "siti.rahma@shoppe.co.id",
    segment: "Loyal Customer",
    lastInteraction: "Today, 16:10 via Live Support",
    leadScore: 72,
    assignedAgent: "Solv (Support)",
    status: "Completed support ticket: payment method update"
  },
  {
    id: "c5",
    name: "Andreas Sitorus",
    email: "andreas@infra-jkt.id",
    segment: "Inactive",
    lastInteraction: "April 14, 2026",
    leadScore: 35,
    assignedAgent: "Beacon (Marketing)",
    status: "Targeted with discount reactivation segment"
  }
];

export const PREBAKED_COLLABORATION: CollaborationMessage[] = [
  {
    id: "m1",
    agentId: "ceo",
    agentName: "Astra",
    avatar: "Brain",
    role: "CEO & Chief Strategist",
    message: "Integrations checks are green. To hit our target of 30% monthly revenue growth, we need to focus on our high-margin services immediately.",
    timestamp: "5 mins ago"
  },
  {
    id: "m2",
    agentId: "marketing",
    agentName: "Beacon",
    avatar: "Megaphone",
    role: "Growth Campaign",
    message: "I've drafted a special Summer Bundle combining our core SaaS premium license with personal coaching hooks. High appeal context, estimated conversion is 4.8%.",
    timestamp: "4 mins ago"
  },
  {
    id: "m3",
    agentId: "finance",
    agentName: "Ledger",
    avatar: "Wallet",
    role: "Autonomous Finance",
    message: "Calculated margin: Standard cost basis is Rp320.000, bundle price proposal of Rp1.490.000. Under current policy limits (>65%), this leaves a healthy margin profile of 74%.",
    timestamp: "3 mins ago"
  },
  {
    id: "m4",
    agentId: "sales",
    agentName: "Vektor",
    avatar: "Handshake",
    role: "Automated Sales Manager",
    message: "Perfect! I've automatically isolated 128 high-intent warm customers and abandoned checkouts. I stand ready with customized follow-up negotiations once approved.",
    timestamp: "2 mins ago"
  },
  {
    id: "m5",
    agentId: "ceo",
    agentName: "Astra",
    avatar: "Brain",
    role: "CEO & Chief Strategist",
    message: "Approved team proposal. Ledger, trigger the final security human-in-the-loop approval mechanism. Everyone prepare to launch assets synchronously.",
    timestamp: "1 min ago"
  }
];
