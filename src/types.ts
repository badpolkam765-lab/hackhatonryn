export enum AgentStatus {
  THINKING = "THINKING",
  PLANNING = "PLANNING",
  EXECUTING = "EXECUTING",
  WAITING_APPROVAL = "WAITING_APPROVAL",
  ESCALATED = "ESCALATED",
  COMPLETED = "COMPLETED"
}

export interface AIAgent {
  id: string;
  name: string;
  role: string;
  status: AgentStatus;
  avatar: string;
  confidence: number;
  currentTask: string;
  lastAction: string;
  capabilities: string[];
  permissions: {
    [key: string]: boolean;
  };
  metrics: {
    efficiency: number;
    tasksDone: number;
    satisfaction: number;
  };
  memory: string[];
  decisionRules: string[];
  riskLevel: 'Low' | 'Medium' | 'High';
  actionHistory: Array<{ action: string; timestamp: string }>;
}

export interface BusinessGoal {
  id: string;
  title: string;
  status: 'active' | 'completed' | 'queued';
  progress: number;
  etaDays: number;
  riskLevel: 'Low' | 'Medium' | 'High';
  estimatedImpact: string;
  agentsAssigned: string[];
  createdAt: string;
}

export interface StrategyStep {
  id: string;
  phase: number;
  title: string;
  description: string;
  status: 'pending' | 'active' | 'completed' | 'waiting_approval';
  assignedAgentId: string;
}

export interface ActivityLog {
  id: string;
  timestamp: string;
  agentId: string;
  agentName: string;
  action: string;
  type: 'info' | 'success' | 'warning' | 'error' | 'approval';
}

export interface CollaborationMessage {
  id: string;
  agentId: string;
  agentName: string;
  avatar: string;
  message: string;
  timestamp: string;
  role: string;
}

export interface ApprovalRequest {
  id: string;
  title: string;
  description: string;
  agentId: string;
  risk: 'Low' | 'Medium' | 'High';
  impact: string;
  marginStatus: string;
  status: 'pending' | 'approved' | 'rejected';
  createdAt: string;
}

export interface Customer {
  id: string;
  name: string;
  email: string;
  segment: 'Warm Lead' | 'Enterprise' | 'Loyal Customer' | 'Inactive';
  lastInteraction: string;
  leadScore: number;
  assignedAgent: string;
  status: string;
}

export interface Integration {
  id: string;
  name: string;
  category: 'Communication' | 'E-Commerce' | 'Payment' | 'Database' | 'Cloud';
  status: 'connected' | 'disconnected';
  icon: string;
  description: string;
}

export interface FinancialMetric {
  revenue: number;
  newCustomers: number;
  activeLeads: number;
  tasksCompleted: number;
  agentEfficiency: number;
  pendingApprovals: number;
}
