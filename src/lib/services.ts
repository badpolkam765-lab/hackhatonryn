import { supabase, isSupabaseConfigured, getWorkspaceContext } from './supabase';
import {
  AIAgent,
  BusinessGoal,
  StrategyStep,
  ActivityLog,
  CollaborationMessage,
  ApprovalRequest,
  Customer,
  Integration,
  AgentStatus
} from '../types';
import { Task } from '../components/TasksPage';
import { Deal } from '../components/SalesPage';
import { Campaign } from '../components/MarketingPage';
import { Invoice } from '../components/FinancePage';

// Standard fallback load helper
function getLocalFallback<T>(key: string, initialData: T): T {
  try {
    const saved = localStorage.getItem(key);
    return saved ? JSON.parse(saved) : initialData;
  } catch (error) {
    return initialData;
  }
}

// Standard fallback save helper
function saveLocalFallback<T>(key: string, data: T): void {
  try {
    localStorage.setItem(key, JSON.stringify(data));
  } catch (error) {
    console.error(`Local Storage Write Failure for ${key}:`, error);
  }
}

/**
 * 1. Agents Database Service
 */
export const agentsService = {
  async getAll(fallbackData: AIAgent[]): Promise<AIAgent[]> {
    if (!isSupabaseConfigured || !supabase) {
      return getLocalFallback<AIAgent[]>('operator_agents', fallbackData);
    }
    try {
      const { data, error } = await supabase
        .from('agents')
        .select('*')
        .order('id', { ascending: true });
      if (error) throw error;
      if (!data || data.length === 0) return fallbackData;
      
      // Map database snake_case or raw structure back to type
      return data.map((item: any) => ({
        id: item.id,
        name: item.name,
        role: item.role,
        status: item.status as AgentStatus,
        avatar: item.avatar,
        confidence: item.confidence,
        currentTask: item.current_task,
        lastAction: item.last_action,
        capabilities: item.action_history ? [] : [], // structural components, from fallback
        permissions: {},
        metrics: { efficiency: 95, tasksDone: item.confidence * 4, satisfaction: 94 },
        memory: [],
        decisionRules: [],
        riskLevel: 'Low',
        actionHistory: item.action_history || []
      }));
    } catch (e) {
      console.warn('Supabase fetched failed for agents, fall backing to LocalStorage', e);
      return getLocalFallback<AIAgent[]>('operator_agents', fallbackData);
    }
  },

  async saveAll(agents: AIAgent[]): Promise<void> {
    saveLocalFallback('operator_agents', agents);
    if (!isSupabaseConfigured || !supabase) return;
    try {
      const workspaceContext = getWorkspaceContext();
      const rows = agents.map(a => ({
        id: a.id,
        user_id: workspaceContext.user_id,
        workspace_id: workspaceContext.workspace_id,
        name: a.name,
        role: a.role,
        avatar: a.avatar,
        status: a.status,
        current_task: a.currentTask,
        last_action: a.lastAction,
        confidence: a.confidence,
        action_history: a.actionHistory
      }));
      const { error } = await supabase.from('agents').upsert(rows);
      if (error) throw error;
    } catch (e) {
      console.error('Supabase write failed for agents', e);
    }
  }
};

/**
 * 2. Backlog Tasks Service
 */
