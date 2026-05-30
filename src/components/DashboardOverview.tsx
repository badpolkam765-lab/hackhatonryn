import React, { useState } from 'react';
import { motion } from 'motion/react';
import {
  TrendingUp,
  TrendingDown,
  Users,
  CheckCircle2,
  Bot,
  AlertTriangle,
  FileText,
  Plug,
  ArrowRight,
  Zap,
  Bell,
  Sparkles,
  HelpCircle,
  Lightbulb,
  CheckSquare,
  Search,
  Command,
  ArrowUpRight,
  User,
  ExternalLink,
  DollarSign
} from 'lucide-react';
import { AIAgent, BusinessGoal, StrategyStep, ActivityLog, ApprovalRequest } from '../types';
import { Task } from './TasksPage';
import { Campaign } from './MarketingPage';

interface DashboardOverviewProps {
  goal: BusinessGoal;
  strategy: StrategyStep[];
  logs: ActivityLog[];
  approvals: ApprovalRequest[];
  analytics: {
    revenue: number;
    newCustomers: number;
    activeLeads: number;
    tasksCompleted: number;
    agentEfficiency: number;
  };
  onApproveRequest: (id: string) => void;
  onNavigateToTab: (tab: string) => void;
  agents: AIAgent[];
  tasks: Task[];
  setTasks: React.Dispatch<React.SetStateAction<Task[]>>;
  campaigns: Campaign[];
  onApplyAIRecommendation: () => void;
}

