import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Brain,
  Handshake,
  Megaphone,
  Headphones,
  Wallet,
  BarChart3,
  Bot,
  Sparkles,
  Lock,
  CheckCircle2,
  Menu,
  X,
  Database,
  Plug,
  TrendingUp,
  Users,
  Sliders,
  FileText,
  Bell,
  ArrowRight,
  ShieldCheck,
  LogOut,
  Command,
  Info,
  HelpCircle,
  Settings,
  Grid,
  CheckSquare,
  Search,
  Zap,
  Plus
} from 'lucide-react';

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
} from './types';

import {
  agentsService,
  tasksService,
  customersService,
  dealsService,
  campaignsService,
  financeService,
  approvalsService,
  activityLogsService,
  goalsService,
  integrationsService,
  timelineService,
  analyticsService
} from './lib/services';
import { orchestrateGoal } from './lib/ai/agentOrchestrator';
import { sandboxRegistry } from './lib/integrations/sandboxAdapters';
import { isSupabaseConfigured } from './lib/supabase';

import {
  INITIAL_AGENTS,
  INITIAL_INTEGRATIONS,
  INITIAL_GOAL,
  INITIAL_STRATEGY,
  INITIAL_APPROVAL_REQUESTS,
  INITIAL_ACTIVITY_LOGS,
  INITIAL_CUSTOMERS,
  PREBAKED_COLLABORATION
} from './data';

// Component Views
import LandingPage from './components/LandingPage';
import DashboardOverview from './components/DashboardOverview';
import AutopilotCenter from './components/AutopilotCenter';
import AIAgentCard from './components/AIAgentCard';
import AgentCollab from './components/AgentCollab';
import ApprovalCenter from './components/ApprovalCenter';
import AnalyticsPage from './components/AnalyticsPage';
import RulesMemory from './components/RulesMemory';
import IntegrationsPage from './components/IntegrationsPage';
import CustomersCRM from './components/CustomersCRM';

// New Subpages
import TasksPage, { Task } from './components/TasksPage';
import SalesPage, { Deal } from './components/SalesPage';
import MarketingPage, { Campaign } from './components/MarketingPage';
import FinancePage, { Invoice } from './components/FinancePage';
import SettingsPage from './components/SettingsPage';