export const tasksService = {
  async getAll(fallbackData: Task[]): Promise<Task[]> {
    if (!isSupabaseConfigured || !supabase) {
      return getLocalFallback<Task[]>('operator_tasks', fallbackData);
    }
    try {
      const { data, error } = await supabase.from('tasks').select('*');
      if (error) throw error;
      if (!data || data.length === 0) return fallbackData;
      return data.map((item: any) => ({
        id: item.id,
        title: item.title,
        agentId: item.agent_id,
        agentName: item.agent_name,
        priority: item.priority as any,
        dueDate: item.due_date,
        status: item.status as any,
        source: item.source
      }));
    } catch (e) {
      return getLocalFallback<Task[]>('operator_tasks', fallbackData);
    }
  },

  async saveAll(tasks: Task[]): Promise<void> {
    saveLocalFallback('operator_tasks', tasks);
    if (!isSupabaseConfigured || !supabase) return;
    try {
      const context = getWorkspaceContext();
      const rows = tasks.map(t => ({
        id: t.id,
        user_id: context.user_id,
        workspace_id: context.workspace_id,
        title: t.title,
        agent_id: t.agentId,
        agent_name: t.agentName,
        priority: t.priority,
        due_date: t.dueDate,
        status: t.status,
        source: t.source
      }));
      await supabase.from('tasks').upsert(rows);
    } catch (e) {
      console.error('Supabase tasks upsert failed', e);
    }
  }
};

/**
 * 3. Customers CRM Database Service
 */
export const customersService = {
  async getAll(fallbackData: Customer[]): Promise<Customer[]> {
    if (!isSupabaseConfigured || !supabase) {
      return getLocalFallback<Customer[]>('operator_customers', fallbackData);
    }
    try {
      const { data, error } = await supabase.from('customers').select('*');
      if (error) throw error;
      if (!data || data.length === 0) return fallbackData;
      return data.map((item: any) => ({
        id: item.id,
        name: item.name,
        email: item.email || '',
        segment: (item.status === 'Lead' ? 'Warm Lead' : item.status === 'Paying' ? 'Enterprise' : 'Loyal Customer') as any,
        lastInteraction: 'Just Now',
        leadScore: item.value || 95,
        assignedAgent: 'Vektor (Sales)',
        status: item.status
      }));
    } catch (e) {
      return getLocalFallback<Customer[]>('operator_customers', fallbackData);
    }
  },

  async saveAll(customers: Customer[]): Promise<void> {
    saveLocalFallback('operator_customers', customers);
    if (!isSupabaseConfigured || !supabase) return;
    try {
      const context = getWorkspaceContext();
      const rows = customers.map(c => ({
        id: c.id,
        user_id: context.user_id,
        workspace_id: context.workspace_id,
        name: c.name,
        company: 'Default Corp',
        email: c.email,
        status: c.status,
        value: c.leadScore,
        source: 'CRM Integration'
      }));
      await supabase.from('customers').upsert(rows);
    } catch (e) {
      console.error('Supabase customers write failed', e);
    }
  }
};

/**
 * 4. Sales Deals Database Service
 */
export const dealsService = {
  async getAll(fallbackData: Deal[]): Promise<Deal[]> {
    if (!isSupabaseConfigured || !supabase) {
      return getLocalFallback<Deal[]>('operator_deals', fallbackData);
    }
    try {
      const { data, error } = await supabase.from('deals').select('*');
      if (error) throw error;
      if (!data || data.length === 0) return fallbackData;
      return data.map((item: any) => ({
        id: item.id,
        name: item.name,
        company: item.company,
        value: Number(item.value),
        probability: item.probability,
        status: item.status,
        assignedAgent: item.assigned_agent,
        nextAction: item.next_action,
        expectedClose: item.expected_close
      }));
    } catch (e) {
      return getLocalFallback<Deal[]>('operator_deals', fallbackData);
    }
  },

  async saveAll(deals: Deal[]): Promise<void> {
    saveLocalFallback('operator_deals', deals);
    if (!isSupabaseConfigured || !supabase) return;
    try {
      const context = getWorkspaceContext();
      const rows = deals.map(d => ({
        id: d.id,
        user_id: context.user_id,
        workspace_id: context.workspace_id,
        name: d.name,
        company: d.company,
        value: d.value,
        probability: d.probability,
        status: d.status,
        assigned_agent: d.assignedAgent,
        next_action: d.nextAction,
        expected_close: d.expectedClose
      }));
      await supabase.from('deals').upsert(rows);
    } catch (e) {
      console.error('Supabase deals save failed', e);
    }
  }
};