export default function DashboardOverview({
  goal,
  strategy,
  logs,
  approvals,
  analytics,
  onApproveRequest,
  onNavigateToTab,
  agents,
  tasks,
  setTasks,
  campaigns,
  onApplyAIRecommendation
}: DashboardOverviewProps) {

  // Selected filters
  const [tasksFilter, setTasksFilter] = useState<'All' | 'High' | 'Medium'>('All');

  // Chart state (custom tooltip hover simulation)
  const [hoveredPointId, setHoveredPointId] = useState<number | null>(4); // default May 16

  const handleToggleTask = (taskId: string) => {
    setTasks(prev => prev.map(t => {
      if (t.id === taskId) {
        const nextStatus = t.status === 'Done' ? 'Planning' : 'Done';
        return { ...t, status: nextStatus };
      }
      return t;
    }));
  };

  const dashboardTasks = tasks.filter(t => {
    if (tasksFilter === 'All') return true;
    return t.priority === tasksFilter;
  }).slice(0, 5);

  const getPriorityBadgeStyle = (priority: Task['priority']) => {
    switch (priority) {
      case 'High': return 'bg-rose-50 text-rose-700 border-rose-100';
      case 'Medium': return 'bg-amber-50 text-amber-700 border-amber-105';
      case 'Low': return 'bg-slate-50 text-slate-650 border-slate-150';
    }
  };

  // Chart details coordinate points list
  const chartPoints = [
    { day: "May 10", value: 18450, x: 5, y: 75 },
    { day: "May 12", value: 24100, x: 23, y: 60 },
    { day: "May 14", value: 19800, x: 41, y: 70 },
    { day: "May 16", value: 32450, x: 59, y: 25 },
    { day: "May 18", value: 28900, x: 77, y: 40 },
    { day: "May 20", value: 38200, x: 95, y: 10 }
  ];

  return (
    <div className="space-y-6">

      {/* Hero Greeting Section */}
      <div className="flex flex-col sm:flex-row justify-between items-start gap-4">
        <div className="text-left">
          <h2 className="text-2xl sm:text-3xl font-black text-slate-905 tracking-tight">Good morning, John 👋</h2>
          <p className="text-xs sm:text-sm text-slate-400 mt-1 font-medium font-sans">Here’s what your AI workforce achieved while you were away.</p>
        </div>
      </div>

      {/* KPI Cards Row (Row of 4 matching reference styling) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        
        {/* KPI 1: Revenue */}
        <div className="p-5 bg-white border border-slate-200 rounded-3xl shadow-xs relative overflow-hidden flex flex-col justify-between h-36 text-left">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-bold text-slate-400 uppercase tracking-widest font-mono">Revenue This Month</span>
            <span className="text-[10px] font-extrabold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-lg border border-emerald-100 flex items-center gap-0.5">
              ↑ 18.6%
            </span>
          </div>
          <div className="mt-2">
            <div className="text-2xl sm:text-3xl font-black text-slate-850 font-mono">
              Rp{(analytics.revenue).toLocaleString('id-ID')}
            </div>
            <p className="text-[10px] text-slate-400 mt-1 font-medium">vs Rp85.400.000 last month</p>
          </div>
          {/* Micro sparkline */}
          <div className="absolute bottom-0 left-0 right-0 h-8 opacity-40">
            <svg className="w-full h-full" viewBox="0 0 100 20" preserveAspectRatio="none">
              <path d="M 0 18 Q 20 8, 40 14 T 80 5 T 100 2 L 100 20 L 0 20 Z" fill="#2563eb" fillOpacity="0.1" />
              <path d="M 0 18 Q 20 8, 40 14 T 80 5 T 100 2" fill="none" stroke="#2563eb" strokeWidth="1.5" />
            </svg>
          </div>
        </div>

        {/* KPI 2: New Customers */}
        <div className="p-5 bg-white border border-slate-200 rounded-3xl shadow-xs relative overflow-hidden flex flex-col justify-between h-36 text-left">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-bold text-slate-400 uppercase tracking-widest font-mono">New Customers</span>
            <span className="text-[10px] font-extrabold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-lg border border-emerald-100 flex items-center gap-0.5">
              ↑ 14.3%
            </span>
          </div>
          <div className="mt-2">
            <div className="text-2xl sm:text-3xl font-black text-slate-850 font-mono">
              {analytics.newCustomers.toLocaleString()}
            </div>
            <p className="text-[10px] text-slate-400 mt-1 font-medium font-sans">Active in CRM pipelines</p>
          </div>
          {/* Micro sparkline */}
          <div className="absolute bottom-0 left-0 right-0 h-8 opacity-40">
            <svg className="w-full h-full" viewBox="0 0 100 20" preserveAspectRatio="none">
              <path d="M 0 15 Q 15 5, 35 15 T 70 8 T 100 4 L 100 20 L 0 20 Z" fill="#7C3AED" fillOpacity="0.1" />
              <path d="M 0 15 Q 15 5, 35 15 T 70 8 T 100 4" fill="none" stroke="#7C3AED" strokeWidth="1.5" />
            </svg>
          </div>
        </div>

        {/* KPI 3: Tasks Completed */}
        <div className="p-5 bg-white border border-slate-200 rounded-3xl shadow-xs relative overflow-hidden flex flex-col justify-between h-36 text-left">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-bold text-slate-400 uppercase tracking-widest font-mono">Tasks Completed</span>
            <span className="text-[10px] font-extrabold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-lg border border-emerald-100 flex items-center gap-0.5">
              ↑ 23.1%
            </span>
          </div>
          <div className="mt-2">
            <div className="text-2xl sm:text-3xl font-black text-slate-850 font-mono">
              {analytics.tasksCompleted}
            </div>
            <p className="text-[10px] text-slate-400 mt-1 font-medium font-sans">Triggered by AI dispatch</p>
          </div>
          {/* Micro sparkline */}
          <div className="absolute bottom-0 left-0 right-0 h-8 opacity-40">
            <svg className="w-full h-full" viewBox="0 0 100 20" preserveAspectRatio="none">
              <path d="M 0 18 Q 25 15, 50 5 T 100 12 L 100 20 L 0 20 Z" fill="#16A34A" fillOpacity="0.1" />
              <path d="M 0 18 Q 25 15, 50 5 T 100 12" fill="none" stroke="#16A34A" strokeWidth="1.5" />
            </svg>
          </div>
        </div>

        {/* KPI 4: Active Agents */}
        <div className="p-5 bg-white border border-slate-200 rounded-3xl shadow-xs relative overflow-hidden flex flex-col justify-between h-36 text-left">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-bold text-slate-400 uppercase tracking-widest font-mono">Active Agents</span>
            <span className="text-[10px] font-extrabold text-indigo-600 bg-indigo-50 px-2 py-0.5 text-center rounded-lg border border-indigo-120">
              Live
            </span>
          </div>
          <div className="mt-2">
            <div className="text-2xl sm:text-3xl font-black text-slate-850 font-mono">
              6 / 6
            </div>
            <p className="text-[10px] text-emerald-605 mt-1 font-semibold flex items-center gap-1">
              <span className="h-2 w-2 rounded-full bg-emerald-500 animate-ping" />
              <span>All systems operational</span>
            </p>
          </div>
          {/* Micro sparkline */}
          <div className="absolute bottom-0 left-0 right-0 h-8 opacity-40">
            <svg className="w-full h-full" viewBox="0 0 100 20" preserveAspectRatio="none">
              <path d="M 0 10 Q 30 18, 60 5 T 100 15 L 100 20 L 0 20 Z" fill="#2563eb" fillOpacity="0.08" />
              <path d="M 0 10 Q 30 18, 60 5 T 100 15" fill="none" stroke="#2563eb" strokeWidth="1.5" />
            </svg>
          </div>
        </div>

      </div>

      {/* Middle Layout Block */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Module A: Agent Activity (Left, 5 cols) */}
        <div className="lg:col-span-5 bg-white border border-slate-200 rounded-3xl p-6 shadow-xs flex flex-col justify-between text-left h-[420px]">
          <div>
            <div className="flex justify-between items-center border-b border-slate-100 pb-3.5 mb-4">
              <div className="flex items-center gap-2">
                <h3 className="text-sm sm:text-base font-extrabold text-slate-805">Agent Activity</h3>
                <span className="inline-flex h-2 w-2 rounded-full bg-emerald-500 ring-4 ring-emerald-50 animate-pulse" />
              </div>
              <span className="text-[10px] font-bold text-slate-400 font-mono uppercase tracking-widest">Operator Realtime Log</span>
            </div>

            <div className="space-y-4 max-h-[280px] overflow-y-auto pr-1">
              {agents.map((agent) => (
                <div key={agent.id} className="flex gap-3.5 items-start text-xs border-b border-slate-50 pb-2.5 last:border-b-0">
                  <div className="relative shrink-0">
                    <div className="h-7.5 w-7.5 rounded-full bg-slate-50 border border-slate-200 flex items-center justify-center font-bold text-slate-700">
                      {agent.name[0]}
                    </div>
                    <span className="absolute bottom-0.5 right-0.5 h-1.5 w-1.5 rounded-full bg-emerald-500 border border-white" />
                  </div>
                  <div className="flex-1 space-y-0.5 min-w-0">
                    <div className="flex justify-between items-baseline gap-2">
                      <span className="font-extrabold text-slate-800 font-mono text-[11px] truncate uppercase leading-none">
                        {agent.name} <span className="text-slate-400 font-normal">({agent.role.split(' ')[0]})</span>
                      </span>
                      <span className="text-[9px] text-slate-400 font-mono">Active</span>
                    </div>
                    <p className="text-[11px] text-slate-550 leading-relaxed font-sans truncate pr-2">
                      {agent.currentTask}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <button
            onClick={() => onNavigateToTab('agents')}
            className="w-full py-2 bg-slate-50 hover:bg-slate-100 text-slate-650 hover:text-slate-900 border border-slate-200 font-bold text-xs rounded-xl flex items-center justify-center gap-1 mt-4 transition-all cursor-pointer"
          >
            <span>View all dynamic activity</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Module B: Business Overview Chart (Right, 7 cols) */}
        <div className="lg:col-span-7 bg-white border border-slate-200 rounded-3xl p-6 shadow-xs flex flex-col justify-between text-left h-[420px]">
          <div>
            <div className="flex justify-between items-start border-b border-slate-100 pb-3 mb-4 gap-2">
              <div>
                <h3 className="text-sm sm:text-base font-extrabold text-slate-805">Business Overview</h3>
                <p className="text-[10px] text-slate-400 font-sans mt-0.5 font-medium">Auto-generated margin calculations and revenue trends.</p>
              </div>
              <select className="text-[11px] font-bold font-mono border border-slate-250 py-1.5 px-3 rounded-xl bg-slate-50 text-slate-700 select-none">
                <option value="This Month">This Month</option>
                <option value="Last 30 Days">Last 30 Days</option>
                <option value="Quarterly">Q2 Operational Period</option>
              </select>
            </div>

            {/* KPI grid subheader representing spreadsheet parameters */}
            <div className="grid grid-cols-4 gap-3 border-b border-slate-100 pb-3.5 mb-4 text-xs font-mono">
              <div>
                <span className="text-[9px] text-slate-400 uppercase tracking-widest block font-sans">Revenue</span>
                <span className="font-extrabold text-slate-800 text-[11px] sm:text-xs">Rp{analytics.revenue.toLocaleString('id-ID')}</span>
                <span className="text-[9px] text-emerald-600 block font-semibold mt-0.5">↑ 18.6%</span>
              </div>
              <div>
                <span className="text-[9px] text-slate-400 uppercase tracking-widest block font-sans">Expenses</span>
                <span className="font-extrabold text-slate-805 text-[11px] sm:text-xs">Rp24.500.000</span>
                <span className="text-[9px] text-rose-600 block font-semibold mt-0.5">↓ 4.3%</span>
              </div>
              <div>
                <span className="text-[9px] text-slate-400 uppercase tracking-widest block font-sans">Profit</span>
                <span className="font-extrabold text-emerald-650 text-[11px] sm:text-xs">
                  Rp{(analytics.revenue - 24500000).toLocaleString('id-ID')}
                </span>
                <span className="text-[9px] text-emerald-600 block font-semibold mt-0.5">↑ 23.8%</span>
              </div>
              <div>
                <span className="text-[9px] text-slate-400 uppercase tracking-widest block font-sans">Profit Margin</span>
                <span className="font-extrabold text-indigo-650 text-[11px] sm:text-xs">
                  {(((analytics.revenue - 24500000) / analytics.revenue) * 100).toFixed(1)}%
                </span>
                <span className="text-[9px] text-indigo-600 block font-semibold mt-0.5">↑ 3.6%</span>
              </div>
            </div>

            {/* Area Chart with custom interactive hover coordinates */}
            <div className="h-44 w-full relative pt-2">
              <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
                <defs>
                  <linearGradient id="overlayGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#2563eb" stopOpacity="0.15" />
                    <stop offset="100%" stopColor="#2563eb" stopOpacity="0" />
                  </linearGradient>
                </defs>
                {/* Horizontal gridlines */}
                <line x1="0" y1="20" x2="100" y2="20" stroke="#f1f5f9" strokeWidth="1" />
                <line x1="0" y1="50" x2="100" y2="50" stroke="#f1f5f9" strokeWidth="1" />
                <line x1="0" y1="80" x2="100" y2="80" stroke="#f1f5f9" strokeWidth="1" />

                {/* Fill Path */}
                <path
                  d="M 5 75 C 15 70, 20 60, 23 60 C 35 60, 38 70, 41 70 C 53 70, 56 25, 59 25 C 71 25, 74 40, 77 40 C 89 40, 92 10, 95 10 L 95 95 L 5 95 Z"
                  fill="url(#overlayGrad)"
                />

                {/* Line Path */}
                <path
                  d="M 5 75 C 15 70, 20 60, 23 60 C 35 60, 38 70, 41 70 C 53 70, 56 25, 59 25 C 71 25, 74 40, 77 40 C 89 40, 92 10, 95 10"
                  fill="none"
                  stroke="#2563eb"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                />

                {/* Vertical indicator line behind hover */}
                {hoveredPointId !== null && (
                  <line
                    x1={chartPoints[hoveredPointId].x}
                    y1="10"
                    x2={chartPoints[hoveredPointId].x}
                    y2="95"
                    stroke="#2563eb"
                    strokeWidth="1"
                    strokeDasharray="4 4"
                  />
                )}
              </svg>

              {/* Pin Coordinates interactive buttons */}
              {chartPoints.map((p, idx) => (
                <button
                  key={idx}
                  onMouseEnter={() => setHoveredPointId(idx)}
                  className="absolute p-0 border-0 focus:outline-hidden"
                  style={{
                    left: `${p.x}%`,
                    top: `${p.y}%`,
                    transform: 'translate(-50%, -50%)',
                    width: '14px',
                    height: '14px'
                  }}
                >
                  <span className={`block w-3.5 h-3.5 rounded-full border-2 bg-white transition-all cursor-pointer ${
                    hoveredPointId === idx ? 'border-indigo-650 ring-4 ring-indigo-50 scale-120' : 'border-[#2563EB]'
                  }`} />
                </button>
              ))}

              {/* Floating Tooltip matching Pin coordinates */}
              {hoveredPointId !== null && (
                <div
                  className="absolute bg-[#0F172A] text-white p-2.5 rounded-xl text-[10px] font-bold font-mono shadow-xl transition-all duration-150 border-0 z-10 shrink-0 text-left"
                  style={{
                    left: `${Math.min(Math.max(chartPoints[hoveredPointId].x, 15), 85)}%`,
                    top: `${Math.max(chartPoints[hoveredPointId].y - 35, 10)}%`,
                    transform: 'translateX(-50%)'
                  }}
                >
                  <div>{chartPoints[hoveredPointId].day}</div>
                  <div className="text-[#38BDF8] mt-0.5">Rp{(chartPoints[hoveredPointId].value * 1000).toLocaleString('id-ID')}</div>
                </div>
              )}
            </div>

            {/* X Axis bottom coordinate markers */}
            <div className="flex justify-between text-[10px] text-slate-400 font-mono mt-1 pr-4 pl-4 select-none">
              <span>May 10</span>
              <span>May 12</span>
              <span>May 14</span>
              <span>May 16</span>
              <span>May 18</span>
              <span>May 20</span>
            </div>
          </div>
        </div>

      </div>

      {/* Bottom Layout Block */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Module C: Tasks checklist panel (Left, 4 cols) */}
        <div className="lg:col-span-4 bg-white border border-slate-200 rounded-3xl p-6 shadow-xs flex flex-col justify-between text-left h-[440px]">
          <div>
            <div className="flex justify-between items-center border-b border-slate-100 pb-3 mb-4 gap-2">
              <h3 className="text-sm sm:text-base font-extrabold text-slate-805">Tasks</h3>
              <select
                value={tasksFilter}
                onChange={(e) => setTasksFilter(e.target.value as any)}
                className="text-[10px] font-bold font-mono border border-slate-250 py-1 px-2.5 rounded-xl bg-slate-50 text-slate-550 select-none"
              >
                <option value="All">All Tasks</option>
                <option value="High">🔴 High</option>
                <option value="Medium">🟡 Medium</option>
              </select>
            </div>

            <div className="space-y-3.5 max-h-[300px] overflow-y-auto pr-1">
              {dashboardTasks.length === 0 ? (
                <div className="py-12 text-center text-slate-400 text-xs font-semibold">
                  No matching tasks found.
                </div>
              ) : (
                dashboardTasks.map((t) => (
                  <div key={t.id} className="flex gap-3 items-start text-xs border-b border-slate-50 pb-2">
                    <button
                      onClick={() => handleToggleTask(t.id)}
                      className="mt-0.5 h-4.5 w-4.5 rounded-full border border-slate-350 hover:border-blue-550 shrink-0 flex items-center justify-center transition-all bg-white cursor-pointer"
                    >
                      {t.status === 'Done' && (
                        <div className="h-2.5 w-2.5 rounded-full bg-emerald-555" />
                      )}
                    </button>
                    <div className="flex-1 min-w-0">
                      <span className={`font-bold block text-slate-800 leading-tight ${t.status === 'Done' ? 'line-through text-slate-400' : ''}`}>
                        {t.title}
                      </span>
                      <div className="flex justify-between items-center text-[10px] text-slate-450 mt-1 leading-none font-mono font-bold">
                        <span>@{t.agentName.split(' ')[0]}</span>
                        <span className={`inline-block px-1.5 py-0.5 rounded text-[8.5px] border leading-none uppercase ${getPriorityBadgeStyle(t.priority)}`}>
                          {t.priority}
                        </span>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>

          <button
            onClick={() => onNavigateToTab('tasks')}
            className="w-full py-2 bg-slate-50 hover:bg-slate-100 text-slate-600 hover:text-slate-900 border border-slate-200 font-bold text-xs rounded-xl flex items-center justify-center gap-1 mt-4 transition-all cursor-pointer"
          >
            <span>View all task queue</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Module D: Top Performing Campaigns (Middle, 4 cols) */}
        <div className="lg:col-span-4 bg-white border border-slate-200 rounded-3xl p-6 shadow-xs flex flex-col justify-between text-left h-[440px]">
          <div>
            <div className="flex justify-between items-center border-b border-slate-100 pb-3 mb-4">
              <h3 className="text-sm sm:text-base font-extrabold text-slate-805">Top Campaigns</h3>
              <span className="text-[10px] font-bold text-indigo-600 bg-indigo-50 border border-indigo-100 px-2 py-0.5 rounded font-mono">This Month</span>
            </div>

            <div className="space-y-4 max-h-[300px] overflow-y-auto pr-1">
              {campaigns.slice(0, 4).map((c) => (
                <div key={c.id} className="flex justify-between items-center text-xs border-b border-slate-50 pb-3 last:border-0 last:pb-0">
                  <div className="space-y-0.5 min-w-0">
                    <span className="font-extrabold text-slate-850 block truncate pr-2">
                      {c.name}
                    </span>
                    <span className="text-[10px] text-slate-450 block font-mono font-bold">
                      {c.channel} • Launched {c.launchedDaysAgo}d ago
                    </span>
                  </div>
                  <div className="text-right font-mono shrink-0">
                    <span className="font-black text-slate-800 block text-[11px] sm:text-xs">
                      Rp{c.revenue.toLocaleString('id-ID')}
                    </span>
                    <span className="text-[10px] font-bold text-emerald-600 leading-none">
                      ↑ {c.conversions}%
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <button
            onClick={() => onNavigateToTab('marketing')}
            className="w-full py-2 bg-slate-50 hover:bg-slate-100 text-slate-600 hover:text-slate-900 border border-slate-200 font-bold text-xs rounded-xl flex items-center justify-center gap-1 mt-4 transition-all cursor-pointer"
          >
            <span>View all campaigns</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Module E: AI Insights & Recommendation (Right, 4 cols) */}
        <div className="lg:col-span-4 flex flex-col gap-5 justify-between h-[440px]">
          
          {/* Purple Container matching visual style perfectly */}
          <div className="bg-gradient-to-br from-indigo-900 to-indigo-950 text-white rounded-3xl p-6 shadow-sm flex-1 text-left relative overflow-hidden flex flex-col justify-between">
            <div className="absolute top-[-30px] right-[-30px] text-indigo-800/25 pointer-events-none">
              <Lightbulb className="w-32 h-32" />
            </div>

            <div className="space-y-5">
              <div className="flex items-center gap-2">
                <div className="p-1.5 bg-indigo-50/10 rounded-xl border border-indigo-50/20">
                  <Lightbulb className="w-4.5 h-4.5 text-indigo-300 animate-pulse" />
                </div>
                <span className="text-[10px] font-black uppercase tracking-widest text-indigo-350 font-mono">Astra Live Insights</span>
              </div>

              <div>
                <h4 className="text-sm font-extrabold leading-relaxed pr-6 text-indigo-50">
                  Sales increased 18% after the summer campaign launch.
                </h4>
                <p className="text-[11.5px] text-indigo-200 mt-2.5 leading-relaxed font-semibold">
                  Recommended action: Increase follow-up frequency of warm abandoned checkout leads over WhatsApp by 20%.
                </p>
              </div>
            </div>

            <button
              onClick={onApplyAIRecommendation}
              className="w-full py-2.5 bg-white hover:bg-indigo-50 text-indigo-950 font-black text-xs rounded-xl shadow-md transition-all cursor-pointer flex items-center justify-center gap-1.5 select-none"
            >
              <Zap className="w-3.5 h-3.5 text-indigo-700 fill-indigo-700" />
              <span>Apply Recommendation</span>
            </button>
          </div>

          {/* Quick Notification alert underneath */}
          <div className="border border-slate-200 bg-white rounded-3xl p-5 shadow-xs flex justify-between items-center text-left">
            <div className="flex items-start gap-3 text-xs leading-normal">
              <div className="mt-0.5 p-1.5 rounded-lg bg-orange-50 border border-orange-100 flex items-center justify-center text-orange-600">
                <Bell className="w-4 h-4 text-orange-500 animate-pulse" />
              </div>
              <div>
                <span className="font-extrabold text-slate-800 block">Approval request pending:</span>
                <p className="text-[11px] text-slate-500 font-medium">Summer discount structure waiting for owner signature</p>
              </div>
            </div>
            
            <button
              onClick={() => onNavigateToTab('approvals')}
              className="p-1.5 hover:bg-slate-100 rounded-xl"
            >
              <ArrowRight className="w-4 h-4 text-slate-500" />
            </button>
          </div>

        </div>

      </div>

      {/* Log Feed Monitor at bottom of dashboard */}
      <div className="p-6 bg-white border border-slate-200 rounded-3xl shadow-xs text-left">
        <div className="flex justify-between items-center border-b border-slate-100 pb-3 mb-4">
          <h4 className="text-xs sm:text-sm font-extrabold text-slate-800 flex items-center gap-2">
            <FileText className="w-4.5 h-4.5 text-slate-500" /> Executive System Audit Log Feed
          </h4>
          <span className="text-[9px] font-black text-emerald-700 bg-emerald-50 border border-emerald-110 px-2 py-0.5 rounded uppercase font-mono tracking-widest flex items-center gap-1">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-ping" />
            Venture Secure Channels
          </span>
        </div>

        <div className="space-y-3 max-h-[140px] overflow-y-auto pr-1">
          {logs.slice(0, 5).map((log) => (
            <div key={log.id} className="flex gap-3 items-start text-xs font-mono">
              <span className={`h-1.5 w-1.5 rounded-full shrink-0 mt-1.5 ${
                log.type === 'success' ? 'bg-emerald-500' :
                log.type === 'error' ? 'bg-rose-500 animate-pulse' :
                log.type === 'warning' ? 'bg-amber-400' : 'bg-slate-400'
              }`} />
              <div className="flex-1 flex justify-between gap-4 items-start text-[11px]">
                <div>
                  <span className="font-bold text-slate-700 block sm:inline mr-2">{log.agentName}:</span>
                  <span className="text-slate-500 leading-normal">{log.action}</span>
                </div>
                <span className="text-[10px] text-slate-400 shrink-0">{log.timestamp}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
}
