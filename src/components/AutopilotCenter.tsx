import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Sparkles,
  Bot,
  AlertTriangle,
  Clock,
  TrendingUp,
  Brain,
  Handshake,
  Megaphone,
  Headphones,
  Wallet,
  BarChart3,
  CheckCircle2,
  Lock,
  ArrowRight,
  ShieldAlert,
  Loader2,
  RefreshCw,
  Search,
  Database,
  BookOpen,
  Users,
  CheckSquare,
  Activity
} from 'lucide-react';
import { AIAgent, BusinessGoal, StrategyStep } from '../types';

interface AutopilotCenterProps {
  agents: AIAgent[];
  onTriggerSimulation: (customGoal: string, mode: 'manual' | 'assisted' | 'autopilot') => void;
  activeGoal: BusinessGoal;
  activeStrategy: StrategyStep[];
  lastMcpContext?: any[];
}

export default function AutopilotCenter({
  agents,
  onTriggerSimulation,
  activeGoal,
  activeStrategy,
  lastMcpContext = []
}: AutopilotCenterProps) {
  const [goalText, setGoalText] = useState(activeGoal.title);
  const [execMode, setExecMode] = useState<'manual' | 'assisted' | 'autopilot'>('assisted');
  const [isGenerating, setIsGenerating] = useState(false);
  const [simulationPrompt, setSimulationPrompt] = useState<string | null>(null);

  const goalPresets = [
    {
      title: "Increase SaaS sales by 30% via summer bundle",
      text: "Increase monthly revenue by 30% through seasonal bundles and high-intent customer follow-ups"
    },
    {
      title: "Engage and recover lost shopping carts",
      text: "Recover 20% on abandoned shopping carts by initiating autonomous WhatsApp follow-up vouchers"
    },
    {
      title: "Double newsletter subscription renewals",
      text: "Optimize quarterly renewals on Enterprise customers with proactive SLA audits sent via email"
    },
    {
      title: "Reactivate inactive custom cohorts",
      text: "Target and reactivate idle user cohorts from April with 15% discount incentive campaigns."
    }
  ];

  const handleSubmitGoal = (e: React.FormEvent) => {
    e.preventDefault();
    if (!goalText.trim()) return;

    setIsGenerating(true);
    setSimulationPrompt("Thinking: Analysing corporate context parameters...");
    
    // Animate and cycle through the requested 6 AI states
    setTimeout(() => {
      setSimulationPrompt("Planning: Translating objectives into operational strategy...");
      setTimeout(() => {
        setSimulationPrompt("Delegating: Dispatching specialist agent instances...");
        setTimeout(() => {
          const isHighRisk = /discount|refund|budget/i.test(goalText.toLowerCase());
          setSimulationPrompt(isHighRisk ? "Waiting Approval: Evaluating compliance risk limits..." : "Executing: Disbursing sandbox actions autonomously...");
          setTimeout(() => {
            setSimulationPrompt("Completed: Finalizing synchronized ledger parameters...");
            setTimeout(() => {
              onTriggerSimulation(goalText, execMode);
              setIsGenerating(false);
              setSimulationPrompt(null);
            }, 800);
          }, 800);
        }, 800);
      }, 800);
    }, 800);
  };

  const getAgentColorBg = (avatar: string) => {
    switch (avatar) {
      case 'Brain': return 'bg-indigo-50 border-indigo-100 text-indigo-700';
      case 'Handshake': return 'bg-emerald-50 border-emerald-100 text-emerald-700';
      case 'Megaphone': return 'bg-rose-50 border-rose-100 text-rose-700';
      case 'Headphones': return 'bg-cyan-50 border-cyan-100 text-cyan-700';
      case 'Wallet': return 'bg-amber-50 border-amber-100 text-amber-700';
      default: return 'bg-slate-50 border-slate-100 text-slate-700';
    }
  };

  const getAgentIcon = (id: string, avatar: string) => {
    switch (avatar) {
      case 'Brain': return <Brain className="w-4 h-4 text-indigo-600" />;
      case 'Handshake': return <Handshake className="w-4 h-4 text-emerald-600" />;
      case 'Megaphone': return <Megaphone className="w-4 h-4 text-rose-600" />;
      case 'Headphones': return <Headphones className="w-4 h-4 text-cyan-600" />;
      case 'Wallet': return <Wallet className="w-4 h-4 text-amber-600" />;
      case 'BarChart3': return <BarChart3 className="w-4 h-4 text-indigo-600" />;
      default: return <Bot className="w-4 h-4 text-slate-600" />;
    }
  };

  return (
    <div className="space-y-6">
      {/* Intro Header */}
      <div>
        <h2 className="text-xl md:text-2xl font-extrabold text-slate-800 tracking-tight">Business Autopilot Workspace</h2>
        <p className="text-xs text-slate-500 mt-1">
          Specify a high-level corporate target. Our multi-agent neural workforce will structure, balance, and initiate execution pipelines.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Playbook creator & input widget */}
        <div className="lg:col-span-2 space-y-6">
          <div className="p-6 bg-white border border-slate-200/80 rounded-3xl shadow-xs space-y-5">
            <h3 className="text-sm font-bold text-slate-800 flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-indigo-500 animate-pulse" /> Define Business Outcome
            </h3>

            <form onSubmit={handleSubmitGoal} className="space-y-4">
              <div className="relative">
                <textarea
                  value={goalText}
                  onChange={(e) => setGoalText(e.target.value)}
                  placeholder="Tell your AI team what business outcome you want to achieve..."
                  rows={4}
                  className="w-full rounded-2xl border border-slate-200 p-4 text-sm text-slate-800 focus:outline-hidden focus:border-indigo-500 focus:ring-4 focus:ring-indigo-100 bg-linear-to-b from-white to-[#F8FBFF]"
                  required
                />
              </div>

              {/* Quick outcome seeds */}
              <div className="space-y-2">
                <span className="text-[10px] font-black uppercase tracking-widest text-slate-400 font-mono font-bold">Suggested Outcomes</span>
                <div className="flex flex-wrap gap-2">
                  {goalPresets.map((preset, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => setGoalText(preset.text)}
                      className="px-3 py-1.5 rounded-full bg-slate-50/80 border border-slate-200 hover:border-indigo-400 hover:bg-indigo-50/20 text-xs text-slate-600 transition-all cursor-pointer whitespace-nowrap"
                    >
                      {preset.title}
                    </button>
                  ))}
                </div>
              </div>

              {/* Mode Policy Selector card */}
              <div className="pt-4 border-t border-slate-100">
                <span className="text-[10px] font-black uppercase tracking-widest text-slate-400 font-mono block mb-2 font-bold">Execution Safety Guidelines</span>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div
                    onClick={() => setExecMode('manual')}
                    className={`p-3.5 rounded-xl border text-left cursor-pointer transition-all ${
                      execMode === 'manual'
                        ? 'bg-blue-50/50 border-blue-500 shadow-xs'
                        : 'bg-white border-slate-200 hover:bg-slate-50'
                    }`}
                  >
                    <div className="text-xs font-bold text-slate-800">Manual Operations</div>
                    <p className="text-[10px] text-slate-500 mt-1 leading-tight">AI agents draft strategies only. No autonomous checks or updates without prior click.</p>
                  </div>

                  <div
                    onClick={() => setExecMode('assisted')}
                    className={`p-3.5 rounded-xl border text-left cursor-pointer transition-all ${
                      execMode === 'assisted'
                        ? 'bg-indigo-50/50 border-indigo-500 shadow-xs'
                        : 'bg-white border-slate-200 hover:bg-slate-50'
                    }`}
                  >
                    <div className="text-xs font-bold text-indigo-700">Assisted Execution</div>
                    <p className="text-[10px] text-slate-500 mt-1 leading-tight">All standard activities execute automatically. Financial drops or emails hold for sign-off.</p>
                  </div>

                  <div
                    onClick={() => setExecMode('autopilot')}
                    className={`p-3.5 rounded-xl border text-left cursor-pointer transition-all ${
                      execMode === 'autopilot'
                        ? 'bg-emerald-50/50 border-emerald-500 shadow-xs'
                        : 'bg-white border-slate-200 hover:bg-slate-50'
                    }`}
                  >
                    <div className="text-xs font-bold text-emerald-800">Full Autopilot</div>
                    <p className="text-[10px] text-slate-500 mt-1 leading-tight">AI workforce plans, validates margins, sends emails, and resolves tickets 24/7 autonomously.</p>
                  </div>
                </div>
              </div>

              {/* Trigger Operation */}
              <div className="pt-1.5 flex justify-end">
                <button
                  type="submit"
                  disabled={isGenerating}
                  className="px-6 py-3 bg-gradient-to-r from-blue-600 to-indigo-600 text-white hover:shadow-lg hover:shadow-indigo-600/20 text-xs font-extrabold rounded-xl transition-all cursor-pointer flex items-center gap-2"
                >
                  {isGenerating ? (
                    <>
                      <Loader2 className="w-3.5 h-3.5 animate-spin" />
                      <span>{simulationPrompt}</span>
                    </>
                  ) : (
                    <>
                      <span>Generate Campaign Plan</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>

          {/* Render Active Strategy Layout */}
          <div className="p-6 bg-white border border-slate-200/80 rounded-3xl shadow-xs space-y-4">
            <h4 className="text-sm font-bold text-slate-800 flex items-center gap-2 border-b border-slate-100 pb-3">
              <RefreshCw className="w-4 h-4 text-indigo-500" /> Active Campaign Blueprint Steps
            </h4>

            <div className="space-y-4">
              {activeStrategy.map((step, idx) => {
                const assignedAgent = agents.find(a => a.id === step.assignedAgentId);
                return (
                  <div key={step.id} className="flex gap-4 p-4 rounded-2xl bg-slate-50/50 border border-slate-100 relative overflow-hidden">
                    <span className="flex-none h-6 w-6 rounded-full bg-slate-100 text-[10px] font-bold text-slate-600 flex items-center justify-center border border-slate-200">
                      {idx + 1}
                    </span>
                    <div className="flex-1 space-y-1">
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1.5">
                        <h5 className="text-xs font-extrabold text-slate-800">
                          {step.title}
                        </h5>
                        <div className="flex items-center gap-2">
                          {assignedAgent && (
                            <span className="inline-flex items-center gap-1 text-[10px] font-bold font-mono text-slate-500 leading-none mr-2">
                              {getAgentIcon(assignedAgent.id, assignedAgent.avatar)}
                              {assignedAgent.name}
                            </span>
                          )}
                          <span className={`text-[9px] font-black px-2 py-0.5 rounded font-mono ${
                            step.status === 'completed' ? 'bg-emerald-50 text-emerald-700 border border-emerald-100' :
                            step.status === 'waiting_approval' ? 'bg-amber-50 text-amber-700 border border-amber-100 animate-pulse' :
                            'bg-slate-100 text-slate-600 border border-slate-200'
                          }`}>
                            {step.status.toUpperCase()}
                          </span>
                        </div>
                      </div>
                      <p className="text-[11px] text-slate-500 leading-relaxed font-mono">
                        {step.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Predictive metrics & allocated agents panel */}
        <div className="space-y-6">
          {/* Context Retrieved Panel */}
          <div className="p-6 bg-linear-to-br from-indigo-900 via-slate-900 to-indigo-950 text-white rounded-3xl shadow-md border border-indigo-500/30 space-y-4">
            <div className="flex items-center justify-between border-b border-indigo-500/20 pb-3">
              <h4 className="text-xs font-bold font-mono tracking-widest text-indigo-300 uppercase flex items-center gap-2">
                <Database className="w-4 h-4 text-indigo-400" /> Context Retrieved
              </h4>
              <span className="text-[9px] font-bold uppercase font-mono px-1.5 py-0.5 rounded bg-indigo-500/20 text-indigo-200 border border-indigo-500/30">
                Elastic MCP Active
              </span>
            </div>

            <p className="text-[10px] text-slate-300 leading-relaxed font-sans">
              Business intelligence grounded via the Partner Elastic Model Context Protocol prior to Gemini reasoning.
            </p>

            {lastMcpContext.length > 0 ? (
              <div className="space-y-2.5 max-h-64 overflow-y-auto pr-1">
                {lastMcpContext.map((item: any, idx: number) => {
                  let SourceIcon = BookOpen;
                  let colorClass = 'text-amber-400 bg-amber-400/10 border-amber-400/20';
                  if (item.sourceType === 'customers') {
                    SourceIcon = Users;
                    colorClass = 'text-teal-400 bg-teal-400/10 border-teal-400/20';
                  } else if (item.sourceType === 'campaigns') {
                    SourceIcon = Megaphone;
                    colorClass = 'text-rose-400 bg-rose-400/10 border-rose-400/20';
                  } else if (item.sourceType === 'approvals') {
                    SourceIcon = CheckSquare;
                    colorClass = 'text-blue-400 bg-blue-400/10 border-blue-400/20';
                  } else if (item.sourceType === 'activity') {
                    SourceIcon = Activity;
                    colorClass = 'text-indigo-400 bg-indigo-400/10 border-indigo-400/20';
                  }

                  return (
                    <div key={idx} className="p-2.5 rounded-xl bg-white/5 border border-white/10 space-y-1">
                      <div className="flex items-center justify-between">
                        <span className={`inline-flex items-center gap-1 text-[8px] font-bold font-mono uppercase px-1.5 py-0.5 rounded border ${colorClass}`}>
                          <SourceIcon className="w-2.5 h-2.5" />
                          {item.sourceType}
                        </span>
                        <span className="text-[8px] text-slate-400 font-mono">
                          Score: {item.relevanceScore.toFixed(2)}
                        </span>
                      </div>
                      <div className="text-[10px] font-bold text-white leading-tight mt-1">
                        {item.title}
                      </div>
                      <div className="text-[9px] text-slate-300 font-mono leading-relaxed truncate-2-lines line-clamp-2">
                        {item.snippet}
                      </div>
                    </div>
                  );
                })}
              </div>
            ) : (
              <div className="p-4 rounded-xl border border-dashed border-indigo-500/20 text-center text-[10px] text-slate-400 font-mono space-y-2">
                <div>No dynamic context loaded yet.</div>
                <div className="text-[9px] text-slate-500">Submit an outcome goal above to index, query and retrieve Elastic business rules.</div>
              </div>
            )}
          </div>

          <div className="p-6 bg-white border border-slate-200/80 rounded-3xl shadow-xs space-y-4">
            <h4 className="text-sm font-bold text-slate-800 flex items-center gap-2 border-b border-slate-100 pb-3">
              <TrendingUp className="w-4 h-4 text-indigo-500" /> Strategic Projections
            </h4>

            <div className="space-y-4">
              <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-100 space-y-1">
                <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest font-mono font-bold">Projected Impact</span>
                <div className="text-lg font-black text-slate-800 font-mono">
                  {activeGoal.estimatedImpact}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-100">
                  <span className="text-[9px] font-bold text-slate-500 uppercase tracking-widest font-mono font-bold">Risk Profile</span>
                  <div className={`text-sm font-extrabold mt-1 uppercase font-mono ${
                    activeGoal.riskLevel === 'Low' ? 'text-emerald-600' :
                    activeGoal.riskLevel === 'Medium' ? 'text-amber-600' :
                    'text-rose-600 animate-pulse'
                  }`}>
                    {activeGoal.riskLevel} Risk
                  </div>
                </div>

                <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-100">
                  <span className="text-[9px] font-bold text-slate-500 uppercase tracking-widest font-mono font-bold">Confidence rating</span>
                  <div className="text-sm font-extrabold text-slate-800 mt-1 uppercase font-mono">
                    94% SLA
                  </div>
                </div>
              </div>

              <div className="pt-3.5 border-t border-slate-100 space-y-2">
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest font-mono block font-bold">Required Actions Guardrail</span>
                <div className="space-y-1.5 text-xs text-slate-600">
                  <div className="flex items-center gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />
                    <span>Safe Cost Margin Audited</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-indigo-500 animate-pulse" />
                    <span>Human Authentication Hold in-effect</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />
                    <span>Stripe Coupon webhooks ready</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Allocated labor matrix */}
          <div className="p-6 bg-white border border-slate-200/80 rounded-3xl shadow-xs space-y-3">
            <h4 className="text-sm font-bold text-slate-800 border-b border-slate-100 pb-3">Allocated Workforce</h4>
            <div className="space-y-3">
              {agents.filter(a => activeGoal.agentsAssigned.includes(a.id)).map(agent => (
                <div key={agent.id} className="flex justify-between items-center text-xs">
                  <div className="flex items-center gap-2">
                    <div className={`p-1.5 rounded-lg border ${getAgentColorBg(agent.avatar)}`}>
                      {getAgentIcon(agent.id, agent.avatar)}
                    </div>
                    <div>
                      <div className="font-bold text-slate-800">{agent.name}</div>
                      <div className="text-[10px] text-slate-500">{agent.role.split(' ')[0]}</div>
                    </div>
                  </div>
                  <span className="text-[10px] font-bold text-indigo-600 bg-indigo-50 border border-indigo-100 px-2 py-0.5 rounded uppercase font-mono tracking-wide">
                    {agent.status}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