/**
 * 5. Marketing Campaigns Service
 */
export const campaignsService = {
  async getAll(fallbackData: Campaign[]): Promise<Campaign[]> {
    if (!isSupabaseConfigured || !supabase) {
      return getLocalFallback<Campaign[]>('operator_campaigns', fallbackData);
    }
    try {
      const { data, error } = await supabase.from('campaigns').select('*');
      if (error) throw error;
      if (!data || data.length === 0) return fallbackData;
      return data.map((item: any) => ({
        id: item.id,
        name: item.name,
        channel: item.channel,
        budget: Number(item.budget),
        conversions: Number(item.conversions),
        revenue: Number(item.revenue),
        status: item.status,
        launchedDaysAgo: item.launched_days_ago
      }));
    } catch (e) {
      return getLocalFallback<Campaign[]>('operator_campaigns', fallbackData);
    }
  },

  async saveAll(campaigns: Campaign[]): Promise<void> {
    saveLocalFallback('operator_campaigns', campaigns);
    if (!isSupabaseConfigured || !supabase) return;
    try {
      const context = getWorkspaceContext();
      const rows = campaigns.map(c => ({
        id: c.id,
        user_id: context.user_id,
        workspace_id: context.workspace_id,
        name: c.name,
        channel: c.channel,
        budget: c.budget,
        conversions: c.conversions,
        revenue: c.revenue,
        status: c.status,
        launched_days_ago: c.launchedDaysAgo
      }));
      await supabase.from('campaigns').upsert(rows);
    } catch (e) {
      console.error('Supabase campaigns write error', e);
    }
  }
};

/**
 * 6. Financial Invoice Services
 */
export const financeService = {
  async getAllInvoices(fallbackData: Invoice[]): Promise<Invoice[]> {
    if (!isSupabaseConfigured || !supabase) {
      return getLocalFallback<Invoice[]>('operator_invoices', fallbackData);
    }
    try {
      const { data, error } = await supabase.from('invoices').select('*');
      if (error) throw error;
      if (!data || data.length === 0) return fallbackData;
      return data.map((item: any) => ({
        id: item.id,
        clientName: item.client_name,
        amount: Number(item.amount),
        issuedDate: item.issued_date,
        status: item.status
      }));
    } catch (e) {
      return getLocalFallback<Invoice[]>('operator_invoices', fallbackData);
    }
  },

  async saveAllInvoices(invoices: Invoice[]): Promise<void> {
    saveLocalFallback('operator_invoices', invoices);
    if (!isSupabaseConfigured || !supabase) return;
    try {
      const context = getWorkspaceContext();
      const rows = invoices.map(i => ({
        id: i.id,
        user_id: context.user_id,
        workspace_id: context.workspace_id,
        client_name: i.clientName,
        amount: i.amount,
        issued_date: i.issuedDate,
        status: i.status
      }));
      await supabase.from('invoices').upsert(rows);
    } catch (e) {
      console.error('Supabase invoices write error', e);
    }
  }
};

/**
 * 7. Security Approvals Service
 */
export const approvalsService = {
  async getAll(fallbackData: ApprovalRequest[]): Promise<ApprovalRequest[]> {
    if (!isSupabaseConfigured || !supabase) {
      return getLocalFallback<ApprovalRequest[]>('operator_approvals', fallbackData);
    }
    try {
      const { data, error } = await supabase.from('approvals').select('*');
      if (error) throw error;
      if (!data || data.length === 0) return fallbackData;
      return data.map((item: any) => ({
        id: item.id,
        title: item.title,
        description: item.description,
        agentId: item.agent_id || 'finance',
        risk: item.risk as any,
        impact: item.impact || '',
        marginStatus: item.margin_status || '',
        status: item.status as any,
        createdAt: item.created_at
      }));
    } catch (e) {
      return getLocalFallback<ApprovalRequest[]>('operator_approvals', fallbackData);
    }
  },

  async saveAll(approvals: ApprovalRequest[]): Promise<void> {
    saveLocalFallback('operator_approvals', approvals);
    if (!isSupabaseConfigured || !supabase) return;
    try {
      const context = getWorkspaceContext();
      const rows = approvals.map(a => ({
        id: a.id,
        user_id: context.user_id,
        workspace_id: context.workspace_id,
        title: a.title,
        description: a.description,
        agent_id: a.agentId,
        risk: a.risk,
        impact: a.impact,
        margin_status: a.marginStatus,
        status: a.status,
        created_at: a.createdAt
      }));
      await supabase.from('approvals').upsert(rows);
    } catch (e) {
      console.error('Supabase approvals write error', e);
    }
  }
};