export default function App() {
  // Navigation State
  const [viewMode, setViewMode] = useState<'landing' | 'workspace'>('landing');
  const [activeTab, setActiveTab] = useState<string>('overview');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Global search input for Top Bar
  const [globalSearchTerm, setGlobalSearchTerm] = useState("");

  // Toast micro-notification popup
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // New Task form inputs
  const [isNewTaskModalOpen, setIsNewTaskModalOpen] = useState(false);
  const [modalTaskTitle, setModalTaskTitle] = useState("");
  const [modalTaskAgent, setModalTaskAgent] = useState("ceo");
  const [modalTaskPriority, setModalTaskPriority] = useState<"High" | "Medium" | "Low">("Medium");
  const [modalTaskDueDate, setModalTaskDueDate] = useState("Today");

  // Core Orchestration State
  const [agents, setAgents] = useState<AIAgent[]>(() => {
    const saved = localStorage.getItem("operator_agents");
    return saved ? JSON.parse(saved) : INITIAL_AGENTS;
  });
  const [activeGoal, setActiveGoal] = useState<BusinessGoal>(() => {
    const saved = localStorage.getItem("operator_active_goal");
    return saved ? JSON.parse(saved) : INITIAL_GOAL;
  });
  const [activeStrategy, setActiveStrategy] = useState<StrategyStep[]>(() => {
    const saved = localStorage.getItem("operator_active_strategy");
    return saved ? JSON.parse(saved) : INITIAL_STRATEGY;
  });
  const [approvals, setApprovals] = useState<ApprovalRequest[]>(() => {
    const saved = localStorage.getItem("operator_approvals");
    return saved ? JSON.parse(saved) : INITIAL_APPROVAL_REQUESTS;
  });
  const [logs, setLogs] = useState<ActivityLog[]>(() => {
    const saved = localStorage.getItem("operator_logs");
    return saved ? JSON.parse(saved) : INITIAL_ACTIVITY_LOGS;
  });
  const [customers, setCustomers] = useState<Customer[]>(() => {
    const saved = localStorage.getItem("operator_customers");
    return saved ? JSON.parse(saved) : INITIAL_CUSTOMERS;
  });
  const [integrations, setIntegrations] = useState<Integration[]>(() => {
    const saved = localStorage.getItem("operator_integrations");
    return saved ? JSON.parse(saved) : INITIAL_INTEGRATIONS;
  });
  const [collabMessages, setCollabMessages] = useState<CollaborationMessage[]>(() => {
    const saved = localStorage.getItem("operator_collab_messages");
    return saved ? JSON.parse(saved) : PREBAKED_COLLABORATION;
  });

  // Shared CRM Collections
  const [tasks, setTasks] = useState<Task[]>(() => {
    const saved = localStorage.getItem("operator_tasks");
    return saved ? JSON.parse(saved) : [
      { id: 't1', title: 'Review Q2 marketing strategy', agentId: 'marketing', agentName: 'Beacon (Marketing)', priority: 'High', dueDate: 'Today', status: 'Planning', source: 'AI Generated' },
      { id: 't2', title: 'Approve campaign budget', agentId: 'marketing', agentName: 'Beacon (Marketing)', priority: 'High', dueDate: 'Today', status: 'Waiting Approval', source: 'AI Generated' },
      { id: 't3', title: 'Analyze churn rate', agentId: 'analyst', agentName: 'Kortex (Analyst)', priority: 'Medium', dueDate: 'Tomorrow', status: 'Planning', source: 'AI Generated' },
      { id: 't4', title: 'Update product pricing', agentId: 'ceo', agentName: 'Astra (CEO)', priority: 'Medium', dueDate: 'Tomorrow', status: 'Backlog', source: 'AI Generated' },
      { id: 't5', title: 'Monthly financial review', agentId: 'finance', agentName: 'Ledger (Finance)', priority: 'Low', dueDate: 'May 25', status: 'Planning', source: 'AI Generated' }
    ];
  });

  const [campaigns, setCampaigns] = useState<Campaign[]>(() => {
    const saved = localStorage.getItem("operator_campaigns");
    return saved ? JSON.parse(saved) : [
      { id: 'm_c1', name: 'Summer Sale Campaign', channel: 'Email', budget: 15400000, conversions: 24.5, revenue: 45231000, status: 'Active', launchedDaysAgo: 12 },
      { id: 'm_c2', name: 'Bundle Promotion', channel: 'Facebook', budget: 8500000, conversions: 18.7, revenue: 32890000, status: 'Active', launchedDaysAgo: 8 },
      { id: 'm_c3', name: 'New Customer Onboarding', channel: 'Instagram', budget: 5000050, conversions: 15.3, revenue: 28540000, status: 'Active', launchedDaysAgo: 6 },
      { id: 'm_c4', name: 'Referral Program Outbound', channel: 'Email', budget: 1200000, conversions: 11.2, revenue: 18230000, status: 'Completed', launchedDaysAgo: 20 }
    ];
  });

  const [invoices, setInvoices] = useState<Invoice[]>(() => {
    const saved = localStorage.getItem("operator_invoices");
    return saved ? JSON.parse(saved) : [
      { id: 'inv_101', clientName: 'Acme Corporates Ltd.', amount: 32450000, issuedDate: 'May 16', status: 'Paid' },
      { id: 'inv_102', clientName: 'Globex Consulting LLC', amount: 14500000, issuedDate: 'May 14', status: 'Sent' },
      { id: 'inv_103', clientName: 'Stark Industries', amount: 19800000, issuedDate: 'May 12', status: 'Sent' },
      { id: 'inv_104', clientName: 'Pied Piper Startup', amount: 8900000, issuedDate: 'May 10', status: 'Overdue' }
    ];
  });

  const [deals, setDeals] = useState<Deal[]>(() => {
    const saved = localStorage.getItem("operator_deals");
    return saved ? JSON.parse(saved) : [
      { id: 'deal_1', name: 'Richard Hendricks', company: 'Pied Piper Inc.', value: 12000000, probability: 85, status: 'Negotiation', assignedAgent: 'Vektor (Sales)', nextAction: 'Trigger WhatsApp follow-up link', expectedClose: '12 Days' },
      { id: 'deal_2', name: 'Monica Hall', company: 'Raviga Ventures', value: 35000000, probability: 90, status: 'Proposal Sent', assignedAgent: 'Astra (CEO)', nextAction: 'Review investment ledger terms', expectedClose: '6 Days' },
      { id: 'deal_3', name: 'Gavin Belson', company: 'Hooli Corporate', value: 85000000, probability: 40, status: 'Qualified', assignedAgent: 'Vektor (Sales)', nextAction: 'Schedule technical API workshop', expectedClose: '45 Days' },
      { id: 'deal_4', name: 'Laurie Bream', company: 'Coleman Group', value: 18000000, probability: 95, status: 'Won', assignedAgent: 'Ledger (Finance)', nextAction: 'Invoice dispatched & paid', expectedClose: 'Closed' }
    ];
  });

  // Dynamic alerts
  const [notifications, setNotifications] = useState<string[]>([
    "Finance Agent Ledger requested Summer Campaign authorization sign-off.",
    "Sales negotiation completed for lead Siti Rahma."
  ]);
  const [isNotifOpen, setIsNotifOpen] = useState(false);

  // Metric summaries
  const [analytics, setAnalytics] = useState(() => {
    const saved = localStorage.getItem("operator_analytics");
    return saved ? JSON.parse(saved) : {
      revenue: 412580000, // Reconciled initial sum matching image
      newCustomers: 1245,
      activeLeads: 128,
      tasksCompleted: 128,
      agentEfficiency: 96
    };
  });

  // DB Sync Loading & Error Diagnostics
  const [dbLoading, setDbLoading] = useState(true);
  const [dbError, setDbError] = useState<string | null>(null);

  // Elastic MCP retrieved context state
  const [lastMcpContext, setLastMcpContext] = useState<any[]>([]);

  // Hackathon Demo Mode
  const [demoMode, setDemoMode] = useState<boolean>(() => {
    const saved = localStorage.getItem("hackathon_demo_mode");
    return saved === 'true';
  });

  useEffect(() => {
    localStorage.setItem("hackathon_demo_mode", String(demoMode));
  }, [demoMode]);

  // Initialize service collection structures on component mounting
  useEffect(() => {
    async function syncDatabaseCollections() {
      try {
        setDbLoading(true);
        const [
          dbAgents,
          dbGoal,
          dbTimeline,
          dbApprovals,
          dbLogs,
          dbCustomers,
          dbIntegrations,
          dbTasks,
          dbCampaigns,
          dbInvoices,
          dbDeals,
          dbAnalytics
        ] = await Promise.all([
          agentsService.getAll(INITIAL_AGENTS),
          goalsService.getActive(INITIAL_GOAL),
          timelineService.getTimeline(INITIAL_STRATEGY),
          approvalsService.getAll(INITIAL_APPROVAL_REQUESTS),
          activityLogsService.getAll(INITIAL_ACTIVITY_LOGS),
          customersService.getAll(INITIAL_CUSTOMERS),
          integrationsService.getAll(INITIAL_INTEGRATIONS),
          tasksService.getAll([
            { id: 't1', title: 'Review Q2 marketing strategy', agentId: 'marketing', agentName: 'Beacon (Marketing)', priority: 'High', dueDate: 'Today', status: 'Planning', source: 'AI Generated' },
            { id: 't2', title: 'Approve campaign budget', agentId: 'marketing', agentName: 'Beacon (Marketing)', priority: 'High', dueDate: 'Today', status: 'Waiting Approval', source: 'AI Generated' },
            { id: 't3', title: 'Analyze churn rate', agentId: 'analyst', agentName: 'Kortex (Analyst)', priority: 'Medium', dueDate: 'Tomorrow', status: 'Planning', source: 'AI Generated' },
            { id: 't4', title: 'Update product pricing', agentId: 'ceo', agentName: 'Astra (CEO)', priority: 'Medium', dueDate: 'Tomorrow', status: 'Backlog', source: 'AI Generated' },
            { id: 't5', title: 'Monthly financial review', agentId: 'finance', agentName: 'Ledger (Finance)', priority: 'Low', dueDate: 'May 25', status: 'Planning', source: 'AI Generated' }
          ]),
          campaignsService.getAll([
            { id: 'm_c1', name: 'Summer Sale Campaign', channel: 'Email', budget: 15400000, conversions: 24.5, revenue: 45231000, status: 'Active', launchedDaysAgo: 12 },
            { id: 'm_c2', name: 'Bundle Promotion', channel: 'Facebook', budget: 8500000, conversions: 18.7, revenue: 32890000, status: 'Active', launchedDaysAgo: 8 },
            { id: 'm_c3', name: 'New Customer Onboarding', channel: 'Instagram', budget: 5000050, conversions: 15.3, revenue: 28540000, status: 'Active', launchedDaysAgo: 6 },
            { id: 'm_c4', name: 'Referral Program Outbound', channel: 'Email', budget: 1200000, conversions: 11.2, revenue: 18230000, status: 'Completed', launchedDaysAgo: 20 }
          ]),
          financeService.getAllInvoices([
            { id: 'inv_101', clientName: 'Acme Corporates Ltd.', amount: 32450000, issuedDate: 'May 16', status: 'Paid' },
            { id: 'inv_102', clientName: 'Globex Consulting LLC', amount: 14500000, issuedDate: 'May 14', status: 'Sent' },
            { id: 'inv_103', clientName: 'Stark Industries', amount: 19800000, issuedDate: 'May 12', status: 'Sent' },
            { id: 'inv_104', clientName: 'Pied Piper Startup', amount: 8900000, issuedDate: 'May 10', status: 'Overdue' }
          ]),
          dealsService.getAll([
            { id: 'deal_1', name: 'Richard Hendricks', company: 'Pied Piper Inc.', value: 12000000, probability: 85, status: 'Negotiation', assignedAgent: 'Vektor (Sales)', nextAction: 'Trigger WhatsApp follow-up link', expectedClose: '12 Days' },
            { id: 'deal_2', name: 'Monica Hall', company: 'Raviga Ventures', value: 35000000, probability: 90, status: 'Proposal Sent', assignedAgent: 'Astra (CEO)', nextAction: 'Review investment ledger terms', expectedClose: '6 Days' },
            { id: 'deal_3', name: 'Gavin Belson', company: 'Hooli Corporate', value: 85000000, probability: 40, status: 'Qualified', assignedAgent: 'Vektor (Sales)', nextAction: 'Schedule technical API workshop', expectedClose: '45 Days' },
            { id: 'deal_4', name: 'Laurie Bream', company: 'Coleman Group', value: 18000000, probability: 95, status: 'Won', assignedAgent: 'Ledger (Finance)', nextAction: 'Invoice dispatched & paid', expectedClose: 'Closed' }
          ]),
          analyticsService.getMetrics({
            revenue: 412580000,
            newCustomers: 1245,
            activeLeads: 128,
            tasksCompleted: 128,
            agentEfficiency: 96
          })
        ]);

        if (dbAgents && dbAgents.length > 0) setAgents(dbAgents);
        if (dbGoal) setActiveGoal(dbGoal);
        if (dbTimeline && dbTimeline.length > 0) setActiveStrategy(dbTimeline);
        if (dbApprovals) setApprovals(dbApprovals);
        if (dbLogs && dbLogs.length > 0) setLogs(dbLogs);
        if (dbCustomers && dbCustomers.length > 0) setCustomers(dbCustomers);
        if (dbIntegrations && dbIntegrations.length > 0) setIntegrations(dbIntegrations);
        if (dbTasks && dbTasks.length > 0) setTasks(dbTasks);
        if (dbCampaigns && dbCampaigns.length > 0) setCampaigns(dbCampaigns);
        if (dbInvoices && dbInvoices.length > 0) setInvoices(dbInvoices);
        if (dbDeals && dbDeals.length > 0) setDeals(dbDeals);
        if (dbAnalytics) setAnalytics(dbAnalytics);

      } catch (err: any) {
        setDbError(err.message || 'Supabase handshake operational failure.');
      } finally {
        setDbLoading(false);
      }
    }
    syncDatabaseCollections();
  }, []);

  // Register persistent side effects rules to services layer
  useEffect(() => {
    if (!dbLoading) {
      agentsService.saveAll(agents);
    }
  }, [agents, dbLoading]);

  useEffect(() => {
    if (!dbLoading) {
      goalsService.saveActive(activeGoal);
    }
  }, [activeGoal, dbLoading]);

  useEffect(() => {
    if (!dbLoading) {
      timelineService.saveTimeline(activeStrategy);
    }
  }, [activeStrategy, dbLoading]);

  useEffect(() => {
    if (!dbLoading) {
      approvalsService.saveAll(approvals);
    }
  }, [approvals, dbLoading]);

  useEffect(() => {
    if (!dbLoading) {
      activityLogsService.saveAll(logs);
    }
  }, [logs, dbLoading]);

  useEffect(() => {
    if (!dbLoading) {
      customersService.saveAll(customers);
    }
  }, [customers, dbLoading]);

  useEffect(() => {
    if (!dbLoading) {
      integrationsService.saveAll(integrations);
    }
  }, [integrations, dbLoading]);

  useEffect(() => {
    if (!dbLoading) {
      collabMessages.forEach(msg => {
         // Optionally save chat
      });
    }
  }, [collabMessages, dbLoading]);

  useEffect(() => {
    if (!dbLoading) {
      tasksService.saveAll(tasks);
    }
  }, [tasks, dbLoading]);

  useEffect(() => {
    if (!dbLoading) {
      campaignsService.saveAll(campaigns);
    }
  }, [campaigns, dbLoading]);

  useEffect(() => {
    if (!dbLoading) {
      financeService.saveAllInvoices(invoices);
    }
  }, [invoices, dbLoading]);

  useEffect(() => {
    if (!dbLoading) {
      dealsService.saveAll(deals);
    }
  }, [deals, dbLoading]);

  useEffect(() => {
    if (!dbLoading) {
      analyticsService.saveMetrics(analytics);
    }
  }, [analytics, dbLoading]);

  // Toast auto-timer
  const handleShowToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 4500);
  };

  // Helper: Append system activity logs
  const appendSystemLog = (agentId: string, agentName: string, actionText: string, type: 'info' | 'success' | 'warning' | 'error' | 'approval') => {
    const freshLog: ActivityLog = {
      id: `log_${Date.now()}`,
      timestamp: "Just now",
      agentId,
      agentName,
      action: actionText,
      type
    };
    setLogs(prev => [freshLog, ...prev]);
  };

  const handleUpdateRevenue = (addition: number) => {
    setAnalytics(prev => ({
      ...prev,
      revenue: prev.revenue + addition
    }));
    handleShowToast(`Financial ledger adjusted! Revenue increased by Rp${addition.toLocaleString('id-ID')}`);
  };

  const handleAddTaskFromSubpage = (taskObj: Omit<Task, 'id' | 'source'>) => {
    const newTask: Task = {
      ...taskObj,
      id: `t_${Date.now()}`,
      source: "AI Manual Dispatch"
    };
    setTasks(prev => [newTask, ...prev]);
    setAnalytics(prev => ({ ...prev, tasksCompleted: prev.tasksCompleted + 1 }));
    appendSystemLog("ceo", "System Command", `Manually scheduled objective task: "${taskObj.title}"`, "info");
    handleShowToast("New worker action item successfully registered in backlog!");
  };

  const handleCreateTaskGlobal = (e: React.FormEvent) => {
    e.preventDefault();
    if (!modalTaskTitle.trim()) return;

    const agentMap: {[key: string]: string} = {
      ceo: "Astra (CEO)",
      sales: "Vektor (Sales)",
      marketing: "Beacon (Marketing)",
      support: "Solv (Support)",
      finance: "Ledger (Finance)",
      analyst: "Kortex (Analyst)"
    };

    const newTask: Task = {
      id: `t_${Date.now()}`,
      title: modalTaskTitle,
      agentId: modalTaskAgent,
      agentName: agentMap[modalTaskAgent] || "Astra (CEO)",
      priority: modalTaskPriority,
      dueDate: modalTaskDueDate || "Today",
      status: "Planning",
      source: "Manual Assignment"
    };

    setTasks(prev => [newTask, ...prev]);
    appendSystemLog(modalTaskAgent, agentMap[modalTaskAgent] || "Astra (CEO)", `New checklist objective assigned by owner: "${modalTaskTitle}"`, 'info');
    handleShowToast(`Task "${modalTaskTitle}" created successfully and assigned!`);
    
    // Reset fields & close
    setModalTaskTitle("");
    setModalTaskAgent("ceo");
    setModalTaskPriority("Medium");
    setModalTaskDueDate("Today");
    setIsNewTaskModalOpen(false);
  };

  const handleApplyAIRecommendation = () => {
    // Generate task
    handleAddTaskFromSubpage({
      title: "Increase WhatsApp client checkout reminders frequency to 15m intervals",
      agentId: "sales",
      agentName: "Vektor (Sales)",
      priority: "High",
      dueDate: "Today",
      status: "Executing"
    });

    handleShowToast("Applied! Increasing follow-up frequency has been scheduled.");
    appendSystemLog("ceo", "Astra (CEO Advisor)", "Applied recommendation: optimized WhatsApp negotiations response SLA.", "success");
  };

  // Action Helpers: Toggle Permission Matrix
  const handleTogglePermission = (agentId: string, permissionName: string) => {
    setAgents(prevAgents =>
      prevAgents.map(a => {
        if (a.id === agentId) {
          return {
            ...a,
            permissions: {
              ...a.permissions,
              [permissionName]: !a.permissions[permissionName]
            }
          };
        }
        return a;
      })
    );

    const targetAgent = agents.find(a => a.id === agentId);
    if (targetAgent) {
      appendSystemLog(
        targetAgent.id,
        `${targetAgent.name} (Operator)`,
        `Security parameter modified: [${permissionName}] toggled state successfully.`,
        'warning'
      );
      handleShowToast(`Worker authorization safeguards altered for @${targetAgent.name}`);
    }
  };

  // Action Helpers: Trigger Custom Strategic Outcome
  const handleTriggerSimulation = async (customGoalText: string, mode: 'manual' | 'assisted' | 'autopilot') => {
    // Construct rich operational context to pass to Gemini
    const context = {
      agents,
      activeGoal,
      customersCount: customers.length,
      campaignsCount: campaigns.length,
      dealsCount: deals.length,
      invoicesCount: invoices.length,
      analytics
    };

    appendSystemLog("ceo", "Astra (CEO)", `Received strategic mandate. Running operational feasibility analysis...`, 'info');

    try {
      // Ingest real active execution strategy using Google Gemini models!
      const result = await orchestrateGoal(customGoalText, mode, context);

      if (result.mcpContext) {
        setLastMcpContext(result.mcpContext);
      }

      // 1. Establish business outcomes & strategic targets
      const newGoalObj: BusinessGoal = {
        id: `g_${Date.now()}`,
        title: customGoalText,
        status: result.safetyBlocked ? 'queued' : result.needsApproval ? 'active' : 'completed',
        progress: result.progress,
        etaDays: result.etaDays,
        riskLevel: result.riskLevel,
        estimatedImpact: result.estimatedImpact,
        agentsAssigned: result.agentsAssigned,
        createdAt: new Date().toISOString()
      };
      setActiveGoal(newGoalObj);

      // 2. Map detailed visual project plan timelines
      setActiveStrategy(result.timeline);

      // 3. Queue high-priority worker checklist tasks
      setTasks(prev => [...result.recommendedTasks, ...prev]);

      // 4. Update multi-agent dialogue logs
      setCollabMessages(result.collabMessages);

      // 5. Update individual active worker agent states
      setAgents(prevAgents => {
        return prevAgents.map(a => {
          let status = a.status;
          let currentTask = a.currentTask;
          let lastAction = a.lastAction;
          let history = [...a.actionHistory];

          if (result.agentsAssigned.includes(a.id)) {
            if (result.safetyBlocked) {
              status = AgentStatus.WAITING_APPROVAL;
              currentTask = `LOCKED COMPLIANCE: Strategy failed policy safeguards audits.`;
              lastAction = `Triggered security block: proposed parameters violate safety guidelines limit.`;
            } else if (result.needsApproval) {
              status = AgentStatus.WAITING_APPROVAL;
              currentTask = `Suspended strategic track pending administrative human sign-off.`;
              lastAction = `Created compliance verification request for administrative confirmation.`;
            } else {
              status = AgentStatus.EXECUTING;
              currentTask = `Executing autonomous operations for: "${customGoalText}"`;
              lastAction = `Initiated sandbox webhook transactions and updated operational logs.`;
            }
            history.unshift({ action: `Coordinating: Ingested fresh goal objective: "${customGoalText.substring(0, 30)}..."`, timestamp: "Just now" });
          }

          return {
            ...a,
            status,
            currentTask,
            lastAction,
            actionHistory: history.slice(0, 5)
          };
        });
      });

      // 6. Push a pending safety review holds if necessary
      if (result.needsApproval) {
        const freshApproval: ApprovalRequest = {
          id: `ap_${Date.now()}`,
          title: result.safetyBlocked
            ? `BLOCKED: Override Limit Violation (High Risk)`
            : `Approve: Autonomous Campaign Release (${result.riskLevel} Risk)`,
          description: result.approvalReason,
          agentId: "finance",
          risk: result.riskLevel,
          impact: result.estimatedImpact,
          marginStatus: result.safetyBlocked ? "CRITICAL POLICY EXCEPTION (Limit: <15% discount)" : "Safe operating margins verified (74%)",
          status: "pending",
          createdAt: new Date().toISOString()
        };
        setApprovals([freshApproval]);
      } else {
        setApprovals([]);
        // Trigger simulated enterprise actions inside connected adapters autonomously!
        if (customGoalText.toLowerCase().includes('email') || customGoalText.toLowerCase().includes('campaign')) {
          await sandboxRegistry.gmail.executeAction('simulate send email', { to: 'Warm customer leads cohort', subject: customGoalText });
          appendSystemLog("marketing", "Beacon (Marketing)", "Sandbox Action: Dispatched safe checkout email campaign.", "success");
        }
        if (customGoalText.toLowerCase().includes('whatsapp') || customGoalText.toLowerCase().includes('cart')) {
          await sandboxRegistry.whatsapp.executeAction('simulate send message', { recipient: 'High intent buyers list', text: 'Checkout code included' });
          appendSystemLog("sales", "Vektor (Sales)", "Sandbox Action: Transmitted customized checkout trigger via WhatsApp CRM.", "success");
        }
      }

      // 7. Fire alert warnings & system toast banners
      let userNotif = "";
      if (result.safetyBlocked) {
        userNotif = `⚠️ PLAN EXCEPTION: Proposed parameters for "${customGoalText.substring(0, 30)}..." suspended due to policy safeguard violations!`;
      } else if (result.needsApproval) {
        userNotif = `🛎️ ACTION REQUIRED: Safety check pending for active campaign: "${customGoalText.substring(0, 30)}...". Signature required.`;
      } else {
        userNotif = `🚀 AUTOPILOT RUNNING: Campaign strategy running autonomously. Checked all parameters safe!`;
      }
      setNotifications(prev => [userNotif, ...prev]);

      // Refresh system activity streams
      appendSystemLog("ceo", "Astra (CEO)", `Orchestrated strategy milestones for mandate: "${customGoalText.substring(0, 35)}..."`, 'success');
      appendSystemLog("analyst", "Kortex (Analyst)", `Database verified. 128 high-intent user triggers loaded.`, 'info');
      appendSystemLog("marketing", "Beacon (Marketing)", `Synchronized personalized copy layouts inside active outbox.`, 'success');

      if (result.safetyBlocked) {
        appendSystemLog("finance", "Ledger (Finance)", `COMPLIANCE LOCK: Parameter value falls outside designated standard limits (15%).`, 'error');
        handleShowToast("Campaign suspended: Critical compliance boundary exception!");
      } else if (result.needsApproval) {
        appendSystemLog("finance", "Ledger (Finance)", `Suspended strategic dispatch: requires manual human override signature.`, 'approval');
        handleShowToast("Strategy planned! Human-in-the-loop compliance review requested.");
      } else {
        appendSystemLog("finance", "Ledger (Finance)", `Margin evaluated perfectly (74%). Authorized autonomous execution.`, 'success');
        handleShowToast("Autonomous action plan compiled and actively executing!");
      }

    } catch (err: any) {
      console.error('Gemini strategic processing failed, defaulting to local simulated engine.', err);
    }

    setActiveTab('overview');
  };

  const handleApproveRequest = (id: string) => {
    setApprovals(prev => prev.filter(req => req.id !== id));
    
    setActiveStrategy(prevSteps =>
      prevSteps.map(step => {
        if (step.status === 'waiting_approval') return { ...step, status: 'completed' };
        if (step.status === 'pending') return { ...step, status: 'completed' }; // complete everything on approval!
        return step;
      })
    );

    setActiveGoal(prev => ({
      ...prev,
      progress: 100,
      status: 'completed'
    }));

    setAnalytics(prev => ({
      ...prev,
      revenue: prev.revenue + 15000000,
      tasksCompleted: prev.tasksCompleted + 1
    }));

    // Update active tasks state to Complete!
    setTasks(prevTasks =>
      prevTasks.map(t => {
        if (t.status === 'Waiting Approval' || t.status === 'Planning') {
          return { ...t, status: 'Done' };
        }
        return t;
      })
    );

    // Re-engage agents
    setAgents(prevAgents =>
      prevAgents.map(a => {
        let status = a.status;
        let lastAction = a.lastAction;
        let history = [...a.actionHistory];

        if (a.id === 'finance') {
          status = AgentStatus.COMPLETED;
          lastAction = "Strategic campaign parameters authorized by human operator. Campaign executed.";
          history.unshift({ action: "Received human approval signature. Campaign constraints validated & executed.", timestamp: "Just now" });
        } else if (a.id === 'sales') {
          status = AgentStatus.COMPLETED;
          lastAction = "Automated sales tracking active. Reaching out with approved custom checkout links.";
          history.unshift({ action: "Dispatched final negotiation vouchers to warm targets.", timestamp: "Just now" });
        } else if (a.id === 'ceo') {
          status = AgentStatus.COMPLETED;
          lastAction = "Objectives achieved and indexed to ledger sheets.";
          history.unshift({ action: "Pipeline objectives signed off successfully.", timestamp: "Just now" });
        }

        return {
          ...a,
          status,
          lastAction,
          actionHistory: history.slice(0, 5)
        };
      })
    );

    setNotifications(prev => ["✅ ADMINISTRATIVE COMPLIANCE SIGNED: Pipeline release completed successfully!", ...prev]);
    handleShowToast("Security signature received! Campaigns disbursed successfully.");
    appendSystemLog("finance", "Ledger (Finance)", "Human safe approval granted. Outbound coupon parameters initialized.", "success");
  };

  const handleRejectRequest = (id: string) => {
    setApprovals(prev => prev.filter(req => req.id !== id));
    
    // Revise strategy steps to represent cancelled/declined status
    setActiveStrategy(prevSteps =>
      prevSteps.map(step => {
        if (step.status === 'waiting_approval') return { ...step, status: 'pending' };
        return step;
      })
    );

    setActiveGoal(prev => ({
      ...prev,
      progress: 0,
      status: 'queued'
    }));

    // Re-engage agents as suspended or idle
    setAgents(prevAgents =>
      prevAgents.map(a => {
        let status = a.status;
        let lastAction = a.lastAction;
        let history = [...a.actionHistory];

        if (a.id === 'finance') {
          status = AgentStatus.COMPLETED;
          lastAction = "Campaign parameters declined by owner. Retracted pipeline checklists.";
          history.unshift({ action: "Campaign proposals declined by compliance override.", timestamp: "Just now" });
        }

        return { ...a, status, lastAction, actionHistory: history.slice(0, 5) };
      })
    );

    appendSystemLog("finance", "Ledger (Finance)", "Campaign parameters declined by owner. Retracting pipeline drafts.", "error");
    handleShowToast("Approval item retracted.");
  };

  const handleToggleIntegration = (id: string) => {
    setIntegrations(prev =>
      prev.map(item => {
        if (item.id === id) {
          const nextStatus = item.status === 'connected' ? 'disconnected' : 'connected';
          return { ...item, status: nextStatus };
        }
        return item;
      })
    );

    const match = integrations.find(i => i.id === id);
    if (match) {
      const isConnecting = match.status === 'disconnected';
      appendSystemLog(
        "ceo",
        "Astra (CEO)",
        `OAuth Bridges: ${match.name} integrated state changed to [${isConnecting ? 'ACTIVE' : 'INACTIVE'}].`,
        isConnecting ? 'success' : 'warning'
      );
      handleShowToast(`${match.name} connection toggle pre-registered.`);
    }
  };

  // Switch navigation tabs router
  const renderActiveWorkspaceTab = () => {
    switch (activeTab) {
      case 'overview':
        return (
          <DashboardOverview
            goal={activeGoal}
            strategy={activeStrategy}
            logs={logs}
            approvals={approvals}
            analytics={analytics}
            onApproveRequest={handleApproveRequest}
            onNavigateToTab={(tab) => setActiveTab(tab)}
            agents={agents}
            tasks={tasks}
            setTasks={setTasks}
            campaigns={campaigns}
            onApplyAIRecommendation={handleApplyAIRecommendation}
          />
        );
      case 'autopilot':
        return (
          <AutopilotCenter
            agents={agents}
            onTriggerSimulation={handleTriggerSimulation}
            activeGoal={activeGoal}
            activeStrategy={activeStrategy}
            lastMcpContext={lastMcpContext}
          />
        );
      case 'agents':
        return (
          <AIAgentCard
            agents={agents}
            onTogglePermission={handleTogglePermission}
          />
        );
      case 'tasks':
        return (
          <TasksPage
            tasks={tasks}
            setTasks={setTasks}
            agents={agents}
            onAddTask={handleAddTaskFromSubpage}
            searchTerm={globalSearchTerm}
          />
        );
      case 'customers':
        return <CustomersCRM customers={customers} />;
      case 'sales':
        return (
          <SalesPage
            deals={deals}
            setDeals={setDeals}
            agents={agents}
            onAddTask={handleAddTaskFromSubpage}
            onUpdateRevenue={handleUpdateRevenue}
            onAppendLog={appendSystemLog}
          />
        );
      case 'marketing':
        return (
          <MarketingPage
            campaigns={campaigns}
            setCampaigns={setCampaigns}
            onAppendLog={appendSystemLog}
            onUpdateRevenue={handleUpdateRevenue}
          />
        );
      case 'finance':
        return (
          <FinancePage
            invoices={invoices}
            setInvoices={setInvoices}
            analytics={analytics}
            onUpdateRevenue={handleUpdateRevenue}
            onAppendLog={appendSystemLog}
          />
        );
      case 'analytics':
        return <AnalyticsPage />;
      case 'collab':
        return (
          <AgentCollab
            agents={agents}
            collabMessages={collabMessages}
            onAddCollabMessage={(msg) => {
              const newMsg: CollaborationMessage = {
                id: `collab_${Date.now()}`,
                agentId: 'user',
                agentName: 'John Doe',
                avatar: 'User',
                role: 'Business Owner',
                message: msg,
                timestamp: 'Just now'
              };
              setCollabMessages(prev => [...prev, newMsg]);
              // Live active multi-agent debate trigger
              setTimeout(() => {
                const responses = [
                  "Astra: Strategic check completed. I have verified our customer segment analytics guidelines.",
                  "Vektor: Operational metrics processed. Customer follow-up automation running smoothly.",
                  "Ledger: Reconciled latest gross value margin checks. Operating cost boundaries are well above our policy ceiling.",
                  "Beacon: Segment messaging copy finalized. Standard summer promotion click rates look very encouraging."
                ];
                const randomResponse = responses[Math.floor(Math.random() * responses.length)];
                const agentTag = randomResponse.split(': ')[0];
                const agentMsg = randomResponse.slice(agentTag.length + 2);
                const shortName = agentTag.split(' ')[0];
                
                const aiMsg: CollaborationMessage = {
                  id: `collab_resp_${Date.now()}`,
                  agentId: shortName.toLowerCase(),
                  agentName: agentTag + " Agent",
                  avatar: shortName === 'Astra' ? 'Brain' : shortName === 'Vektor' ? 'Handshake' : shortName === 'Ledger' ? 'Wallet' : 'Megaphone',
                  role: shortName === 'Astra' ? 'CEO' : shortName === 'Vektor' ? 'Sales Manager' : shortName === 'Ledger' ? 'Autonomous Finance' : 'Growth Campaign',
                  message: agentMsg,
                  timestamp: 'Just now'
                };
                setCollabMessages(current => [...current, aiMsg]);
                appendSystemLog(shortName.toLowerCase(), agentTag, `Message posted in collaboration stream: "${agentMsg.substring(0, 48)}..."`, 'info');
              }, 1200);
            }}
          />
        );
      case 'memory':
        return <RulesMemory />;
      case 'integrations':
        return (
          <IntegrationsPage
            integrations={integrations}
            onToggleIntegration={handleToggleIntegration}
          />
        );
      case 'settings':
        return (
          <SettingsPage
            onAppendLog={appendSystemLog}
            onShowSuccessToast={handleShowToast}
            demoMode={demoMode}
            setDemoMode={setDemoMode}
          />
        );
      case 'approvals':
        return (
          <ApprovalCenter
            requests={approvals}
            onApprove={handleApproveRequest}
            onReject={handleRejectRequest}
          />
        );
      default:
        return <div className="p-10 font-bold text-center">Under Construction</div>;
    }
  };

  return (
    <div className="min-h-screen bg-[#FAFBFF] relative font-sans text-slate-900 leading-normal overflow-x-hidden antialiased selection:bg-blue-105 select-none">
      
      {/* Toast Notification Container in layout */}
      <AnimatePresence>
        {toastMessage && (
          <motion.div
            initial={{ opacity: 0, y: -20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="fixed top-5 right-5 z-[100] bg-[#0F172A] border border-slate-800 text-white p-4.5 rounded-2xl shadow-2xl flex items-center gap-3 w-80 text-left"
          >
            <div className="bg-emerald-500/10 p-2 rounded-xl text-emerald-400 border border-emerald-500/20 shrink-0">
              <CheckCircle2 className="w-5 h-5 fill-emerald-500/10" />
            </div>
            <div className="flex-1 min-w-0">
              <span className="text-[11.5px] font-black tracking-wider uppercase text-emerald-450 block font-mono">System Telemetry</span>
              <p className="text-xs text-slate-200 mt-1 leading-normal font-sans font-semibold">
                {toastMessage}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Dynamic Global Task Creation Modal Overlay */}
      <AnimatePresence>
        {isNewTaskModalOpen && (
          <div className="fixed inset-0 z-[110] flex items-center justify-center p-4">
            {/* Backdrop filter blur shadow effect */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsNewTaskModalOpen(false)}
              className="absolute inset-0 bg-slate-900/40 backdrop-blur-xs cursor-pointer"
            />
            
            {/* Modal Body Card */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 15 }}
              className="bg-white rounded-3xl border border-slate-200 shadow-2xl max-w-md w-full relative z-10 overflow-hidden text-left"
            >
              {/* Card Header with Plus icon */}
              <div className="p-6 border-b border-slate-100 flex justify-between items-center bg-slate-50/50">
                <div className="flex items-center gap-2.5">
                  <div className="h-9 w-9 bg-indigo-50 border border-indigo-100 rounded-xl flex items-center justify-center text-indigo-600">
                    <Plus className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-sm sm:text-base font-extrabold text-slate-800">Assign Platform Task</h3>
                    <p className="text-[10.5px] text-slate-400 font-sans mt-0.5">Define checkpoints or parameters for active AI workforce execution.</p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setIsNewTaskModalOpen(false)}
                  className="p-1 rounded-lg text-slate-400 hover:text-slate-600 hover:bg-slate-100 cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Form elements */}
              <form onSubmit={handleCreateTaskGlobal} className="p-6 space-y-4">
                {/* Title */}
                <div className="space-y-1.5 text-left">
                  <label className="text-[10px] uppercase font-black tracking-wider text-slate-400 font-mono block">Objective title</label>
                  <input
                    type="text"
                    required
                    value={modalTaskTitle}
                    onChange={(e) => setModalTaskTitle(e.target.value)}
                    placeholder="e.g. Schedule promotion campaign triggers..."
                    className="w-full text-xs px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-indigo-500 font-medium text-slate-800"
                  />
                </div>

                {/* Operator Selector dropdown */}
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1.5 text-left">
                    <label className="text-[10px] uppercase font-black tracking-wider text-slate-400 font-mono block font-sans">Operator agent</label>
                    <select
                      value={modalTaskAgent}
                      onChange={(e) => setModalTaskAgent(e.target.value)}
                      className="w-full text-xs px-3 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-indigo-500 font-semibold text-slate-705 select-none"
                    >
                      <option value="ceo">Astra (CEO)</option>
                      <option value="sales">Vektor (Sales)</option>
                      <option value="marketing">Beacon (Marketing)</option>
                      <option value="support">Solv (Support)</option>
                      <option value="finance">Ledger (Finance)</option>
                      <option value="analyst">Kortex (Analyst)</option>
                    </select>
                  </div>

                  <div className="space-y-1.5 text-left">
                    <label className="text-[10px] uppercase font-black tracking-wider text-slate-400 font-mono block">Due date</label>
                    <input
                      type="text"
                      required
                      value={modalTaskDueDate}
                      onChange={(e) => setModalTaskDueDate(e.target.value)}
                      placeholder="e.g. Today, June 12..."
                      className="w-full text-xs px-3 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-indigo-505 font-medium text-slate-700"
                    />
                  </div>
                </div>

                {/* Priority switcher */}
                <div className="space-y-1.5 text-left">
                  <label className="text-[10px] uppercase font-black tracking-wider text-slate-400 font-mono block">Checklist priority</label>
                  <div className="grid grid-cols-3 gap-2">
                    {["Low", "Medium", "High"].map((p) => (
                      <button
                        key={p}
                        type="button"
                        onClick={() => setModalTaskPriority(p as any)}
                        className={`py-2 rounded-lg text-xs font-semibold select-none cursor-pointer border transition-all ${
                          modalTaskPriority === p
                            ? p === 'High' ? 'bg-rose-50 border-rose-300 text-rose-700 font-extrabold' : p === 'Medium' ? 'bg-amber-50 border-amber-300 text-amber-700 font-extrabold' : 'bg-slate-100 border-slate-300 text-slate-700 font-extrabold'
                            : 'bg-white border-slate-200 text-slate-500 hover:bg-slate-50'
                        }`}
                      >
                        {p}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Action buttons */}
                <div className="pt-4 border-t border-slate-100 flex justify-end gap-2.5">
                  <button
                    type="button"
                    onClick={() => setIsNewTaskModalOpen(false)}
                    className="px-4 py-2 border border-slate-200 text-slate-500 hover:bg-slate-50 hover:text-slate-700 rounded-xl text-xs font-semibold select-none cursor-pointer"
                  >
                    Cancel Action
                  </button>
                  <button
                    type="submit"
                    className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-xs font-bold transition-all shadow-md shadow-indigo-500/10 cursor-pointer"
                  >
                    Confirm Assign
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Main Container Core Router */}
      <main className="min-h-screen">
        <AnimatePresence mode="wait">
          {viewMode === 'landing' ? (
            <motion.div
              key="landing"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
            >
              <LandingPage
                agents={agents}
                onLaunchConsole={(customGoalPrompt) => {
                  setViewMode('workspace');
                  if (customGoalPrompt) {
                     handleTriggerSimulation(customGoalPrompt, 'assisted');
                  }
                }}
              />
            </motion.div>
          ) : (
            <motion.div
              key="workspace"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="min-h-screen flex flex-col md:flex-row items-stretch"
            >
              {/* Left Navigation Sidebar (260px wide, White background, Solid right border matches target layout) */}
              <aside className="w-full md:w-68 bg-white border-b md:border-b-0 md:border-r border-slate-200 select-none shrink-0 flex flex-col justify-between pt-5 pb-4">
                
                {/* Upper Module: Brand Identity Area */}
                <div className="space-y-6">
                  <div className="px-6 flex items-center gap-3">
                    <div className="h-9.5 w-9.5 bg-[#2563EB] rounded-2xl flex items-center justify-center shadow-md shadow-blue-500/10 shrink-0">
                      <Brain className="w-5 h-5 text-white" />
                    </div>
                    <div className="text-left">
                      <span className="font-black text-slate-805 text-sm sm:text-base tracking-tight leading-none block">Neurova</span>
                      <span className="text-[10px] font-bold text-slate-400 block tracking-widest font-mono uppercase">Business Operator</span>
                    </div>
                  </div>

                  {/* Navigation Choice elements */}
                  <div className="px-3.5 space-y-1">
                    {[
                      { id: 'overview', label: 'Dashboard', icon: <Grid className="w-4 h-4" /> },
                      { id: 'agents', label: 'AI Agents', icon: <Bot className="w-4 h-4" /> },
                      { id: 'collab', label: 'Collab Room', icon: <Sparkles className="w-4 h-4 text-purple-650" /> },
                      { id: 'autopilot', label: 'Autopilot', icon: <Zap className="w-4 h-4 text-indigo-500" /> },
                      { id: 'tasks', label: 'Tasks', icon: <CheckSquare className="w-4 h-4" /> },
                      { id: 'customers', label: 'Customers', icon: <Users className="w-4 h-4" /> },
                      { id: 'sales', label: 'Sales', icon: <Handshake className="w-4 h-4" /> },
                      { id: 'marketing', label: 'Marketing', icon: <Megaphone className="w-4 h-4" /> },
                      { id: 'finance', label: 'Finance', icon: <Wallet className="w-4 h-4" /> },
                      { id: 'analytics', label: 'Analytics', icon: <BarChart3 className="w-4 h-4" /> },
                      { id: 'memory', label: 'Knowledge', icon: <Database className="w-4 h-4" /> },
                      { id: 'integrations', label: 'Integrations', icon: <Plug className="w-4 h-4" /> },
                      { id: 'settings', label: 'Settings', icon: <Settings className="w-4 h-4" /> }
                    ].map((tab) => (
                      <button
                        key={tab.id}
                        onClick={() => {
                          setActiveTab(tab.id);
                          setIsMobileMenuOpen(false);
                        }}
                        className={`w-full py-2.5 px-3.5 rounded-xl text-xs font-bold font-sans cursor-pointer flex items-center justify-between transition-all select-none border border-transparent ${
                          activeTab === tab.id
                            ? 'bg-[#2563EB]/5 text-[#2563EB] font-extrabold border-[#2563EB]/10'
                            : 'text-slate-500 hover:bg-slate-50 hover:text-slate-800'
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          {tab.icon}
                          <span>{tab.label}</span>
                        </div>
                        {tab.id === 'approvals' && approvals.length > 0 && (
                          <span className="h-4.5 min-w-4.5 px-1 bg-rose-500 text-white font-mono text-[9px] font-bold rounded-full animate-pulse flex items-center justify-center">
                            {approvals.length}
                          </span>
                        )}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Bottom Module: Autopilot State card & User Profile Card */}
                <div className="px-4 space-y-4 pt-4 border-t border-slate-100">
                  
                  {/* Autopilot active card */}
                  <div className="bg-slate-50/70 border border-slate-200 rounded-2xl p-4 text-left space-y-3">
                    <div className="flex justify-between items-center leading-none">
                      <span className="text-[10px] uppercase font-bold text-slate-400 font-mono">Autopilot Mode</span>
                      <span className="text-[9px] font-bold font-mono px-1.5 py-0.5 bg-emerald-50 text-emerald-700 border border-emerald-100 rounded">Active</span>
                    </div>
                    <div className="space-y-1">
                      <p className="text-[11px] font-bold text-slate-800 leading-tight">Increase monthly revenue by 30%</p>
                      
                      {/* Custom progress loading bar */}
                      <div className="flex items-center gap-2 pt-1">
                        <div className="flex-1 bg-slate-200 h-1.5 rounded-full overflow-hidden">
                          <div className="bg-[#2563EB] h-full rounded-full" style={{ width: `${activeGoal.progress}%` }} />
                        </div>
                        <span className="text-[10px] font-bold font-mono text-slate-500">{activeGoal.progress}%</span>
                      </div>
                    </div>
                    <button
                      onClick={() => setActiveTab('autopilot')}
                      className="w-full text-center py-1.5 bg-white hover:bg-slate-50 hover:text-[#2563EB] text-slate-600 font-extrabold text-[11px] border border-slate-250/75 rounded-xl transition-all select-none cursor-pointer"
                    >
                      View Goal
                    </button>
                  </div>

                  {/* Profile Section */}
                  <div className="flex items-center justify-between border-t border-slate-100 pt-3 px-1.5 select-none text-left">
                    <div className="flex items-center gap-2.5 min-w-0">
                      <div className="h-8.5 w-8.5 rounded-full bg-indigo-50 border border-indigo-150 flex items-center justify-center text-[11px] font-black text-indigo-700 select-none">
                        JD
                      </div>
                      <div className="min-w-0">
                        <span className="font-extrabold text-slate-800 text-[11.5px] block truncate leading-tight">John Doe</span>
                        <span className="text-[10px] text-slate-450 block truncate leading-none mt-0.5">Business Owner</span>
                      </div>
                    </div>
                    <button
                      onClick={() => {
                        setViewMode('landing');
                        handleShowToast("Safely logged out of console session.");
                      }}
                      className="p-1.5 hover:bg-rose-50 text-slate-450 hover:text-rose-600 rounded-lg transition-colors cursor-pointer"
                      title="Sign Out"
                    >
                      <LogOut className="w-4 h-4" />
                    </button>
                  </div>

                </div>
              </aside>

              {/* Right Content Area: Topbar + Main Layout pages */}
              <section className="flex-1 flex flex-col justify-between max-w-full">
                
                {/* Topbar: Fixed size 72px heights, search layout, indicators */}
                <header className="h-18 bg-white border-b border-slate-200/85 px-6 sm:px-8 flex items-center justify-between z-10 shrink-0 select-none">
                  
                  {/* Dynamic Top bar Search matches design target */}
                  <div className="relative w-80 md:w-96">
                    <Search className="absolute left-3.5 top-2.5 w-4 h-4 text-slate-450" />
                    <input
                      type="text"
                      value={globalSearchTerm}
                      onChange={(e) => setGlobalSearchTerm(e.target.value)}
                      placeholder="Search anything... ⌘K"
                      className="w-full pl-9 px-4 py-2 border border-slate-200/90 rounded-xl text-xs bg-slate-50/50 text-slate-800 focus:outline-hidden focus:border-blue-400 focus:ring-4 focus:ring-blue-50"
                    />
                  </div>

                  {/* Database / Environment Status Badges */}
                  <div className="hidden md:flex items-center gap-2">
                    {!isSupabaseConfigured ? (
                      <span className="bg-amber-50 text-amber-700 border border-amber-200/60 font-mono font-bold px-2.5 py-1 text-[10px] rounded-full flex items-center gap-1.5 shadow-2xs select-none">
                        <span className="w-1.5 h-1.5 rounded-full bg-amber-500 animate-pulse" />
                        Setup Required
                      </span>
                    ) : demoMode ? (
                      <span className="bg-indigo-50 text-indigo-700 border border-indigo-200/60 font-mono font-bold px-2.5 py-1 text-[10px] rounded-full flex items-center gap-1.5 shadow-2xs select-none animate-pulse">
                        <span className="w-1.5 h-1.5 rounded-full bg-indigo-500 animate-ping" />
                        Demo Mode
                      </span>
                    ) : (
                      <>
                        <span className="bg-emerald-50 text-emerald-700 border border-emerald-200/60 font-mono font-bold px-2.5 py-1 text-[10px] rounded-full flex items-center gap-1.5 shadow-2xs select-none">
                          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                          Live Data Mode
                        </span>
                        <span className="bg-cyan-50 text-cyan-700 border border-cyan-200/60 font-mono font-bold px-2.5 py-1 text-[10px] rounded-full flex items-center gap-1.5 shadow-2xs select-none">
                          <span className="w-1.5 h-1.5 rounded-full bg-cyan-500 animate-pulse" />
                          Sandbox Connected
                        </span>
                      </>
                    )}
                  </div>

                  {/* Operational Controls and alerts notifications */}
                  <div className="flex items-center gap-4.5">
                    
                    {/* Help/Support info */}
                    <button className="p-2 bg-slate-50 hover:bg-slate-100 rounded-xl text-slate-450 hover:text-slate-700 transition-all cursor-pointer">
                      <HelpCircle className="w-4 h-4" />
                    </button>

                    {/* Alerts Bells dropdown */}
                    <div className="relative shrink-0">
                      <button
                        onClick={() => setIsNotifOpen(!isNotifOpen)}
                        className="p-2 bg-slate-50 hover:bg-slate-100 rounded-xl text-slate-450 hover:text-slate-700 transition-all cursor-pointer relative"
                      >
                        <Bell className="w-4 h-4" />
                        {notifications.length > 0 && (
                          <span className="absolute top-1.5 right-1.5 h-1.5 w-1.5 rounded-full bg-rose-500 ring-1 ring-white" />
                        )}
                      </button>

                      {isNotifOpen && (
                        <div className="absolute right-0 top-11 z-50 bg-white border border-slate-200 rounded-2xl p-4.5 w-76 shadow-2xl space-y-3 text-left">
                          <h4 className="text-[10px] font-black text-slate-800 border-b border-slate-100 pb-1.5 uppercase font-mono tracking-widest">Active operational notices</h4>
                          <div className="space-y-2 max-h-48 overflow-y-auto">
                            {notifications.map((notif, i) => (
                              <p key={i} className="text-[10.5px] text-slate-600 leading-normal font-medium">• {notif}</p>
                            ))}
                          </div>
                          <button
                            onClick={() => {
                              setNotifications([]);
                              setIsNotifOpen(false);
                            }}
                            className="w-full text-center py-1.5 bg-slate-50 hover:bg-slate-100 rounded-md border text-[10px] font-bold text-slate-500 cursor-pointer transition-colors"
                          >
                            Dismiss Alerts
                          </button>
                        </div>
                      )}
                    </div>

                    {/* Blue trigger button launches new manual task */}
                    <button
                      onClick={() => setIsNewTaskModalOpen(true)}
                      className="px-4 py-2 bg-[#2563EB] hover:bg-blue-700 text-white rounded-xl text-xs font-bold transition-all shadow-md shadow-blue-500/10 flex items-center gap-1.5 cursor-pointer select-none"
                    >
                      <Plus className="w-3.5 h-3.5" />
                      <span>New Task</span>
                    </button>

                  </div>
                </header>

                {/* Sub-panel content renderer workspace pages */}
                <div className="flex-1 p-6 md:p-8 overflow-y-auto max-w-full">
                  {renderActiveWorkspaceTab()}
                </div>

              </section>
            </motion.div>
          )}
        </AnimatePresence>
      </main>
    </div>
  );
}