/**
 * 8. Notification & System Alerts Service
 */
export const notificationsService = {
  async getAll(fallbackData: string[]): Promise<string[]> {
    if (!isSupabaseConfigured || !supabase) {
      return getLocalFallback<string[]>('operator_notifications', fallbackData);
    }
    try {
      const { data, error } = await supabase.from('notifications').select('*');
      if (error) throw error;
      if (!data || data.length === 0) return fallbackData;
      return data.map((item: any) => item.message);
    } catch (e) {
      return getLocalFallback<string[]>('operator_notifications', fallbackData);
    }
  },

  async saveAll(notifications: string[]): Promise<void> {
    saveLocalFallback('operator_notifications', notifications);
    if (!isSupabaseConfigured || !supabase) return;
    try {
      const context = getWorkspaceContext();
      const rows = notifications.map((msg, index) => ({
        id: `notif_${Date.now()}_${index}`,
        user_id: context.user_id,
        workspace_id: context.workspace_id,
        message: msg,
        is_read: false
      }));
      await supabase.from('notifications').upsert(rows);
    } catch (e) {
      console.error('Supabase notifications write error', e);
    }
  }
};

/**
 * 9. Goals Business Engine Service
 */
export const goalsService = {
  async getActive(fallbackData: BusinessGoal): Promise<BusinessGoal> {
    if (!isSupabaseConfigured || !supabase) {
      return getLocalFallback<BusinessGoal>('operator_active_goal', fallbackData);
    }
    try {
      const { data, error } = await supabase
        .from('business_goals')
        .select('*')
        .eq('status', 'active')
        .limit(1);
      if (error) throw error;
      if (!data || data.length === 0) return fallbackData;
      const g = data[0];
      return {
        id: g.id,
        title: g.title,
        status: g.status as any,
        progress: g.progress,
        etaDays: g.eta_days,
        riskLevel: g.risk_level as any,
        estimatedImpact: g.estimated_impact,
        agentsAssigned: g.agents_assigned || [],
        createdAt: g.created_at
      };
    } catch (e) {
      return getLocalFallback<BusinessGoal>('operator_active_goal', fallbackData);
    }
  },

  async saveActive(goal: BusinessGoal): Promise<void> {
    saveLocalFallback('operator_active_goal', goal);
    if (!isSupabaseConfigured || !supabase) return;
    try {
      const context = getWorkspaceContext();
      const row = {
        id: goal.id,
        user_id: context.user_id,
        workspace_id: context.workspace_id,
        title: goal.title,
        status: goal.status,
        progress: goal.progress,
        eta_days: goal.etaDays,
        risk_level: goal.riskLevel,
        estimated_impact: goal.estimatedImpact,
        agents_assigned: goal.agentsAssigned
      };
      await supabase.from('business_goals').upsert([row]);
    } catch (e) {
      console.error('Supabase active goal write error', e);
    }
  }
};

/**
 * 10. Audit Activity Logs Service
 */
export const activityLogsService = {
  async getAll(fallbackData: ActivityLog[]): Promise<ActivityLog[]> {
    if (!isSupabaseConfigured || !supabase) {
      return getLocalFallback<ActivityLog[]>('operator_logs', fallbackData);
    }
    try {
      const { data, error } = await supabase.from('activity_logs').select('*');
      if (error) throw error;
      if (!data || data.length === 0) return fallbackData;
      return data.map((item: any) => ({
        id: item.id,
        timestamp: item.created_at,
        agentId: item.agent_id || 'system',
        agentName: item.agent_name || 'System',
        action: item.message,
        type: item.type as any
      }));
    } catch (e) {
      return getLocalFallback<ActivityLog[]>('operator_logs', fallbackData);
    }
  },

  async saveAll(logs: ActivityLog[]): Promise<void> {
    saveLocalFallback('operator_logs', logs);
    if (!isSupabaseConfigured || !supabase) return;
    try {
      const context = getWorkspaceContext();
      const rows = logs.map(l => ({
        id: l.id,
        user_id: context.user_id,
        workspace_id: context.workspace_id,
        agent_id: l.agentId,
        agent_name: l.agentName,
        message: l.action,
        type: l.type,
        created_at: l.timestamp
      }));
      await supabase.from('activity_logs').upsert(rows);
    } catch (e) {
      console.error('Supabase activity logs error', e);
    }
  }
};

/**
 * 11. Knowledge Rules Service
 */
export const knowledgeService = {
  async getAll(fallbackData: any[]): Promise<any[]> {
    if (!isSupabaseConfigured || !supabase) {
      return getLocalFallback<any[]>('operator_knowledge_rules', fallbackData);
    }
    try {
      const { data, error } = await supabase.from('knowledge_rules').select('*');
      if (error) throw error;
      if (!data || data.length === 0) return fallbackData;
      return data.map((item: any) => ({
        id: item.id,
        title: item.title,
        category: item.category,
        rule: item.rule,
        enabled: item.enabled
      }));
    } catch (e) {
      return getLocalFallback<any[]>('operator_knowledge_rules', fallbackData);
    }
  },

  async saveAll(rules: any[]): Promise<void> {
    saveLocalFallback('operator_knowledge_rules', rules);
    if (!isSupabaseConfigured || !supabase) return;
    try {
      const context = getWorkspaceContext();
      const rows = rules.map(r => ({
        id: r.id,
        user_id: context.user_id,
        workspace_id: context.workspace_id,
        title: r.title,
        category: r.category,
        rule: r.rule,
        enabled: r.enabled
      }));
      await supabase.from('knowledge_rules').upsert(rows);
    } catch (e) {
      console.error('Supabase knowledge rules error', e);
    }
  }
};

/**
 * 12. Integrations Configuration Service
 */
export const integrationsService = {
  async getAll(fallbackData: Integration[]): Promise<Integration[]> {
    if (!isSupabaseConfigured || !supabase) {
      return getLocalFallback<Integration[]>('operator_integrations', fallbackData);
    }
    try {
      const { data, error } = await supabase.from('integrations').select('*');
      if (error) throw error;
      if (!data || data.length === 0) return fallbackData;
      return data.map((item: any) => ({
        id: item.id,
        name: item.name,
        category: (item.id === 'gmail' ? 'Communication' : item.id === 'stripe' ? 'Payment' : 'Cloud') as any,
        status: item.connected ? 'connected' : 'disconnected',
        icon: item.id === 'gmail' ? 'Mail' : item.id === 'sheets' ? 'FileSpreadsheet' : item.id === 'stripe' ? 'CreditCard' : 'Zap',
        description: item.scope || ''
      }));
    } catch (e) {
      return getLocalFallback<Integration[]>('operator_integrations', fallbackData);
    }
  },

  async saveAll(integrations: Integration[]): Promise<void> {
    saveLocalFallback('operator_integrations', integrations);
    if (!isSupabaseConfigured || !supabase) return;
    try {
      const context = getWorkspaceContext();
      const rows = integrations.map(i => ({
        id: i.id,
        user_id: context.user_id,
        workspace_id: context.workspace_id,
        name: i.name,
        connected: i.status === 'connected',
        api_key_configured: true,
        scope: i.description
      }));
      await supabase.from('integrations').upsert(rows);
    } catch (e) {
      console.error('Supabase integrations error', e);
    }
  }
};

/**
 * 13. System Settings Engine Service
 */
export const settingsService = {
  async getSettings(fallbackData: any): Promise<any> {
    if (!isSupabaseConfigured || !supabase) {
      return getLocalFallback<any>('operator_settings', fallbackData);
    }
    try {
      const { data, error } = await supabase
        .from('settings')
        .select('*');
      if (error) throw error;
      if (!data || data.length === 0) return fallbackData;
      const settingsMap: any = {};
      data.forEach((row: any) => {
        settingsMap[row.config_key] = row.config_val;
      });
      return settingsMap;
    } catch (e) {
      return getLocalFallback<any>('operator_settings', fallbackData);
    }
  },

  async saveSetting(key: string, value: any): Promise<void> {
    const settings = getLocalFallback<any>('operator_settings', {});
    settings[key] = value;
    saveLocalFallback('operator_settings', settings);

    if (!isSupabaseConfigured || !supabase) return;
    try {
      const context = getWorkspaceContext();
      const row = {
        id: `set_${key}`,
        user_id: context.user_id,
        workspace_id: context.workspace_id,
        config_key: key,
        config_val: value
      };
      await supabase.from('settings').upsert([row]);
    } catch (e) {
      console.error('Supabase settings save error', e);
    }
  }
};

/**
 * 14. Action Timeline Helper Service
 */
export const timelineService = {
  async getTimeline(fallbackData: StrategyStep[]): Promise<StrategyStep[]> {
    if (!isSupabaseConfigured || !supabase) {
      return getLocalFallback<StrategyStep[]>('operator_active_strategy', fallbackData);
    }
    try {
      const { data, error } = await supabase.from('execution_timelines').select('*');
      if (error) throw error;
      if (!data || data.length === 0) return fallbackData;
      return data.map((item: any) => ({
        id: item.id,
        phase: item.phase,
        title: item.title,
        description: item.description,
        status: item.status as any,
        assignedAgentId: item.assigned_agent_id || 'ceo'
      }));
    } catch (e) {
      return getLocalFallback<StrategyStep[]>('operator_active_strategy', fallbackData);
    }
  },

  async saveTimeline(timeline: StrategyStep[]): Promise<void> {
    saveLocalFallback('operator_active_strategy', timeline);
    if (!isSupabaseConfigured || !supabase) return;
    try {
      const context = getWorkspaceContext();
      const rows = timeline.map(s => ({
        id: s.id,
        user_id: context.user_id,
        workspace_id: context.workspace_id,
        phase: s.phase,
        title: s.title,
        description: s.description,
        status: s.status,
        assigned_agent_id: s.assignedAgentId
      }));
      await supabase.from('execution_timelines').upsert(rows);
    } catch (e) {
      console.error('Supabase timeline save error', e);
    }
  }
};

/**
 * 15. Analytics / KPI Events Database Service
 */
export const analyticsService = {
  async getMetrics(fallbackData: any): Promise<any> {
    return getLocalFallback<any>('operator_analytics', fallbackData);
  },

  async saveMetrics(metrics: any): Promise<void> {
    saveLocalFallback('operator_analytics', metrics);
    if (!isSupabaseConfigured || !supabase) return;
    try {
      const context = getWorkspaceContext();
      const row = {
        workspace_id: context.workspace_id,
        user_id: context.user_id,
        revenue_total: metrics.revenue || 412580000,
        new_customers: metrics.newCustomers || 1245,
        active_leads: metrics.activeLeads || 128,
        tasks_completed: metrics.tasksCompleted || 128,
        agent_efficiency: metrics.agentEfficiency || 96
      };
      await supabase.from('analytics_events').insert([row]);
    } catch (e) {
      console.error('Supabase metrics insert failed', e);
    }
  }
};
